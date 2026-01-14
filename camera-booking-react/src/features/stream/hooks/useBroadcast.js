import { useState, useEffect, useRef, useCallback } from 'react';
import api from '../../../services/api';

const useBroadcast = (bookingId) => {
    const localVideoRef = useRef(null);
    const ws = useRef(null);
    const peerConnections = useRef({}); // Map socketId -> RTCPeerConnection
    const [isLive, setIsLive] = useState(false);
    const [stream, setStream] = useState(null);
    const [user, setUser] = useState(null);
    const [liveViewerCount, setLiveViewerCount] = useState(0);
    const [bookingTitle, setBookingTitle] = useState('Loading Event...');
    const [toast, setToast] = useState(null);
    const [isScreenSharing, setIsScreenSharing] = useState(false);
    const screenTrackRef = useRef(null);

    const [config, setConfig] = useState({
        iceServers: [
            { urls: 'stun:stun.l.google.com:19302' }
        ]
    });

    const showToast = useCallback((msg, type = 'info') => {
        setToast({ message: msg, type });
    }, []);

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

    const fetchBookingDetails = useCallback(async () => {
        try {
            const res = await api.get(`/api/bookings/${bookingId}`);
            setBookingTitle(res.data.eventType || res.data.description || `Event #${bookingId}`);
        } catch (error) {
            console.error("Error fetching booking details", error);
            setBookingTitle(`Event #${bookingId}`);
            showToast('Failed to load event details', 'error');
        }
    }, [bookingId, showToast]);

    const startCamera = useCallback(async () => {
        try {
            const s = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
            setStream(s);
            if (localVideoRef.current) {
                localVideoRef.current.srcObject = s;
                localVideoRef.current.muted = true;
            }
        } catch (err) {
            console.error("Camera access denied:", err);
            showToast('Camera access denied! Please authorize camera.', 'error');
        }
    }, [showToast]);

    useEffect(() => {
        const userData = JSON.parse(sessionStorage.getItem('loggedInUser'));
        setUser(userData);
        fetchBookingDetails();
        startCamera();

        return () => {
            if (ws.current) ws.current.close();
            if (stream) stream.getTracks().forEach(track => track.stop());
            if (screenTrackRef.current) screenTrackRef.current.stop();
        };
    }, [fetchBookingDetails, startCamera]);

    const createPeerConnection = useCallback(async (viewerId) => {
        const pc = new RTCPeerConnection(config);
        peerConnections.current[viewerId] = pc;

        const currentStream = isScreenSharing && localVideoRef.current ? localVideoRef.current.srcObject : stream;
        if (currentStream) {
            currentStream.getTracks().forEach(track => pc.addTrack(track, currentStream));
        }

        pc.onicecandidate = (event) => {
            if (event.candidate && ws.current) {
                ws.current.send(JSON.stringify({
                    type: 'candidate',
                    targetId: viewerId,
                    candidate: event.candidate,
                    bookingId
                }));
            }
        };

        pc.onconnectionstatechange = () => {
            if (pc.connectionState === 'disconnected' || pc.connectionState === 'failed') {
                pc.close();
                delete peerConnections.current[viewerId];
            }
        };

        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);

        if (ws.current) {
            ws.current.send(JSON.stringify({
                type: 'offer',
                targetId: viewerId,
                sdp: offer,
                bookingId
            }));
        }
    }, [config, isScreenSharing, stream, bookingId]);

    const connectWebSocket = useCallback(() => {
        const token = sessionStorage.getItem('token');
        const wsUrl = `ws://${window.location.hostname}:8080/signal?token=${token}`;
        ws.current = new WebSocket(wsUrl);

        ws.current.onopen = () => {
            ws.current.send(JSON.stringify({ type: 'join', bookingId, role: 'broadcaster' }));
            setIsLive(true);
            showToast('You are LIVE!', 'success');
        };

        ws.current.onmessage = async (event) => {
            const data = JSON.parse(event.data);
            const { type, senderId, sdp, candidate } = data;

            if (type === 'viewer-joined') {
                createPeerConnection(senderId);
                showToast('A viewer joined!', 'info');
            } else if (type === 'answer' && peerConnections.current[senderId]) {
                await peerConnections.current[senderId].setRemoteDescription(new RTCSessionDescription(sdp));
            } else if (type === 'candidate' && peerConnections.current[senderId]) {
                await peerConnections.current[senderId].addIceCandidate(new RTCIceCandidate(candidate));
            } else if (type === 'error') {
                showToast(data.message || 'Error from server', 'error');
            }
        };

        ws.current.onclose = () => {
            setIsLive(false);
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
    }, [bookingId, showToast, createPeerConnection]);

    const revertToCamera = useCallback(() => {
        if (!stream) return;
        const cameraTrack = stream.getVideoTracks()[0];
        Object.values(peerConnections.current).forEach(pc => {
            const sender = pc.getSenders().find(s => s.track && s.track.kind === 'video');
            if (sender) sender.replaceTrack(cameraTrack);
        });
        if (localVideoRef.current) localVideoRef.current.srcObject = stream;
        if (screenTrackRef.current) {
            screenTrackRef.current.stop();
            screenTrackRef.current = null;
        }
        setIsScreenSharing(false);
        showToast('Switched back to camera', 'info');
    }, [stream, showToast]);

    const toggleScreenShare = useCallback(async () => {
        if (!isScreenSharing) {
            try {
                const screenStream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true });
                const screenTrack = screenStream.getVideoTracks()[0];
                screenTrackRef.current = screenTrack;
                screenTrack.onended = revertToCamera;
                Object.values(peerConnections.current).forEach(pc => {
                    const sender = pc.getSenders().find(s => s.track && s.track.kind === 'video');
                    if (sender) sender.replaceTrack(screenTrack);
                });
                if (localVideoRef.current) localVideoRef.current.srcObject = screenStream;
                setIsScreenSharing(true);
                showToast('Screen sharing started', 'success');
            } catch (err) {
                console.error("Error starting screen share:", err);
                showToast('Failed to start screen share', 'error');
            }
        } else {
            revertToCamera();
        }
    }, [isScreenSharing, revertToCamera, showToast]);

    return {
        localVideoRef, isLive, user, liveViewerCount, setLiveViewerCount, bookingTitle, toast, setToast, showToast,
        isScreenSharing, startStreaming: connectWebSocket, toggleScreenShare
    };
};

export default useBroadcast;
