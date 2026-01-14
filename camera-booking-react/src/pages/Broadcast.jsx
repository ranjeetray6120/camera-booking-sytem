import React from 'react';
import { useParams } from 'react-router-dom';
import { Toast, Button } from '../components/ui';
import Chat from '../features/chat/Chat';
import useBroadcast from '../features/stream/hooks/useBroadcast';

const Broadcast = () => {
    const { bookingId } = useParams();
    const {
        localVideoRef, isLive, user, liveViewerCount, setLiveViewerCount, bookingTitle, toast, setToast, showToast,
        isScreenSharing, startStreaming, toggleScreenShare
    } = useBroadcast(bookingId);

    return (
        <div className="h-screen bg-[#0a0a0c] text-white font-sans flex flex-col overflow-hidden w-full selection:bg-primary-500/30 relative">
            {toast && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={() => setToast(null)}
                />
            )}

            {/* Top Navigation Bar */}
            <div className="h-16 z-30 px-6 bg-black/40 backdrop-blur-xl border-b border-white/5 flex justify-between items-center shrink-0">
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-600 to-indigo-600 flex items-center justify-center font-bold shadow-lg shadow-primary-500/20 text-sm">
                        🎥
                    </div>
                    <div className="flex flex-col">
                        <h1 className="text-sm font-bold tracking-tight leading-none">Studio<span className="text-primary-500">Mode</span></h1>
                        <span className="text-[10px] text-gray-500 font-mono truncate max-w-[150px]">{bookingTitle}</span>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <div className="hidden md:flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase text-gray-400 border border-white/10">
                        <span className={`w-1.5 h-1.5 rounded-full ${isLive ? 'bg-green-500 animate-pulse' : 'bg-gray-600'}`}></span>
                        <span>{isLive ? 'Server Connected' : 'Ready to Stream'}</span>
                    </div>
                    {isLive && (
                        <div className="flex items-center gap-2 bg-red-600/20 text-red-500 border border-red-500/30 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase animate-pulse shadow-[0_0_15px_rgba(239,68,68,0.2)]">
                            LIVE
                        </div>
                    )}
                </div>
            </div>

            {/* Main Studio View - Grid Layout */}
            <div className="flex-1 flex flex-col lg:flex-row overflow-y-auto lg:overflow-hidden">

                {/* Left: Video Feed Section */}
                <div className="flex-none lg:flex-[3] relative p-4 lg:p-6 flex flex-col justify-center bg-gradient-to-br from-black/0 to-black/40 min-h-[50vh] lg:min-h-0">
                    <div className="w-full h-full flex flex-col">
                        <div className={`relative flex-1 bg-black rounded-[2rem] overflow-hidden shadow-2xl transition-all duration-500 ${isLive ? 'ring-2 ring-red-500/20 shadow-[0_0_50px_rgba(0,0,0,0.5)]' : 'ring-1 ring-white/10'}`}>
                            <video
                                ref={localVideoRef}
                                autoPlay
                                muted
                                playsInline
                                className="w-full h-full object-cover"
                            />

                            {/* Stream Overlays */}
                            <div className="absolute top-6 left-6 flex flex-col gap-2">
                                {isLive && (
                                    <div className="bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 flex items-center gap-2 shadow-xl">
                                        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                                        <span className="text-[10px] text-white font-bold uppercase tracking-wider">On Air</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Bottom Actions Bar (Below Video) */}
                        <div className="mt-6 flex justify-between items-center bg-white/5 backdrop-blur-md p-4 rounded-2xl border border-white/5">
                            <div className="flex items-center gap-6">
                                <div className="text-center">
                                    <span className="text-[10px] text-gray-500 uppercase tracking-widest block mb-1">Viewers</span>
                                    <span className="text-xl font-bold font-mono">{isLive ? liveViewerCount : '0'}</span>
                                </div>
                                <div className="w-px h-8 bg-white/10"></div>
                                <div className="text-center">
                                    <span className="text-[10px] text-gray-500 uppercase tracking-widest block mb-1">Quality</span>
                                    <span className={`text-xl font-bold font-mono ${isLive ? 'text-green-500' : 'text-gray-500'}`}>1080p</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                {isLive && (
                                    <button
                                        onClick={toggleScreenShare}
                                        className={`font-bold py-3 px-6 rounded-xl shadow-lg transition-all flex items-center gap-2 hover:scale-105 active:scale-95 ${isScreenSharing
                                            ? 'bg-yellow-600 hover:bg-yellow-500 text-white'
                                            : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/20'
                                            }`}
                                    >
                                        <span>{isScreenSharing ? 'Stop Sharing' : 'Share Screen'}</span>
                                    </button>
                                )}

                                {!isLive ? (
                                    <button
                                        onClick={startStreaming}
                                        className="bg-primary-600 hover:bg-primary-500 text-white font-bold py-3 px-8 rounded-xl shadow-lg shadow-primary-600/20 transition-all flex items-center gap-2 hover:scale-105 active:scale-95"
                                    >
                                        <span className="w-2 h-2 bg-white rounded-full"></span>
                                        Go Live
                                    </button>
                                ) : (
                                    <button
                                        onClick={() => window.location.reload()}
                                        className="bg-red-600 hover:bg-red-500 text-white font-bold py-3 px-8 rounded-xl shadow-lg shadow-red-600/20 transition-all flex items-center gap-2 hover:scale-105 active:scale-95"
                                    >
                                        Stop Stream
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right: Sidebar Controls */}
                <div className="lg:w-[400px] xl:w-[450px] flex flex-col border-l border-white/5 bg-[#0e0e10]/50 backdrop-blur-sm">
                    {/* Share Widget */}
                    <div className="p-6 border-b border-white/5">
                        <div className="flex items-center justify-between mb-3">
                            <h3 className="text-xs font-bold text-white uppercase tracking-widest">Share Stream</h3>
                            <span className="text-[10px] text-primary-400 font-bold bg-primary-500/10 px-2 py-0.5 rounded text-center">PUBLIC LINK</span>
                        </div>
                        <div className="flex items-center gap-2 bg-black/40 p-1.5 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                            <div className="flex-1 overflow-hidden px-2">
                                <p className="text-[10px] text-gray-400 truncate font-mono">
                                    {(window.location.hostname === 'localhost' ? 'http://192.168.1.3:5173' : window.location.origin)}/watch/{bookingId}?studio={user?.companyCode}
                                </p>
                            </div>
                            <Button
                                onClick={() => {
                                    const baseUrl = window.location.hostname === 'localhost' ? 'http://192.168.1.3:5173' : window.location.origin;
                                    const url = `${baseUrl}/watch/${bookingId}?studio=${user?.companyCode}`;
                                    navigator.clipboard.writeText(url);
                                    showToast('Link copied to clipboard!', 'success');
                                }}
                                variant="outline"
                                className="h-7 text-[10px] py-0 rounded-lg px-3 bg-white/5 hover:bg-white/10 border-none text-white overflow-visible"
                            >
                                Copy
                            </Button>
                        </div>
                    </div>

                    {/* Chat Area - Grows to fill space */}
                    <div className="flex-1 overflow-hidden relative p-4">
                        <div className="absolute inset-0 p-4 pb-20 lg:pb-4">
                            <div className="h-full rounded-3xl overflow-hidden border border-white/5 shadow-inner">
                                <Chat bookingId={bookingId} user={user} onViewerCountChange={setLiveViewerCount} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Background Decorative Elements */}
            <div className="fixed top-20 left-20 w-[600px] h-[600px] bg-primary-600/5 rounded-full blur-[150px] -z-10 pointer-events-none"></div>
            <div className="fixed bottom-20 right-20 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[150px] -z-10 pointer-events-none"></div>
        </div>
    );
};

export default Broadcast;
