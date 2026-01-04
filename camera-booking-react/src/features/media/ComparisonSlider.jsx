import { useState, useRef, useEffect } from 'react';

const ComparisonSlider = ({
    beforeImage,
    afterImage,
    beforeLabel = "Raw Footage",
    afterLabel = "AI Enhanced"
}) => {
    const [sliderPosition, setSliderPosition] = useState(50);
    const [isResizing, setIsResizing] = useState(false);
    const containerRef = useRef(null);

    const handleMove = (e) => {
        if (!isResizing && e.type !== 'mousemove') return;

        const container = containerRef.current;
        if (!container) return;

        const rect = container.getBoundingClientRect();
        const x = (e.pageX || e.touches?.[0].pageX) - rect.left;
        let position = (x / rect.width) * 100;

        if (position < 0) position = 0;
        if (position > 100) position = 100;

        setSliderPosition(position);
    };

    const handleMouseDown = () => setIsResizing(true);
    const handleMouseUp = () => setIsResizing(false);

    useEffect(() => {
        window.addEventListener('mouseup', handleMouseUp);
        window.addEventListener('touchend', handleMouseUp);
        return () => {
            window.removeEventListener('mouseup', handleMouseUp);
            window.removeEventListener('touchend', handleMouseUp);
        };
    }, []);

    return (
        <div
            ref={containerRef}
            className="relative w-full aspect-square md:aspect-video rounded-[3rem] overflow-hidden cursor-ew-resize group shadow-3xl select-none"
            onMouseMove={handleMove}
            onTouchMove={handleMove}
        >
            {/* After Image (Background) */}
            <img
                src={afterImage}
                alt="After"
                className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Before Image (Clipped) */}
            <div
                className="absolute inset-0 w-full h-full overflow-hidden"
                style={{ width: `${sliderPosition}%` }}
            >
                <img
                    src={beforeImage}
                    alt="Before"
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{ width: `${100 / (sliderPosition / 100)}%`, maxWidth: 'none' }}
                />
            </div>

            {/* Slider Handle */}
            <div
                className="absolute inset-y-0 z-20 group-hover:scale-x-150 transition-transform duration-500"
                style={{ left: `${sliderPosition}%` }}
            >
                <div className="absolute inset-y-0 w-0.5 bg-white shadow-[0_0_15px_rgba(255,255,255,0.8)]"></div>

                {/* Handle Circle */}
                <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass-effect border-2 border-white flex items-center justify-center shadow-2xl transition-transform active:scale-90"
                    onMouseDown={handleMouseDown}
                    onTouchStart={handleMouseDown}
                >
                    <div className="flex gap-1">
                        <div className="w-1 h-3 bg-indigo-500 rounded-full"></div>
                        <div className="w-1 h-3 bg-indigo-500 rounded-full"></div>
                    </div>
                </div>
            </div>

            {/* Labels */}
            <div className="absolute bottom-10 left-10 z-30 pointer-events-none">
                <div className="glass-effect text-[10px] font-black tracking-widest uppercase px-4 py-2 rounded-full text-white shadow-xl">
                    {beforeLabel}
                </div>
            </div>

            <div className="absolute bottom-10 right-10 z-30 pointer-events-none">
                <div className="bg-indigo-600/80 backdrop-blur-md text-[10px] font-black tracking-widest uppercase px-4 py-2 rounded-full text-white shadow-xl">
                    {afterLabel}
                </div>
            </div>

            {/* AI Status Badge */}
            <div className="absolute top-10 left-10 z-30 pointer-events-none">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/20 backdrop-blur-md border border-emerald-500/30 text-[10px] font-black text-emerald-400 tracking-widest uppercase">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    AI Processing Stable
                </div>
            </div>
        </div>
    );
};

export default ComparisonSlider;
