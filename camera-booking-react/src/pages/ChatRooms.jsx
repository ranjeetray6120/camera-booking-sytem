import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { Card, Button, Input } from '../components/ui';

const ChatRooms = () => {
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [user, setUser] = useState(null);
    const [showPasswordModal, setShowPasswordModal] = useState(null); // room object
    const [password, setPassword] = useState('');

    const navigate = useNavigate();

    useEffect(() => {
        const userData = JSON.parse(sessionStorage.getItem('loggedInUser'));
        if (!userData) {
            navigate('/login?redirect=/chat-rooms');
            return;
        }
        setUser(userData);
        fetchRooms(userData);
    }, []);

    const fetchRooms = async (userData) => {
        try {
            const username = userData?.name || userData?.adminName;
            const response = await api.get(`/api/chat-rooms?username=${encodeURIComponent(username)}`);
            setRooms(response.data);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching rooms", error);
            setLoading(false);
        }
    };

    const handleJoinClick = (room) => {
        if (!room.isPrivate || room.createdBy === (user.name || user.adminName) || room.authorizedUsers.includes(user.name || user.adminName)) {
            navigate(`/chat-room/${room.id}`);
        } else {
            setShowPasswordModal(room);
        }
    };

    const validateJoin = async (e) => {
        e.preventDefault();
        try {
            const username = user.name || user.adminName;
            const res = await api.post(`/api/chat-rooms/${showPasswordModal.id}/validate?username=${username}&password=${password}`);
            if (res.data === true) {
                navigate(`/chat-room/${showPasswordModal.id}`);
            } else {
                alert("Incorrect Password!");
            }
        } catch (err) {
            alert("Verification Failed");
        }
    };

    const filteredRooms = rooms.filter(room =>
        room.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        room.description?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return (
        <div className="min-h-screen bg-[#0a0a0c] flex items-center justify-center">
            <div className="w-12 h-12 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin"></div>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#0a0a0c] text-white pt-24 pb-12 px-4">
            <div className="container mx-auto max-w-6xl">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
                    <div>
                        <h1 className="text-4xl font-black tracking-tighter mb-2">COMMUNITY <span className="text-indigo-500">ROOMS</span></h1>
                        <p className="text-gray-500 text-sm uppercase tracking-widest font-bold">Discover and join real-time discussions</p>
                    </div>
                    <div className="flex gap-4 w-full md:w-auto">
                        <div className="relative flex-1 md:w-64">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">🔍</span>
                            <input
                                type="text"
                                placeholder="Search rooms..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all font-medium"
                            />
                        </div>
                    </div>
                </div>

                {/* Rooms Grid */}
                {filteredRooms.length === 0 ? (
                    <div className="text-center py-32 bg-white/5 rounded-[3rem] border border-dashed border-white/10">
                        <div className="text-5xl mb-4 opacity-20">💬</div>
                        <h3 className="text-xl font-bold text-gray-400">No rooms found matching your search.</h3>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredRooms.map((room) => (
                            <div key={room.id} className="group bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 hover:bg-white/[0.08] transition-all duration-500 hover:translate-y-[-8px]">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center text-xl font-black shadow-xl shadow-indigo-500/20 group-hover:scale-110 transition-transform">
                                        {room.name.charAt(0).toUpperCase()}
                                    </div>
                                    <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 ${room.isPrivate ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' : 'bg-green-500/10 text-green-500 border border-green-500/20'}`}>
                                        <span className={`w-1.5 h-1.5 rounded-full ${room.isPrivate ? 'bg-amber-500' : 'bg-green-500'} animate-pulse`}></span>
                                        {room.isPrivate ? 'Private' : 'Public'}
                                    </div>
                                </div>

                                <h3 className="text-xl font-black mb-3 group-hover:text-indigo-400 transition-colors uppercase tracking-tight">{room.name}</h3>
                                <p className="text-gray-500 text-sm mb-8 line-clamp-2 font-medium leading-relaxed">{room.description || 'Join the conversation in this community room.'}</p>

                                <div className="flex items-center justify-between pt-6 border-t border-white/5">
                                    <div className="flex flex-col">
                                        <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1">Created By</span>
                                        <span className="text-xs font-black text-gray-300">{room.createdBy}</span>
                                    </div>
                                    <Button
                                        onClick={() => handleJoinClick(room)}
                                        className="rounded-2xl px-6 py-2.5 text-xs font-black group-hover:shadow-[0_0_20px_rgba(79,70,229,0.4)]"
                                    >
                                        JOIN ROOM
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {!loading && rooms.length === 0 && (
                    <div className="text-center py-32 bg-white rounded-3xl border-2 border-dashed border-gray-200">
                        <div className="text-5xl mb-4">🏠</div>
                        <h3 className="text-xl font-bold text-gray-400">No chat rooms yet</h3>
                        <p className="text-gray-400 mt-2">Be the first to create one!</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ChatRooms;
