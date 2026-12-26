import { useState, useEffect } from "react";
import "./LoadingScreen.css";
import { preloadAssets } from "@/utils/preloadAssets";

const LoadingScreen = ({ onFinished }) => {
    const [progress, setProgress] = useState(0); // real share of assets loaded
    const [isRevealed, setIsRevealed] = useState(false);
    const [isAnimationFinished, setIsAnimationFinished] = useState(false);

    useEffect(() => preloadAssets(setProgress), []);

    const handleReveal = () => {
        setIsRevealed(true);
    };

    const handleAnimationFinished = () => {
        setIsAnimationFinished(true);
        if (onFinished) onFinished();
    };

    // Auto-reveal when progress hits 100%
    useEffect(() => {
        if (progress >= 100 && !isRevealed) {
            // Small delay for UX
            const timer = setTimeout(() => {
                handleReveal();
            }, 500);
            return () => clearTimeout(timer);
        }
    }, [progress, isRevealed]);

    if (isAnimationFinished) {
        return null;
    }

    return (
        <div className="loading-screen">
            <div
                className={`background-top-half ${isRevealed ? "revealed" : ""}`}
                onTransitionEnd={handleAnimationFinished}
            ></div>
            <div
                className={`background-bottom-half ${isRevealed ? "revealed" : ""}`}
            ></div>
            <div className="loading-screen-info-container">
                {progress < 100 || !isRevealed ? (
                    <div className="loading-bar-container">
                        <div
                            className={`loading-bar ${isRevealed ? "revealed" : ""}`}
                            style={{ width: `${progress}%` }}
                        ></div>
                        {!isRevealed && <div className="percentage">{Math.round(progress)}%</div>}
                    </div>
                ) : null}
            </div>
        </div>
    );
};

export default LoadingScreen;
