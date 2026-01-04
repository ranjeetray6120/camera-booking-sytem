import React from 'react';
import { Button } from '../../../components/ui';
import { useNavigate } from 'react-router-dom';

const LiveControlTab = ({
    activeStreams,
    endedStreams,
    bookings,
    terminateStream,
    setActiveTab,
    navigateToBroadcast
}) => {
    const navigate = useNavigate();

    return (
        <div className="space-y-8 animate-fade-in pb-12">
            {/* Header with Stats */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
                <div>
                    <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Live Control <span className="text-indigo-500">Center</span></h2>
                    <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mt-1">Monitor and manage real-time broadcasts</p>
                </div>
                <div className="flex gap-4 w-full lg:w-auto">
                    <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm flex-1 lg:flex-none lg:min-w-[180px]">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Active Streams</p>
                        <div className="flex items-center gap-2">
                            <span className="text-2xl font-black text-gray-900 dark:text-white">{activeStreams.length}</span>
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                        </div>
                    </div>
                    <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl border border-gray-200 dark:border-gray-700 shadow-sm flex-1 lg:flex-none lg:min-w-[180px]">
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Today's Total</p>
                        <div className="flex items-center gap-2">
                            <span className="text-2xl font-black text-gray-900 dark:text-white">
                                {bookings.filter(b => new Date(b.bookingDate).toDateString() === new Date().toDateString()).length}
                            </span>
                            <span className="text-gray-400 text-xs font-bold uppercase">Bookings</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Main Monitoring Area */}
                <div className="lg:col-span-8 space-y-8">
                    {/* Active Streams Section */}
                    <div>
                        <div className="flex items-center gap-4 mb-6">
                            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Active Monitoring</h3>
                            <div className="h-px flex-1 bg-gray-200 dark:bg-gray-700/50"></div>
                        </div>

                        {activeStreams.length === 0 ? (
                            <div className="bg-white dark:bg-gray-800/50 p-16 rounded-[2.5rem] border-2 border-dashed border-gray-200 dark:border-gray-700/50 text-center">
                                <div className="w-20 h-20 bg-gray-100 dark:bg-gray-700/50 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">📡</div>
                                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Operational: No Active Feeds</h3>
                                <p className="text-gray-500 dark:text-gray-400 max-w-sm mx-auto">Systems are green. All photography sessions are currently off-air or yet to start.</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {activeStreams.map(stream => (
                                    <div key={stream.id} className="bg-white dark:bg-gray-800 rounded-[2rem] shadow-xl shadow-indigo-500/5 border border-gray-200 dark:border-gray-700 overflow-hidden group hover:border-indigo-500/50 transition-all">
                                        <div className="bg-gray-900 aspect-video relative overflow-hidden">
                                            <img
                                                src={stream.platform === 'INSTAGRAM' ? "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=400" : "/images/live-stream-preview.png"}
                                                alt="Stream Preview"
                                                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent"></div>
                                            <div className="absolute top-4 left-4 flex gap-2">
                                                <div className="bg-red-600 px-3 py-1 rounded-full text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-2">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                                                    LIVE
                                                </div>
                                                <div className="bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black text-indigo-300 uppercase tracking-widest border border-white/10">
                                                    {stream.platform}
                                                </div>
                                            </div>
                                            <div className="absolute bottom-4 left-4 right-4 text-white">
                                                <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-1">{stream.booking?.eventType}</p>
                                                <h4 className="text-lg font-black truncate">{stream.booking?.customerName}</h4>
                                            </div>
                                        </div>
                                        <div className="p-6">
                                            <div className="flex gap-3">
                                                <Button
                                                    onClick={() => window.open(`/watch/${stream.booking?.id}`, '_blank')}
                                                    className="flex-1 rounded-xl h-11 text-xs font-bold shadow-indigo-500/20"
                                                    variant="primary"
                                                >
                                                    Console View
                                                </Button>
                                                <Button
                                                    onClick={() => terminateStream(stream.id)}
                                                    className="px-4 rounded-xl h-11"
                                                    variant="danger"
                                                >
                                                    🛑
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Recent Activity Log */}
                    <div>
                        <div className="flex items-center gap-4 mb-6">
                            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Recent Activity</h3>
                            <div className="h-px flex-1 bg-gray-200 dark:bg-gray-700/50"></div>
                        </div>
                        <div className="bg-white dark:bg-gray-800 rounded-3xl border border-gray-200 dark:border-gray-700 overflow-hidden">
                            {endedStreams.length === 0 ? (
                                <div className="p-12 text-center text-gray-400 text-sm italic">No recent history available</div>
                            ) : (
                                <div className="divide-y divide-gray-100 dark:divide-gray-700">
                                    {endedStreams.slice(0, 5).map(log => (
                                        <div key={log.id} className="p-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                                            <div className="flex items-center gap-4">
                                                <div className="w-10 h-10 bg-gray-100 dark:bg-gray-700 rounded-xl flex items-center justify-center text-lg">📁</div>
                                                <div>
                                                    <h4 className="text-sm font-bold text-gray-800 dark:text-gray-200">{log.booking?.eventType} • {log.booking?.customerName}</h4>
                                                    <p className="text-[10px] text-gray-500 font-medium uppercase tracking-wider">Ended {new Date(log.updatedAt).toLocaleString()}</p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <span className="text-[10px] font-black bg-gray-100 dark:bg-gray-900 px-2 py-1 rounded text-gray-500">{log.platform}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Sidebar Area */}
                <div className="lg:col-span-4 space-y-8">
                    {/* Ready to Stream Queue */}
                    <div className="bg-indigo-600 rounded-[2.5rem] p-8 text-white shadow-xl shadow-indigo-600/20 relative overflow-hidden">
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
                        <h3 className="text-xl font-black mb-6 flex items-center gap-3">
                            <span>🚀</span> Ready to Go
                        </h3>
                        <div className="space-y-4">
                            {bookings.filter(b => b.status === 'APPROVED' && !activeStreams.some(as => as.booking?.id === b.id) && !endedStreams.some(es => es.booking?.id === b.id)).length === 0 ? (
                                <p className="text-indigo-200 text-sm opacity-80 italic">No approved bookings waiting in queue.</p>
                            ) : (
                                bookings.filter(b => b.status === 'APPROVED' && !activeStreams.some(as => as.booking?.id === b.id) && !endedStreams.some(es => es.booking?.id === b.id)).slice(0, 3).map(b => (
                                    <div key={b.id} className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 flex items-center justify-between group hover:bg-white/20 transition-all">
                                        <div>
                                            <p className="text-[10px] font-bold text-indigo-200 uppercase tracking-widest leading-none mb-1">{b.eventType}</p>
                                            <h4 className="text-sm font-black truncate">{b.customerName}</h4>
                                        </div>
                                        <button
                                            onClick={() => navigate(`/broadcast/${b.id}`)}
                                            className="w-8 h-8 bg-white text-indigo-600 rounded-lg flex items-center justify-center text-xs shadow-lg transform group-hover:scale-110 transition-transform"
                                        >
                                            📡
                                        </button>
                                    </div>
                                ))
                            )}
                        </div>
                        <button
                            onClick={() => setActiveTab('bookings')}
                            className="w-full mt-6 py-3 border border-indigo-400 rounded-2xl text-xs font-bold hover:bg-indigo-500 transition-colors"
                        >
                            Manage All Bookings
                        </button>
                    </div>

                    {/* Support/Quick Help */}
                    <div className="bg-amber-100 dark:bg-amber-900/20 rounded-[2.5rem] p-8 border border-amber-200 dark:border-amber-800/50">
                        <h3 className="text-lg font-bold text-amber-800 dark:text-amber-400 mb-4 flex items-center gap-3">
                            <span>💡</span> Pro Tip
                        </h3>
                        <p className="text-sm text-amber-900/70 dark:text-amber-300 font-medium leading-relaxed">
                            Always monitor the session bandwidth. If you notice drops, ask the photographer to lower the bitrate from the broadcast settings.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LiveControlTab;
