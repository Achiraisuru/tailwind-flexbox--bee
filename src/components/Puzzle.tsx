import React, { useState, useEffect, useRef } from "react";
import { PuzzleLevel } from "../types";

import { LightBulbIcon, SparklesIcon, EyeIcon } from "./Icons";

interface PuzzleProps {
  level: PuzzleLevel;
  onComplete: () => void;
}

const PuzzleItem: React.FC = () => (
  <div className="h-16 w-16 bg-indigo-500 rounded-lg shadow-lg transition-transform"></div>
);

const GhostItem: React.FC = () => (
  <div className="h-16 w-16 border-2 border-dashed border-slate-500 rounded-lg bg-slate-200/5"></div>
);

export const Puzzle: React.FC<PuzzleProps> = ({ level, onComplete }) => {
  const [userInput, setUserInput] = useState<string>("");
  const [isSolved, setIsSolved] = useState<boolean>(false);
  const [hint, setHint] = useState<string | null>(null);
  const [isHintLoading, setIsHintLoading] = useState<boolean>(false);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [isExplanationLoading, setIsExplanationLoading] =
    useState<boolean>(false);
  const hasCompleted = useRef(false);

  useEffect(() => {
    if (hasCompleted.current || isSolved) return;

    const userClasses = userInput.trim().split(/\s+/).filter(Boolean);
    const solved = level.solution.every((solClass) =>
      userClasses.includes(solClass)
    );

    if (solved) {
      setIsSolved(true);
      hasCompleted.current = true;
      onComplete();
    }
  }, [userInput, level.solution, onComplete, isSolved]);

  const handleGetHint = async () => {
    setIsHintLoading(true);
    setHint(null);

    setIsHintLoading(false);
  };

  const handleShowAnswer = async () => {
    if (window.confirm("Are you sure you want to see the answer?")) {
      if (isSolved) return;

      setIsExplanationLoading(true);
      setExplanation(null);

      // Directly set all states related to solving the puzzle
      setUserInput(level.solution.join(" "));

      setIsSolved(true);

      // Ensure onComplete is only called once
      if (!hasCompleted.current) {
        hasCompleted.current = true;
        onComplete();
      }

      setIsExplanationLoading(false);
    }
  };

  // Base styles for the container, without layout properties like flex or grid
  const containerBaseClasses = level.containerClasses
    .replace("flex", "")
    .replace("grid", "")
    .trim();
  const isFlexPuzzle = level.type === "flex";

  return (
    <div className="bg-slate-800/50 p-6 md:p-8 rounded-xl shadow-lg border border-slate-700">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white mb-2">{level.title}</h2>
        <p className="text-slate-400">{level.description}</p>
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="font-semibold mb-2 text-slate-300">Layout Area</h3>
          <div
            className={`${containerBaseClasses} relative ${
              isSolved ? "border-green-500/50" : "border-slate-700"
            }`}
          >
            {/* Target layout (ghosts) in the background */}
            <div className={`absolute inset-0 ${level.targetClasses}`}>
              {Array.from({ length: level.items }).map((_, i) => (
                <GhostItem key={`ghost-${i}`} />
              ))}
            </div>

            {/* User's layout on top */}
            <div
              className={`absolute inset-0 ${
                isFlexPuzzle ? "flex" : ""
              } ${userInput} transition-all duration-500`}
            >
              {Array.from({ length: level.items }).map((_, i) => (
                <PuzzleItem key={`user-${i}`} />
              ))}
            </div>
          </div>
        </div>

        <div>
          <label
            htmlFor="classInput"
            className="block text-sm font-medium text-slate-300 mb-2"
          >
            Enter your Tailwind classes here:
          </label>
          <textarea
            id="classInput"
            rows={3}
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder="e.g., flex justify-center items-center"
            className="w-full bg-slate-900 border border-slate-600 rounded-md p-3 text-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
            disabled={isSolved}
          />
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row gap-4 items-start">
            <button
              onClick={handleGetHint}
              disabled={isHintLoading || isSolved}
              className="flex items-center gap-2 bg-yellow-600/20 text-yellow-300 px-4 py-2 rounded-md border border-yellow-500/30 hover:bg-yellow-600/30 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isHintLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
                  Getting Hint...
                </>
              ) : (
                <>
                  <LightBulbIcon className="h-5 w-5" />
                  Get Hint
                </>
              )}
            </button>
            <button
              onClick={handleShowAnswer}
              disabled={isExplanationLoading || isSolved}
              className="flex items-center gap-2 bg-sky-600/20 text-sky-300 px-4 py-2 rounded-md border border-sky-500/30 hover:bg-sky-600/30 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isExplanationLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"></div>
                  Revealing...
                </>
              ) : (
                <>
                  <EyeIcon className="h-5 w-5" />
                  Show Answer
                </>
              )}
            </button>
          </div>

          {hint && (
            <div className="flex-1 bg-slate-700/50 p-3 rounded-md border border-slate-600">
              <p className="text-sm text-slate-300 flex items-start gap-2">
                <SparklesIcon className="h-5 w-5 text-indigo-400 flex-shrink-0 mt-0.5" />
                <span>
                  <span className="font-semibold text-indigo-400">Hint:</span>{" "}
                  {hint}
                </span>
              </p>
            </div>
          )}

          {explanation && (
            <div className="flex-1 bg-slate-700/50 p-4 rounded-md border border-slate-600">
              <h4 className="font-semibold text-sky-400 mb-2">Explanation</h4>
              <div
                className="text-slate-300 space-y-2"
                dangerouslySetInnerHTML={{ __html: explanation }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
