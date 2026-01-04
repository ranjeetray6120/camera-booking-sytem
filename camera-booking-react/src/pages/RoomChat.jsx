import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import api from '../services/api';
import { Button } from '../components/ui';

const RoomChat = () => {
    const { roomId } = useParams();
    const navigate = useNavigate();
    const [room, setRoom] = useState(null);
    const [messages, setMessages] = useState([]);
    const [activeUsers, setActiveUsers] = useState(new Set());
    const [input, setInput] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [activeTab, setActiveTab] = useState('messages');
    const [isTyping, setIsTyping] = useState(null); // username of someone typing
    const [user, setUser] = useState(null);

    const stompClient = useRef(null);
    const scrollRef = useRef(null);
    const typingTimeout = useRef(null);

    useEffect(() => {
        const userData = JSON.parse(sessionStorage.getItem('loggedInUser'));
        if (!userData) {
            navigate('/login');
            return;
        }
        setUser(userData);
        fetchRoomDetails();
        fetchHistory();
    }, [roomId]);

    const fetchRoomDetails = async () => {
        try {
            const response = await api.get(`/api/chat-rooms/${roomId}`);
            setRoom(response.data);
        } catch (error) {
            console.error("Error fetching room details", error);
            navigate('/chat-rooms');
        }
    };

    const fetchHistory = async () => {
        try {
            const response = await api.get(`/api/chat/history/room/${roomId}`);
            setMessages(response.data);
        } catch (error) {
            console.error("Error fetching history", error);
        }
    };

    useEffect(() => {
        if (!roomId || !user) return;

        const client = new Client({
            webSocketFactory: () => new SockJS('http://192.168.1.3:8080/chat'),
            reconnectDelay: 5000,
            onConnect: () => {
                client.subscribe(`/topic/room/${roomId}`, (message) => {
                    const receivedMsg = JSON.parse(message.body);

                    if (receivedMsg.type === 'TYPING') {
                        if (receivedMsg.sender !== (user.name || user.adminName)) {
                            setIsTyping(receivedMsg.sender);
                            clearTimeout(typingTimeout.current);
                            typingTimeout.current = setTimeout(() => setIsTyping(null), 3000);
                        }
                        return;
                    }

                    if ((receivedMsg.type === 'JOIN' || receivedMsg.type === 'LEAVE') && receivedMsg.activeViewers) {
                        setActiveUsers(new Set(receivedMsg.activeViewers));
                    }

                    if (receivedMsg.type === 'CHAT' || receivedMsg.type === 'JOIN' || receivedMsg.type === 'LEAVE') {
                        setMessages((prev) => [...prev, receivedMsg]);
                    }
                });

                client.publish({
                    destination: `/app/room/${roomId}/addUser`,
                    body: JSON.stringify({ sender: user.name || user.adminName, roomId, type: 'JOIN' })
                });
            }
        });

        client.activate();
        stompClient.current = client;

        return () => {
            if (stompClient.current) stompClient.current.deactivate();
        };
    }, [roomId, user]);

    useEffect(() => {
        if (scrollRef.current && activeTab === 'messages') {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, activeTab]);

    const sendMessage = (e) => {
        e.preventDefault();
        if (input.trim() && stompClient.current?.connected) {
            const chatMessage = {
                sender: user.name || user.adminName,
                content: input,
                roomId,
                type: 'CHAT'
            };
            stompClient.current.publish({
                destination: `/app/room/${roomId}/sendMessage`,
                body: JSON.stringify(chatMessage)
            });
            setInput('');
        }
    };

    const handleKeyDown = () => {
        if (stompClient.current?.connected) {
            stompClient.current.publish({
                destination: `/app/room/${roomId}/typing`,
                body: JSON.stringify({ sender: user.name || user.adminName, type: 'TYPING' })
            });
        }
    };

    const handleKick = (targetUser) => {
        if (window.confirm(`Are you sure you want to remove ${targetUser}?`)) {
            stompClient.current.publish({
                destination: `/app/room/${roomId}/removeUser`,
                body: JSON.stringify({ username: targetUser })
            });
        }
    };

    const deleteRoom = async () => {
        if (window.confirm("FATAL: This will permanently delete the room and all messages. Proceed?")) {
            try {
                await axios.delete(`http://192.168.1.3:8080/api/chat-rooms/${roomId}?username=${user.name || user.adminName}`);
                navigate('/chat-rooms');
            } catch (err) {
                alert("Permission Denied");
            }
        }
    }

    const filteredMessages = messages.filter(msg =>
        msg.content?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        msg.sender?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const filteredUsers = Array.from(activeUsers).filter(u =>
        u.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const isAdmin = room?.createdBy === (user?.name || user?.adminName);

    if (!room) return null;

    return (
        <div className="min-h-screen bg-[#0a0a0c] pt-24 pb-12 overflow-hidden flex flex-col items-center">
            <div className="container mx-auto px-4 max-w-5xl h-[80vh] flex flex-col md:flex-row gap-6">

                {/* Information Panel */}
                <div className="md:w-1/3 flex flex-col gap-6 h-full">
                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[3rem] p-8">
                        <div className="text-3xl mb-4 text-indigo-500">🏠</div>
                        <h2 className="text-2xl font-black uppercase tracking-tighter mb-2">{room.name}</h2>
                        <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-6">{room.isPrivate ? 'Private Room' : 'Public Community'}</p>

                        <div className="space-y-4 pt-6 border-t border-white/5">
                            <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-gray-500">
                                <span>Room Admin</span>
                                <span className="text-gray-300">{room.createdBy}</span>
                            </div>
                            <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-gray-500">
                                <span>Online Now</span>
                                <span className="text-green-500">{activeUsers.size} Users</span>
                            </div>
                        </div>

                        {isAdmin && (
                            <div className="mt-8 pt-8 border-t border-white/5 space-y-3">
                                <p className="text-[10px] text-red-500 font-black uppercase tracking-widest mb-2">Admin Dashboard</p>
                                <Button
                                    onClick={deleteRoom}
                                    className="w-full bg-red-600/10 hover:bg-red-600/20 text-red-500 border border-red-600/30 text-[10px] font-black rounded-2xl h-12"
                                >
                                    DELETE ROOM PERMANENTLY
                                </Button>
                            </div>
                        )}
                    </div>

                    <div className="flex-1 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[3rem] p-8 flex flex-col overflow-hidden">
                        <h3 className="text-[10px] text-gray-500 font-black uppercase tracking-widest mb-6">Online Members</h3>
                        <div className="flex-1 overflow-y-auto custom-scrollbar space-y-3">
                            {filteredUsers.map((u, i) => (
                                <div key={i} className="flex items-center gap-3 p-3 bg-white/5 rounded-2xl border border-white/5 group transition-all hover:bg-white/10">
                                    <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center text-[10px] font-black group-hover:scale-110 transition-transform">
                                        {u.charAt(0).toUpperCase()}
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-xs font-black text-gray-300">{u}</p>
                                        <p className="text-[8px] text-gray-500 font-black uppercase tracking-tighter">Contributor</p>
                                    </div>
                                    {isAdmin && u !== (user.name || user.adminName) && (
                                        <button
                                            onClick={() => handleKick(u)}
                                            className="opacity-0 group-hover:opacity-100 p-1.5 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-lg transition-all"
                                            title="Kick User"
                                        >
                                            <span className="text-xs">✕</span>
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Chat Column */}
                <div className="flex-1 bg-[#121214] border border-white/10 rounded-[3.5rem] flex flex-col overflow-hidden shadow-2xl relative">
                    {/* Chat Header */}
                    <div className="p-6 bg-white/[0.02] border-b border-white/5 flex justify-between items-center">
                        <div className="flex bg-black/40 p-1 rounded-2xl gap-1 w-64">
                            <button
                                onClick={() => setActiveTab('messages')}
                                className={`flex-1 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${activeTab === 'messages' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' : 'text-gray-500'}`}
                            >
                                Messages
                            </button>
                            <button
                                onClick={() => setActiveTab('search')}
                                className={`flex-1 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${activeTab === 'search' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' : 'text-gray-500'}`}
                            >
                                Search
                            </button>
                        </div>
                        {isTyping && (
                            <div className="flex items-center gap-2 text-indigo-400 text-[10px] font-black uppercase animate-pulse">
                                <span>{isTyping} is typing</span>
                                <div className="flex gap-0.5">
                                    <span className="w-0.5 h-0.5 bg-current rounded-full"></span>
                                    <span className="w-0.5 h-0.5 bg-current rounded-full"></span>
                                    <span className="w-0.5 h-0.5 bg-current rounded-full"></span>
                                </div>
                            </div>
                        )}
                    </div>

                    {activeTab === 'search' && (
                        <div className="px-6 py-4 bg-white/[0.01] border-b border-white/5">
                            <input
                                type="text"
                                placeholder="Search messages or users..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full bg-black/40 border border-white/5 rounded-2xl py-3 px-6 text-xs text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 font-bold"
                            />
                        </div>
                    )}

                    {/* Messages Area */}
                    <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-6 custom-scrollbar">
                        {filteredMessages.map((msg, i) => (
                            <div key={i} className={`flex flex-col ${msg.type !== 'CHAT' ? 'items-center' : (msg.sender === (user.name || user.adminName) ? 'items-end' : 'items-start')}`}>
                                {msg.type !== 'CHAT' ? (
                                    <div className="bg-white/5 px-4 py-1.5 rounded-full border border-white/5 text-[9px] font-black text-white/30 uppercase tracking-widest">{msg.content}</div>
                                ) : (
                                    <div className={`max-w-[80%] flex flex-col ${msg.sender === (user.name || user.adminName) ? 'items-end' : 'items-start'}`}>
                                        <div className="flex items-center gap-3 mb-1.5 px-2">
                                            <span className="text-[10px] font-black text-gray-500 uppercase tracking-tighter">{msg.sender}</span>
                                            <span className="text-[8px] text-gray-700 font-bold">{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                        </div>
                                        <div className={`p-4 rounded-3xl text-sm font-medium leading-relaxed transition-all shadow-xl ${msg.sender === (user.name || user.adminName)
                                            ? 'bg-indigo-600 text-white rounded-tr-sm shadow-indigo-600/20'
                                            : 'bg-[#1c1c1f] text-gray-300 rounded-tl-sm border border-white/5 shadow-black/20'}`}>
                                            {msg.content}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Input Area */}
                    <form onSubmit={sendMessage} className="p-6 bg-black/40 border-t border-white/5 flex gap-3">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Message #general..."
                            className="flex-1 bg-white/[0.02] border border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 placeholder-white/10 transition-all font-medium"
                        />
                        <button
                            disabled={!input.trim()}
                            className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-20 p-4 rounded-2xl transition-all shadow-xl shadow-indigo-600/30 active:scale-95 group"
                        >
                            <svg className="w-5 h-5 text-white group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                            </svg>
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default RoomChat;
