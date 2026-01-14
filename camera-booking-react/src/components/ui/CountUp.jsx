
import React, { useState, useEffect, useRef } from 'react';

const CountUp = ({ end, duration = 2000, suffix = '', prefix = '', formatter = (acc) => acc }) => {
    const [count, setCount] = useState(0);
    const countRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 } // Trigger when 10% visible
        );

        if (countRef.current) {
            observer.observe(countRef.current);
        }

        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isVisible) return;

        let startTime = null;
        let animationFrame;

        const animate = (timestamp) => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;

            // Ease-out expo function: 1 - Math.pow(2, -10 * t)
            // Or simple ease-out quad for smoother end: t * (2 - t)
            const percentage = Math.min(progress / duration, 1);

            // Ease out quart
            const easeProgress = 1 - Math.pow(1 - percentage, 4);

            const currentCount = Math.floor(easeProgress * end);

            setCount(currentCount);

            if (progress < duration) {
                animationFrame = requestAnimationFrame(animate);
            } else {
                setCount(end);
            }
        };

        animationFrame = requestAnimationFrame(animate);

        return () => cancelAnimationFrame(animationFrame);
    }, [end, duration, isVisible]); // Re-run if visibility changes

    return <span ref={countRef}>{prefix}{formatter(count)}{suffix}</span>;
}

export default CountUp;
