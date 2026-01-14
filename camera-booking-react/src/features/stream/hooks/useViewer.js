import { useState, useEffect, useRef, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../../../services/api';

const useViewer = (bookingId) => {
    const remoteVideoRef = useRef(null);
    const ws = useRef(null);
    const peerConnection = useRef(null);
    const [status, setStatus] = useState('Connecting...');
    const [hasStream, setHasStream] = useState(false);
    const [user, setUser] = useState(null);
    const [liveViewerCount, setLiveViewerCount] = useState(0);
    const [bookingTitle, setBookingTitle] = useState('Loading Event...');
    const [toast, setToast] = useState(null);

    const [searchParams] = useSearchParams();
    const studioCode = searchParams.get('studio');

    const showToast = useCallback((msg, type = 'info') => {
        setToast({ message: msg, type });
    }, []);

    const [config, setConfig] = useState({
        iceServers: [{ urls: 'stun:stun.l.google.com:19302' }]
    });

    useEffect(() => {
        if (studioCode) {
            sessionStorage.setItem('X-TENANT', studioCode);
        }
        const userData = JSON.parse(sessionStorage.getItem('loggedInUser'));
        setUser(userData);

        const fetchBookingDetails = async () => {
            try {
                const res = await api.get(`/api/bookings/public/${bookingId}`);
                setBookingTitle(res.data.eventType + (res.data.customerName ? ` (${res.data.customerName})` : '') || `Event #${bookingId}`);
            } catch (error) {
                console.error("Error fetching booking details", error);
                setBookingTitle(`Event #${bookingId}`);
                showToast('Failed to load event details', 'error');
            }
        };
        fetchBookingDetails();
    }, [studioCode, bookingId, showToast]);

    useEffect(() => {
        const fetchIceConfig = async () => {
            try {
                const res = await api.get('/api/webrtc/config');
                if (res.data && res.data.iceServers) {
                    setConfig({ iceServers: res.data.iceServers });
                }
            } catch (error) {
                console.error("Failed to fetch ICE config", error);
            }
        };
        fetchIceConfig();
    }, []);

    const handleOffer = useCallback(async (offer, senderId) => {
        setStatus('Handshake Started...');
        const pc = new RTCPeerConnection(config);
        peerConnection.current = pc;

        pc.ontrack = (event) => {
            if (remoteVideoRef.current) {
                remoteVideoRef.current.srcObject = event.streams[0];
                setHasStream(true);
                setStatus('Live');
                showToast('You are watching LIVE', 'success');
            }
        };

        pc.oniceconnectionstatechange = () => {
            if (pc.iceConnectionState === 'connected') setStatus('Live');
            if (pc.iceConnectionState === 'failed') {
                setStatus('Connection Failed');
                showToast('Stream connection failed', 'error');
            }
            if (pc.iceConnectionState === 'disconnected') {
                setStatus('Stream Paused/Disconnected');
                setHasStream(false);
            }
        };

        pc.onicecandidate = (event) => {
            if (event.candidate && ws.current) {
                ws.current.send(JSON.stringify({
                    type: 'candidate',
                    targetId: senderId,
                    candidate: event.candidate,
                    bookingId
                }));
            }
        };

        await pc.setRemoteDescription(new RTCSessionDescription(offer));
        const answer = await pc.createAnswer();
        await pc.setLocalDescription(answer);

        if (ws.current) {
            ws.current.send(JSON.stringify({
                type: 'answer',
                targetId: senderId,
                sdp: answer,
                bookingId
            }));
        }
    }, [config, bookingId, showToast]);

    const connectWebSocket = useCallback(() => {
        const token = sessionStorage.getItem('token');
        const wsUrl = `ws://${window.location.hostname}:8080/signal?token=${token}`;
        ws.current = new WebSocket(wsUrl);

        ws.current.onopen = () => {
            setStatus('Waiting for broadcast...');
            ws.current.send(JSON.stringify({ type: 'join', bookingId, role: 'viewer' }));
            showToast('Connected to event server', 'success');
        };

        ws.current.onmessage = async (event) => {
            const data = JSON.parse(event.data);
            const { type, sdp, candidate, senderId } = data;

            if (type === 'offer') {
                await handleOffer(sdp, senderId);
            } else if (type === 'candidate' && peerConnection.current) {
                await peerConnection.current.addIceCandidate(new RTCIceCandidate(candidate));
            } else if (type === 'broadcaster-joined') {
                showToast('Broadcaster joined! Stream starting...', 'info');
                ws.current.send(JSON.stringify({ type: 'join', bookingId, role: 'viewer' }));
            }
        };

        ws.current.onclose = () => {
            setStatus('Disconnected (Reconnecting...)');
            if (window.location.pathname.includes(bookingId)) {
                setTimeout(connectWebSocket, 3000);
            }
        };

        const heartbeatInterval = setInterval(() => {
            if (ws.current && ws.current.readyState === WebSocket.OPEN) {
                ws.current.send(JSON.stringify({ type: 'ping' }));
            }
        }, 10000);

        ws.current.onclose = (originalOnClose => () => {
            clearInterval(heartbeatInterval);
            if (originalOnClose) originalOnClose();
        })(ws.current.onclose);
    }, [bookingId, handleOffer, showToast]);

    useEffect(() => {
        connectWebSocket();
        return () => {
            if (ws.current) ws.current.close();
            if (peerConnection.current) peerConnection.current.close();
        };
    }, [connectWebSocket]);

    return {
        remoteVideoRef, status, hasStream, user, liveViewerCount, bookingTitle, toast, setToast, setLiveViewerCount
    };
};

export default useViewer;
