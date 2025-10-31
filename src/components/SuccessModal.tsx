import React from "react";
import { CheckCircleIcon } from "./Icons";
import { useEffect } from "react";
import confetti from "canvas-confetti";

interface SuccessModalProps {
  isOpen: boolean;
}

export const SuccessModal: React.FC<SuccessModalProps> = ({ isOpen }) => {
  if (!isOpen) return null;

  useEffect(() => {
    const duration = 15 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = {
      startVelocity: 30,
      spread: 360,
      ticks: 60,
      zIndex: 9999,
    };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        clearInterval(interval);
        return;
      }

      const particleCount = 50 * (timeLeft / duration);

      // left burst
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      });

      // right burst
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      });
    }, 250);

    // Cleanup on unmount
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div
        className="bg-primary rounded-xl p-8 shadow-2xl border border-slate-700 w-full max-w-md text-center transform transition-all"
        onClick={(e) => e.stopPropagation()}
      >
        <CheckCircleIcon className="h-20 w-20 text-green-400 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-white">Congraulations!</h2>
        <p className="text-slate-200 mt-2 mb-6">
          Great job! You've solved all the levels.
        </p>
      </div>
    </div>
  );
};
