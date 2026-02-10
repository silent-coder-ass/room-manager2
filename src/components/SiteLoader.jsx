import React, { useState, useEffect } from 'react';

const SiteLoader = ({ onFinish }) => {
    const [count, setCount] = useState(1);
    const [isFading, setIsFading] = useState(false);

    useEffect(() => {
        let startTimestamp = null;
        const duration = 1000; // 1 second total for count

        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);

            // Easing function for smoother count (easeOutQuart)
            // 1 - pow(1 - progress, 4)
            const easeProgress = 1 - Math.pow(1 - progress, 3);

            const currentCount = Math.floor(easeProgress * 99) + 1;
            setCount(currentCount);

            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                setCount(100);
                // Pause at 100 before fading
                setTimeout(() => {
                    setIsFading(true);
                    // Wait for fade transition to finish before unmounting
                    setTimeout(onFinish, 500);
                }, 300);
            }
        };

        window.requestAnimationFrame(step);

        return () => {
            // Cleanup if unmounted (though this component runs once)
        };
    }, []); // Empty dependency array = runs once on mount

    return (
        <div
            className={`fixed inset-0 z-[100] bg-white flex flex-col items-center justify-center transition-opacity duration-500 ease-out ${isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
                }`}
        >
            <div className="relative flex flex-col items-center">
                {/* Large Number */}
                <div className="text-8xl sm:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-br from-gray-900 via-gray-700 to-gray-500 tracking-tighter">
                    {count}
                </div>

                {/* Label */}
                <div className="mt-4 text-xs sm:text-sm font-bold tracking-[0.2em] text-gray-400 uppercase animate-pulse">
                    Loading
                </div>

                {/* Optional decorative line */}
                <div className="w-24 h-1 bg-gray-100 mt-8 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-green-500 transition-all duration-100 ease-linear"
                        style={{ width: `${count}%` }}
                    />
                </div>
            </div>
        </div>
    );
};

export default SiteLoader;
