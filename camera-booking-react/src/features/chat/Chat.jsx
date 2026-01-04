import React, { useState, useEffect, useRef } from 'react';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import { Button } from '../../components/ui';
import { Link } from 'react-router-dom';
import api from '../../services/api';

const Chat = ({ bookingId, user, onViewerCountChange }) => {
    // UI State
    const [activeTab, setActiveTab] = useState('stream'); // 'stream', 'rooms', 'viewers'
    const [searchTerm, setSearchTerm] = useState('');
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [loading, setLoading] = useState(false);

    // Chat contexts
    const [streamMessages, setStreamMessages] = useState([]);
    const [roomMessages, setRoomMessages] = useState({}); // { [roomId]: [] }
    const [activeRoomId, setActiveRoomId] = useState(null);
    const [availableRooms, setAvailableRooms] = useState([]);
    const [unreadCounts, setUnreadCounts] = useState({ stream: 0, rooms: {} }); // { stream: 0, rooms: { [roomId]: count } }

    // Participants
    const [activeViewers, setActiveViewers] = useState(new Set());

    // Input state
    const [input, setInput] = useState('');
    const [newRoom, setNewRoom] = useState({ name: '', description: '', isPrivate: true, password: '' });
    const [selectedViewers, setSelectedViewers] = useState([]);

    const stompClient = useRef(null);
    const scrollRef = useRef(null);
    const roomSubscriptions = useRef(new Map()); // { roomId: subscription }

    // Refs for stale closure fix
    const activeRoomIdRef = useRef(activeRoomId);
    const activeTabRef = useRef(activeTab);

    useEffect(() => {
        activeRoomIdRef.current = activeRoomId;
        activeTabRef.current = activeTab;
    }, [activeRoomId, activeTab]);

    const displayName = user?.name || user?.adminName || 'Anonymous';

    // 1. Initialize WebSocket Connection
    useEffect(() => {
        if (!bookingId || !user) return;

        const client = new Client({
            webSocketFactory: () => new SockJS(`http://${window.location.hostname}:8080/chat`),
            reconnectDelay: 5000,
            onConnect: () => {
                console.log('STOMP Connected');

                // A. ALWAYS Subscribe to Stream Chat
                client.subscribe(`/topic/stream/${bookingId}`, (message) => {
                    const receivedMsg = JSON.parse(message.body);
                    handleIncomingMessage('stream', receivedMsg);
                });

                // B. Add User to Stream
                client.publish({
                    destination: `/app/chat/${bookingId}/addUser`,
                    body: JSON.stringify({ sender: displayName, bookingId, type: 'JOIN' })
                });

                // C. Initial Fetch for Stream History
                fetchHistory('stream', bookingId);
            }
        });

        client.activate();
        stompClient.current = client;

        return () => {
            if (stompClient.current) stompClient.current.deactivate();
        };
    }, [bookingId, user]);

    // 2. Handle Room Subscription (Dynamic)
    // 2. Handle Room Subscriptions (Dynamic for all available rooms)
    useEffect(() => {
        if (!stompClient.current?.connected) return;

        availableRooms.forEach(room => {
            if (!roomSubscriptions.current.has(room.id)) {
                console.log("DEBUG: Subscribing to Room:", room.id);
                const sub = stompClient.current.subscribe(`/topic/room/${room.id}`, (message) => {
                    const receivedMsg = JSON.parse(message.body);
                    handleIncomingMessage('room', receivedMsg, room.id);
                });
                roomSubscriptions.current.set(room.id, sub);
            }
        });

        // Cleanup stale subscriptions if rooms are removed? (Optional, maybe keeps history better if we don't)
        // For now, simpler to keep them.

        // Active Room specific logic (Join/Fetch History)
        if (activeRoomId) {
            // Add User to Room (Signal Presence)
            stompClient.current.publish({
                destination: `/app/room/${activeRoomId}/addUser`,
                body: JSON.stringify({ sender: displayName, roomId: activeRoomId, type: 'JOIN' })
            });
            fetchHistory('room', activeRoomId);
        }

    }, [availableRooms, activeRoomId]);

    // 3. Helper: Handle incoming messages
    const handleIncomingMessage = (context, msg, roomId = null) => {
        if (context === 'stream') {
            if ((msg.type === 'JOIN' || msg.type === 'LEAVE') && msg.activeViewers) {
                const newViewers = new Set(msg.activeViewers);
                setActiveViewers(newViewers);
                if (onViewerCountChange) onViewerCountChange(newViewers.size);
            }
            if (msg.type === 'CHAT' || msg.type === 'JOIN' || msg.type === 'LEAVE') {
                setStreamMessages(prev => [...prev, msg]);
                if (activeTabRef.current !== 'stream') {
                    setUnreadCounts(prev => ({ ...prev, stream: prev.stream + 1 }));
                }
            }
        } else if (context === 'room' && roomId) {
            setRoomMessages(prev => ({
                ...prev,
                [roomId]: [...(prev[roomId] || []), msg]
            }));

            // Use Refs to check current active state to avoid stale closure issues
            if (activeTabRef.current !== 'rooms' || activeRoomIdRef.current !== roomId) {
                setUnreadCounts(prev => ({
                    ...prev,
                    rooms: {
                        ...prev.rooms,
                        [roomId]: (prev.rooms[roomId] || 0) + 1
                    }
                }));
            }
        }
    };

    // 4. Helper: Fetch History
    const fetchHistory = async (type, id) => {
        try {
            const endpoint = type === 'stream' ? `/api/chat/history/booking/${id}` : `/api/chat/history/room/${id}`;
            const res = await api.get(endpoint);
            if (type === 'stream') {
                setStreamMessages(res.data);
            } else {
                setRoomMessages(prev => ({ ...prev, [id]: res.data }));
            }
        } catch (error) {
            console.error(`Error fetching ${type} history`, error);
        }
    };

    // 5. Helper: Fetch Rooms
    const fetchAvailableRooms = async () => {
        console.log("DEBUG: Fetching rooms for displayName:", displayName);
        console.log("DEBUG: Tenant:", sessionStorage.getItem('X-TENANT'));

        setLoading(true);
        try {
            const res = await api.get(`/api/chat-rooms?username=${encodeURIComponent(displayName)}`);
            console.log("DEBUG: Rooms fetched:", res.data);
            setAvailableRooms(res.data);
        } catch (error) {
            console.error("DEBUG: Error fetching rooms", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let interval;
        if (activeTab === 'rooms') {
            fetchAvailableRooms();
            interval = setInterval(fetchAvailableRooms, 10000); // 10s auto-refresh
        }
        return () => {
            if (interval) clearInterval(interval);
        };
    }, [activeTab]);

    // 6. Action: Send Message
    const sendMessage = (e) => {
        e.preventDefault();
        if (!input.trim() || !stompClient.current?.connected) return;

        const chatMessage = {
            sender: displayName,
            content: input,
            type: 'CHAT'
        };

        if (activeTab === 'stream') {
            chatMessage.bookingId = bookingId;
            stompClient.current.publish({
                destination: `/app/chat/${bookingId}/sendMessage`,
                body: JSON.stringify(chatMessage)
            });
        } else if (activeTab === 'rooms' && activeRoomId) {
            chatMessage.roomId = activeRoomId;
            stompClient.current.publish({
                destination: `/app/room/${activeRoomId}/sendMessage`,
                body: JSON.stringify(chatMessage)
            });
        }
        setInput('');
    };

    // 7. Action: Create Room
    const handleCreateRoom = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                ...newRoom,
                createdBy: displayName,
                authorizedUsers: [...selectedViewers, displayName]
            };
            console.log("DEBUG: Creating Room Payload:", payload);
            const res = await api.post('/api/chat-rooms', payload);
            console.log("DEBUG: Room Created Response:", res.data);
            alert("Room Created!");
            setShowCreateModal(false);
            setNewRoom({ name: '', description: '', isPrivate: true, password: '' });
            setSelectedViewers([]);
            fetchAvailableRooms();
            // Automatically switch to the new room
            setActiveRoomId(res.data.id);
        } catch (error) {
            alert(error.response?.data || "Error creating room");
        }
    };

    // 8. Auto-scroll
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [streamMessages, roomMessages, activeTab, activeRoomId]);

    // Filtering logic
    const displayedMessages = activeTab === 'stream' ? streamMessages : (roomMessages[activeRoomId] || []);
    const filteredMessages = displayedMessages.filter(msg =>
        msg.content?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        msg.sender?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const filteredViewers = Array.from(activeViewers).filter(viewer =>
        viewer.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (!user) return (
        <div className="flex flex-col items-center justify-center h-full p-8 bg-white/5 backdrop-blur-md rounded-3xl border border-white/10 text-center gap-4">
            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center text-2xl mb-2">💬</div>
            <h3 className="text-white font-bold mb-1">Join the Conversation</h3>
            <Link to={`/login?redirect=${encodeURIComponent(window.location.pathname)}`} className="w-full bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold py-3 rounded-2xl shadow-lg shadow-indigo-600/20 transition-all text-center">
                Login to Participate
            </Link>
        </div>
    );

    return (
        <div className="flex flex-col h-full bg-[#121214] rounded-[2rem] border border-white/5 overflow-hidden shadow-2xl relative font-sans">
            {/* 1. Header & Tabs */}
            <div className="p-4 bg-white/[0.02] border-b border-white/5">
                <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-2">
                        <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
                            {activeTab === 'stream' ? 'Global Channel' : activeTab === 'rooms' ? (activeRoomId ? 'Private Room' : 'All Rooms') : 'Active Viewers'}
                        </h3>
                        {activeTab === 'rooms' && (
                            <button
                                onClick={fetchAvailableRooms}
                                className={`p-1 rounded-md text-gray-500 hover:text-white transition-all ${loading ? 'animate-spin' : ''}`}
                                title="Refresh Rooms"
                            >
                                🔄
                            </button>
                        )}
                    </div>
                    {activeTab === 'rooms' && !activeRoomId && (
                        <button onClick={() => setShowCreateModal(true)} className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-black flex items-center gap-1 transition-all">
                            <span>+</span> NEW
                        </button>
                    )}
                    {activeTab === 'stream' && (
                        <div className="flex items-center gap-2 bg-green-500/10 px-3 py-1 rounded-full border border-green-500/20">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                            <span className="text-[9px] text-green-500 font-black uppercase">{activeViewers.size} Live</span>
                        </div>
                    )}
                </div>

                <div className="flex bg-black/40 p-1 rounded-xl gap-1">
                    {['stream', 'rooms', 'viewers'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => {
                                setActiveTab(tab);
                                if (tab !== 'rooms') setActiveRoomId(null);
                                // Reset unread count for the active tab
                                if (tab === 'stream') setUnreadCounts(prev => ({ ...prev, stream: 0 }));
                            }}
                            className={`flex-1 py-1.5 rounded-lg text-[10px] font-black uppercase transition-all relative ${activeTab === tab ? 'bg-indigo-600 text-white shadow-lg' : 'text-gray-500 hover:text-gray-300'}`}
                        >
                            {tab === 'stream' ? 'Stream' : tab === 'rooms' ? 'Rooms' : `Users (${activeViewers.size})`}

                            {/* Unread Badges */}
                            {tab === 'stream' && unreadCounts.stream > 0 && (
                                <span className="absolute -top-1 -right-1 flex h-3 w-3 items-center justify-center rounded-full bg-red-500 text-[6px] text-white">
                                    {unreadCounts.stream > 9 ? '9+' : unreadCounts.stream}
                                </span>
                            )}
                            {tab === 'rooms' && Object.values(unreadCounts.rooms).reduce((a, b) => a + b, 0) > 0 && (
                                <span className="absolute -top-1 -right-1 flex h-3 w-3 items-center justify-center rounded-full bg-red-500 text-[6px] text-white">
                                    {Object.values(unreadCounts.rooms).reduce((a, b) => a + b, 0) > 9 ? '9+' : Object.values(unreadCounts.rooms).reduce((a, b) => a + b, 0)}
                                </span>
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* 2. Room List View (Sub-tab) */}
            {activeTab === 'rooms' && !activeRoomId && (
                <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
                    {loading ? (
                        <div className="flex justify-center py-10"><div className="w-6 h-6 border-2 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div></div>
                    ) : (
                        availableRooms.map(room => (
                            <div key={room.id} className="bg-white/5 p-4 rounded-2xl border border-white/5 hover:bg-white/[0.08] transition-all group relative">
                                {unreadCounts.rooms[room.id] > 0 && (
                                    <span className="absolute top-2 right-2 bg-red-500 text-white text-[8px] font-bold px-1.5 rounded-full shadow-lg border border-red-400">
                                        {unreadCounts.rooms[room.id]} NEW
                                    </span>
                                )}
                                <div className="flex justify-between items-start mb-2">
                                    <h4 className="text-sm font-bold text-white group-hover:text-indigo-400">{room.name}</h4>
                                    <span className={`text-[8px] font-black px-2 py-0.5 rounded-md ${room.isPrivate ? 'bg-amber-500/20 text-amber-500' : 'bg-green-500/20 text-green-500'}`}>
                                        {room.isPrivate ? 'PRIVATE' : 'PUBLIC'}
                                    </span>
                                </div>
                                <p className="text-[10px] text-white/40 mb-4 line-clamp-1">{room.description || 'No description provided'}</p>
                                <button
                                    onClick={() => {
                                        setActiveRoomId(room.id);
                                        // Reset unread for this room
                                        setUnreadCounts(prev => ({
                                            ...prev,
                                            rooms: { ...prev.rooms, [room.id]: 0 }
                                        }));
                                    }}
                                    className="w-full py-2 rounded-xl bg-white/5 hover:bg-indigo-600 text-[10px] font-black transition-all border border-white/5 hover:border-transparent"
                                >
                                    JOIN CHAT
                                </button>
                            </div>
                        ))
                    )}
                    {!loading && availableRooms.length === 0 && (
                        <div className="text-center py-20 opacity-20"><p className="text-xs font-bold uppercase tracking-widest">No Rooms Available</p></div>
                    )}
                </div>
            )}

            {/* 3. Chat Messages View */}
            {(activeTab === 'stream' || (activeTab === 'rooms' && activeRoomId)) && (
                <>
                    {/* Context Header for Private Room */}
                    {activeTab === 'rooms' && activeRoomId && (
                        <div className="px-4 py-2 bg-indigo-600/10 border-b border-indigo-500/20 flex justify-between items-center">
                            <span className="text-[10px] font-black text-indigo-400">
                                💬 IN: {availableRooms.find(r => r.id === activeRoomId)?.name}
                            </span>
                            <button onClick={() => setActiveRoomId(null)} className="text-[9px] font-black text-white/40 hover:text-white uppercase tracking-tighter">
                                Exit Room
                            </button>
                        </div>
                    )}

                    <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
                        {filteredMessages.length === 0 && (
                            <div className="text-center py-24 opacity-20"><p className="text-xs font-bold uppercase tracking-widest">No Messages Yet</p></div>
                        )}
                        {filteredMessages.map((msg, i) => (
                            <div key={i} className={`flex flex-col ${msg.type !== 'CHAT' ? 'items-center' : (msg.sender === displayName ? 'items-end' : 'items-start')}`}>
                                {msg.type !== 'CHAT' ? (
                                    <span className="text-[10px] text-indigo-300 font-bold bg-indigo-500/10 px-4 py-1.5 rounded-full mb-2 border border-indigo-500/20 uppercase tracking-widest shadow-lg shadow-indigo-500/5">
                                        🚀 {msg.content}
                                    </span>
                                ) : (
                                    <div className={`max-w-[85%] rounded-[1.5rem] p-3 text-sm transition-all group ${msg.sender === displayName ? 'bg-indigo-600 ml-auto rounded-tr-none' : 'bg-[#1c1c1f] border border-white/5 rounded-tl-none'}`}>
                                        <div className="flex justify-between items-center gap-4 mb-1">
                                            <span className="text-[9px] font-black text-white/30 uppercase tracking-tighter group-hover:text-white/60 transition-colors">
                                                {msg.sender === displayName ? 'You' : msg.sender}
                                            </span>
                                            <span className="text-[8px] text-white/10">
                                                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </span>
                                        </div>
                                        <p className="text-white text-[12px] leading-relaxed font-medium">{msg.content}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Input Area */}
                    <form onSubmit={sendMessage} className="p-4 bg-black/40 border-t border-white/5 flex gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder={`Message ${activeTab === 'stream' ? 'Stream' : 'Room'}...`}
                            className="flex-1 bg-white/[0.03] border border-white/10 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500/50 placeholder-white/10 transition-all font-medium"
                        />
                        <button disabled={!input.trim()} className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-20 p-2.5 rounded-xl transition-all shadow-lg active:scale-95 group">
                            <svg className="w-4 h-4 text-white group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                            </svg>
                        </button>
                    </form>
                </>
            )}

            {/* 4. Viewers List View */}
            {activeTab === 'viewers' && (
                <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
                    {filteredViewers.map((viewer, i) => (
                        <div key={i} className="flex items-center gap-3 p-3 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/[0.08] transition-all">
                            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-black text-[10px] text-white">
                                {viewer.charAt(0).toUpperCase()}
                            </div>
                            <div className="flex-1">
                                <p className="text-xs font-black text-white">{viewer} {viewer === displayName && <span className="text-[8px] text-indigo-400 ml-1 underline underline-offset-2">YOU</span>}</p>
                            </div>
                            <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
                        </div>
                    ))}
                </div>
            )}

            {/* Modal: Create Room (Overlay inside chat) */}
            {showCreateModal && (
                <div className="absolute inset-0 z-[60] bg-[#09090b]/98 backdrop-blur-3xl flex flex-col p-6 animate-in fade-in slide-in-from-bottom duration-300">
                    <div className="flex justify-between items-center mb-10">
                        <h4 className="text-lg font-black uppercase tracking-tight text-white">New Safe Room</h4>
                        <button onClick={() => setShowCreateModal(false)} className="text-white/20 hover:text-white">✕</button>
                    </div>

                    <form onSubmit={handleCreateRoom} className="space-y-6">
                        <div className="space-y-4">
                            <div className="space-y-1">
                                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest px-1">Room Identity</label>
                                <input
                                    type="text"
                                    placeholder="Room Name"
                                    value={newRoom.name}
                                    onChange={(e) => setNewRoom({ ...newRoom, name: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-4 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                                    required
                                />
                            </div>

                            <div className="bg-black/60 rounded-[2rem] p-6 border border-white/5">
                                <p className="text-[10px] text-gray-500 font-black uppercase mb-4 tracking-widest text-center">Add Direct from Stream</p>
                                <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto custom-scrollbar pr-2">
                                    {Array.from(activeViewers).filter(v => v !== displayName).map((viewer, i) => (
                                        <div
                                            key={i}
                                            onClick={() => setSelectedViewers(v => v.includes(viewer) ? v.filter(x => x !== viewer) : [...v, viewer])}
                                            className={`p-3 rounded-2xl border flex items-center gap-2 cursor-pointer transition-all ${selectedViewers.includes(viewer) ? 'bg-indigo-600/20 border-indigo-500' : 'bg-white/5 border-transparent'}`}
                                        >
                                            <div className="w-5 h-5 rounded-md bg-white/10 flex items-center justify-center text-[8px] font-black">
                                                {selectedViewers.includes(viewer) ? '✓' : viewer.charAt(0)}
                                            </div>
                                            <span className="text-[10px] text-white/80 font-bold truncate">{viewer}</span>
                                        </div>
                                    ))}
                                    {Array.from(activeViewers).filter(v => v !== displayName).length === 0 && (
                                        <p className="col-span-2 text-[9px] text-white/20 text-center py-4 font-black uppercase">No viewers online to invite</p>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-3 pt-6">
                            <button type="submit" className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-black py-4 rounded-2xl shadow-xl shadow-indigo-600/30 transition-all uppercase tracking-[0.1em]">
                                Create and Join
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
};

export default Chat;
