import { useState, useEffect } from 'react';

export default function SplashScreen({ onFinish }: { onFinish: () => void }) {
    const [progress, setProgress] = useState(0);
    const [fadeOut, setFadeOut] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                return prev + 2;
            });
        }, 40);

        const timer = setTimeout(() => {
            setFadeOut(true);
            setTimeout(onFinish, 800);
        }, 2500);

        return () => {
            clearInterval(interval);
            clearTimeout(timer);
        };
    }, [onFinish]);

    return (
        <div
            className={`fixed inset-0 z-[9999] flex items-center justify-center transition-opacity duration-700 ${fadeOut ? 'opacity-0' : 'opacity-100'
                }`}
            style={{
                background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 30%, #0f3460 60%, #1a1a2e 100%)',
            }}
        >
            <audio src="/song.mp3" autoPlay preload="auto" />
            {/* Animated background particles */}
            <div className="absolute inset-0 overflow-hidden">
                {[...Array(20)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute rounded-full"
                        style={{
                            width: `${Math.random() * 4 + 2}px`,
                            height: `${Math.random() * 4 + 2}px`,
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                            background: `rgba(${180 + Math.random() * 75}, ${150 + Math.random() * 50}, ${50 + Math.random() * 50}, ${0.3 + Math.random() * 0.4})`,
                            animation: `splashFloat ${3 + Math.random() * 4}s ease-in-out infinite`,
                            animationDelay: `${Math.random() * 2}s`,
                        }}
                    />
                ))}
            </div>

            {/* Central content */}
            <div className="relative text-center px-8">
                {/* Decorative ring */}
                <div className="relative w-32 h-32 mx-auto mb-8">
                    {/* Outer spinning ring */}
                    <div
                        className="absolute inset-0 rounded-full border-2 border-transparent"
                        style={{
                            borderTopColor: '#d4a843',
                            borderRightColor: 'rgba(212, 168, 67, 0.3)',
                            animation: 'splashSpin 1.5s linear infinite',
                        }}
                    />
                    {/* Inner ring */}
                    <div
                        className="absolute inset-3 rounded-full border border-transparent"
                        style={{
                            borderBottomColor: 'rgba(212, 168, 67, 0.6)',
                            borderLeftColor: 'rgba(212, 168, 67, 0.2)',
                            animation: 'splashSpin 2s linear infinite reverse',
                        }}
                    />
                    {/* Diamond icon */}
                    <div className="absolute inset-0 flex items-center justify-center">
                        <svg
                            width="40"
                            height="40"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#d4a843"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            style={{
                                animation: 'splashPulse 2s ease-in-out infinite',
                                filter: 'drop-shadow(0 0 10px rgba(212, 168, 67, 0.5))',
                            }}
                        >
                            <path d="M6 3h12l4 6-10 13L2 9z" />
                            <path d="M11 3l1 10" />
                            <path d="M2 9h20" />
                            <path d="M6.5 3L12 13 17.5 3" />
                        </svg>
                    </div>
                </div>

                {/* Brand name */}
                <h1
                    className="font-serif text-4xl sm:text-5xl font-bold tracking-wider mb-3"
                    style={{
                        background: 'linear-gradient(135deg, #d4a843, #f0d68a, #d4a843)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        animation: 'splashShimmer 3s ease-in-out infinite',
                        backgroundSize: '200% 100%',
                    }}
                >
                    RIMAS
                </h1>
                <p
                    className="text-sm sm:text-base tracking-[0.4em] uppercase mb-10"
                    style={{
                        color: 'rgba(212, 168, 67, 0.7)',
                        animation: 'splashFadeUp 1s ease-out 0.3s both',
                    }}
                >
                    Jewelry
                </p>

                {/* Tagline */}
                <p
                    className="text-xs sm:text-sm mb-8 italic"
                    style={{
                        color: 'rgba(255, 255, 255, 0.5)',
                        animation: 'splashFadeUp 1s ease-out 0.6s both',
                    }}
                >
                    L'élégance qui vous ressemble
                </p>

                {/* Progress bar */}
                <div className="w-48 mx-auto">
                    <div
                        className="h-[2px] rounded-full overflow-hidden"
                        style={{ background: 'rgba(212, 168, 67, 0.15)' }}
                    >
                        <div
                            className="h-full rounded-full transition-all duration-100 ease-out"
                            style={{
                                width: `${progress}%`,
                                background: 'linear-gradient(90deg, #d4a843, #f0d68a)',
                                boxShadow: '0 0 8px rgba(212, 168, 67, 0.4)',
                            }}
                        />
                    </div>
                    <p
                        className="text-[10px] mt-3 tracking-widest uppercase"
                        style={{ color: 'rgba(212, 168, 67, 0.4)' }}
                    >
                        Chargement...
                    </p>
                </div>
            </div>

            {/* CSS Animations */}
            <style>{`
        @keyframes splashSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes splashPulse {
          0%, 100% { transform: scale(1); opacity: 0.8; }
          50% { transform: scale(1.1); opacity: 1; }
        }
        @keyframes splashFloat {
          0%, 100% { transform: translateY(0) scale(1); opacity: 0.3; }
          50% { transform: translateY(-20px) scale(1.2); opacity: 0.6; }
        }
        @keyframes splashFadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes splashShimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>
        </div>
    );
}
