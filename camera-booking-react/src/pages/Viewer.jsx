import React from 'react';
import { useParams } from 'react-router-dom';
import Chat from '../features/chat/Chat';
import { Toast } from '../components/ui';
import useViewer from '../features/stream/hooks/useViewer';

const Viewer = () => {
    const { bookingId } = useParams();
    const {
        remoteVideoRef, status, hasStream, user, liveViewerCount, bookingTitle, toast, setToast, setLiveViewerCount
    } = useViewer(bookingId);

    return (
        <div className="h-screen bg-black text-white font-sans overflow-hidden flex flex-col selection:bg-indigo-500/30 relative">
            {toast && (
                <Toast
                    message={toast.message}
                    type={toast.type}
                    onClose={() => setToast(null)}
                />
            )}

            {/* Header Overlay - Minimalist */}
            <div className="h-14 md:h-16 px-4 md:px-8 bg-black/60 backdrop-blur-md border-b border-white/5 flex justify-between items-center z-20 shrink-0">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center font-bold text-lg shadow-lg shadow-indigo-500/20">
                        C
                    </div>
                    <div>
                        <h1 className="text-sm md:text-lg font-bold tracking-tight leading-none">Camera<span className="text-indigo-500">Booking</span></h1>
                        <p className="text-[10px] md:text-xs text-gray-400 capitalize truncate max-w-[150px]">{bookingTitle}</p>
                    </div>
                </div>
                {hasStream && (
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 bg-red-600/20 text-red-500 border border-red-500/30 px-3 py-1 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest animate-pulse shadow-[0_0_15px_rgba(220,38,38,0.2)]">
                            <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-red-600"></span>
                            Live
                        </div>
                        <div className="hidden md:flex items-center gap-2 bg-white/5 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium text-gray-300 border border-white/5">
                            👁️ {liveViewerCount}
                        </div>
                    </div>
                )}
            </div>

            {/* Main Content - Flex Layout */}
            <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">

                {/* Video Feed Section - Takes maximum space */}
                <div className="flex-[3] relative bg-[#050505] flex items-center justify-center overflow-hidden">
                    <div className="relative w-full h-full max-h-[100vh] lg:max-h-full flex items-center justify-center p-0 lg:p-6">
                        <div className={`relative w-full h-full lg:rounded-[2rem] overflow-hidden shadow-2xl transition-all duration-700 ${hasStream ? 'bg-black' : 'bg-[#121214] border border-white/5'} flex items-center justify-center group`}>
                            <video
                                ref={remoteVideoRef}
                                autoPlay
                                playsInline
                                controls
                                className="w-full h-full object-contain"
                            />

                            {/* Status Overlay */}
                            {!hasStream && (
                                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm z-10">
                                    <div className="relative mb-8">
                                        <div className="w-20 h-20 rounded-full border-4 border-indigo-500/20 border-t-indigo-500 animate-spin"></div>
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <div className="w-10 h-10 rounded-full bg-indigo-500/10 animate-pulse"></div>
                                        </div>
                                    </div>
                                    <h2 className="text-xl md:text-2xl font-bold mb-2 tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                                        {status}
                                    </h2>
                                    <p className="text-gray-500 text-xs md:text-sm max-w-xs text-center leading-relaxed px-4">
                                        {status === 'Waiting for broadcast...'
                                            ? 'The photographer hasn\'t started the stream yet. Hang tight!'
                                            : 'Establishing secure connection to the live feed...'}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Chat Sidebar - Drawer on Mobile, Sidebar on Desktop */}
                <div className="lg:w-[400px] xl:w-[450px] flex flex-col border-t lg:border-t-0 lg:border-l border-white/5 bg-[#0e0e10]/95 backdrop-blur-xl h-[40vh] lg:h-auto z-10 shrink-0 shadow-[-10px_0_50px_rgba(0,0,0,0.5)]">
                    <div className="flex-1 overflow-hidden relative p-2 lg:p-4">
                        <div className="h-full rounded-2xl md:rounded-3xl overflow-hidden border border-white/5 bg-black/20">
                            <Chat bookingId={bookingId} user={user} onViewerCountChange={setLiveViewerCount} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Ambient Background Glow */}
            <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-indigo-600/5 rounded-full blur-[150px] -z-10 pointer-events-none"></div>
        </div>
    );
};

export default Viewer;
