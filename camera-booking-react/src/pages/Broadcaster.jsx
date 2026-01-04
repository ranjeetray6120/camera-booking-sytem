import { useState, useEffect, useRef } from 'react';
import 'webrtc-adapter';
import axios from 'axios';

const Broadcaster = () => {
    const [bookings, setBookings] = useState([]);
    const [selectedBookingId, setSelectedBookingId] = useState('');
    const [isStreaming, setIsStreaming] = useState(false);
    const [streamId, setStreamId] = useState('');
    const [viewerUrl, setViewerUrl] = useState('');

    const videoRef = useRef(null);
    const wsRef = useRef(null);
    const pcRef = useRef(null);
    const pendingIceCandidates = useRef([]);
    const statsInterval = useRef(null);

    useEffect(() => {
        // Fetch bookings (mocked for now as backend might expecting authenticated user)
        // In real scenario: axios.get('http://localhost:8080/bookings/status/APPROVED')
        const fetchBookings = async () => {
            try {
                // Mock data
                setBookings([{ id: 1, name: 'Booking 1' }, { id: 2, name: 'Booking 2' }]);
            } catch (error) {
                console.error('Error fetching bookings:', error);
            }
        };
        fetchBookings();

        return () => {
            stopStream();
        };
    }, []);

    const initializeWebSocket = () => {
        if (!wsRef.current || wsRef.current.readyState === WebSocket.CLOSED || wsRef.current.readyState === WebSocket.CLOSING) {
            wsRef.current = new WebSocket('ws://localhost:8080/ws');
            wsRef.current.onopen = () => console.log('WebSocket connection opened');
            wsRef.current.onmessage = handleWebSocketMessage;
            wsRef.current.onerror = () => console.error('WebSocket error occurred');
            wsRef.current.onclose = (event) => {
                console.log('WebSocket closed', event.code, event.reason);
                if (isStreaming) {
                    alert('WebSocket connection lost. Please restart the stream.');
                    stopStream();
                }
            };
        }
    };

    const handleWebSocketMessage = (event) => {
        const message = JSON.parse(event.data);
        console.log('Received message:', message);

        if (message.type === 'streamStarted') {
            setStreamId(message.streamId);
            setViewerUrl(`http://localhost:5173/viewer?streamId=${message.streamId}`);
            setIsStreaming(true);

            // Send buffered ICE candidates
            if (pendingIceCandidates.current.length > 0 && wsRef.current.readyState === WebSocket.OPEN) {
                pendingIceCandidates.current.forEach(candidate => {
                    wsRef.current.send(JSON.stringify({ type: 'iceCandidate', candidate, streamId: message.streamId }));
                });
                pendingIceCandidates.current = [];
            }

            pcRef.current.setRemoteDescription({ type: 'answer', sdp: message.sdp })
                .catch(err => console.error('Error setting remote SDP:', err));

        } else if (message.type === 'sdpAnswer') {
            pcRef.current.setRemoteDescription({ type: 'answer', sdp: message.sdp })
                .catch(err => console.error('Error setting SDP answer:', err));
        } else if (message.type === 'iceCandidate') {
            pcRef.current.addIceCandidate(new RTCIceCandidate(message.candidate))
                .catch(err => console.error('Error adding ICE candidate:', err));
        } else if (message.type === 'error') {
            alert(`Error: ${message.message}`);
        }
    };

    const startStream = () => {
        if (!selectedBookingId) {
            alert('Please select a booking ID');
            return;
        }

        initializeWebSocket();

        const configuration = {
            iceServers: [
                { urls: 'stun:stun.l.google.com:19302' },
                { urls: 'stun:stun1.l.google.com:19302' }
            ]
        };
        pcRef.current = new RTCPeerConnection(configuration);

        navigator.mediaDevices.getUserMedia({ video: true, audio: true })
            .then(stream => {
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
                stream.getTracks().forEach(track => {
                    pcRef.current.addTrack(track, stream);
                });

                pcRef.current.onicecandidate = event => {
                    if (event.candidate) {
                        if (streamId && wsRef.current.readyState === WebSocket.OPEN) {
                            wsRef.current.send(JSON.stringify({ type: 'iceCandidate', candidate: event.candidate, streamId }));
                        } else {
                            pendingIceCandidates.current.push(event.candidate);
                        }
                    }
                };

                pcRef.current.oniceconnectionstatechange = () => {
                    if (pcRef.current.iceConnectionState === 'failed') {
                        pcRef.current.restartIce();
                    }
                };

                pcRef.current.createOffer({
                    offerToReceiveAudio: false,
                    offerToReceiveVideo: false,
                    voiceActivityDetection: false
                })
                    .then(offer => pcRef.current.setLocalDescription(offer))
                    .then(() => {
                        const checkWs = setInterval(() => {
                            if (wsRef.current.readyState === WebSocket.OPEN) {
                                clearInterval(checkWs);
                                const sdpOffer = pcRef.current.localDescription.sdp;
                                wsRef.current.send(JSON.stringify({ type: 'startStream', bookingId: selectedBookingId, sdp: sdpOffer }));
                            }
                        }, 100);
                    });
            })
            .catch(error => {
                console.error('Error accessing media devices:', error);
                alert('Failed to access camera/microphone.');
            });
    };

    const stopStream = () => {
        if (pcRef.current) {
            if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN && streamId) {
                wsRef.current.send(JSON.stringify({ type: 'stopStream', streamId }));
            }
            pcRef.current.close();
            pcRef.current = null;
        }

        if (videoRef.current && videoRef.current.srcObject) {
            videoRef.current.srcObject.getTracks().forEach(track => track.stop());
            videoRef.current.srcObject = null;
        }

        if (wsRef.current) {
            wsRef.current.close();
            wsRef.current = null;
        }

        setIsStreaming(false);
        setStreamId('');
        setViewerUrl('');
        pendingIceCandidates.current = [];
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(streamId);
        alert('Stream ID copied!');
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">
                <h1 className="text-3xl font-bold mb-6 text-gray-800">Broadcaster</h1>

                <div className="mb-6 flex gap-4">
                    <select
                        className="border p-2 rounded flex-grow"
                        value={selectedBookingId}
                        onChange={(e) => setSelectedBookingId(e.target.value)}
                        disabled={isStreaming}
                    >
                        <option value="">Select a Booking ID</option>
                        {bookings.map(b => (
                            <option key={b.id} value={b.id}>{b.name} (ID: {b.id})</option>
                        ))}
                    </select>

                    {!isStreaming ? (
                        <button
                            onClick={startStream}
                            className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600 font-semibold"
                        >
                            Start Stream
                        </button>
                    ) : (
                        <button
                            onClick={stopStream}
                            className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600 font-semibold"
                        >
                            End Stream
                        </button>
                    )}
                </div>

                {streamId && (
                    <div className="mb-4 p-4 bg-blue-50 rounded">
                        <p className="font-medium">Stream ID: <span className="font-mono">{streamId}</span>
                            <button onClick={copyToClipboard} className="ml-2 text-sm text-blue-600 underline">Copy</button>
                        </p>
                        <p className="text-sm text-gray-600 mt-1">Viewer URL: {viewerUrl}</p>
                    </div>
                )}

                <div className="aspect-video bg-black rounded overflow-hidden relative">
                    <video
                        ref={videoRef}
                        autoPlay
                        muted
                        className="w-full h-full object-cover"
                    />
                    {!isStreaming && (
                        <div className="absolute inset-0 flex items-center justify-center text-white text-opacity-50">
                            Camera Preview
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Broadcaster;
