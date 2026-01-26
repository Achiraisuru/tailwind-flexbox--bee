import { useEffect, useRef, useState } from "react";
import "./App.css";
import { ProgressBar } from "./components/progress-bar";
import GhostItem from "./components/ghost-item";
import { QUESTIONS } from "./constants";
import { Question } from "./types/types";
import { Button } from "./components/ui/button";
import { Bee } from "./components/bee";
import { Badge } from "./components/ui/badge";
import { CircleX, ExternalLink, Lightbulb } from "lucide-react";
import { SuccessModal } from "./components/complete-modal";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "./components/ui/select";
import { AdComponent } from "./components/AdDisplay";

export default function App(): React.ReactElement {
  const [levelIndex, setLevelIndex] = useState<number>(0);
  const [currentQuestion, setCurrentQuestion] = useState<Question>(
    QUESTIONS[0],
  );
  const [isSolved, setIsSolved] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [parentFlex, setParentFlex] = useState("");
  const [box1Flex, setBox1Flex] = useState("");
  const [box2Flex, setBox2Flex] = useState("");
  const [box3Flex, setBox3Flex] = useState("");
  const [showHints, setShowHints] = useState<boolean>(false);
  const hasCompleted = useRef<boolean>(false);
  const [difficulty, setDifficulty] = useState("easy");

  useEffect(() => {
    const splitParentClasses = parentFlex.split(/\s+/).filter(Boolean);

    const splitBoxOneClasses = box1Flex.split(/\s+/).filter(Boolean);
    const splitBoxTwoClasses = box2Flex.split(/\s+/).filter(Boolean);
    const splitBoxThreeClasses = box3Flex.split(/\s+/).filter(Boolean);

    const isChildItemOneMatched =
      (currentQuestion.items[0].itemSolutionClass &&
        currentQuestion.items[0].itemSolutionClass.every((item) =>
          splitBoxOneClasses.includes(item),
        )) ??
      true;

    const isChildItemTwoMatched =
      (currentQuestion.items[1].itemSolutionClass &&
        currentQuestion.items[1].itemSolutionClass.every((item) =>
          splitBoxTwoClasses.includes(item),
        )) ??
      true;

    const isChildItemThreeMatched =
      (currentQuestion.items[2].itemSolutionClass &&
        currentQuestion.items[2].itemSolutionClass.every((item) =>
          splitBoxThreeClasses.includes(item),
        )) ??
      true;

    const isParentClassMatched = currentQuestion.containerSolutionClass.every(
      (item) => splitParentClasses.includes(item),
    );

    if (
      isParentClassMatched &&
      isChildItemOneMatched &&
      isChildItemTwoMatched &&
      isChildItemThreeMatched
    ) {
      setIsSolved(true);
    } else {
      setIsSolved(false);
    }
  }, [parentFlex, box1Flex, box2Flex, box3Flex]);

  useEffect(() => {
    setCurrentQuestion(QUESTIONS[levelIndex]);
  }, [levelIndex]);

  const handleNextQuestion = () => {
    setIsSolved(false);
    hasCompleted.current = false;
    if (levelIndex < QUESTIONS.length - 1) {
      setLevelIndex((prevIndex) => prevIndex + 1);
      setShowHints(false);
      setParentFlex("");
      setBox1Flex("");
      setBox2Flex("");
      setBox3Flex("");
    } else {
      setIsFinished(true);
    }
  };

  const handleShowHints = () => {
    setShowHints((prev) => !prev);
  };

  const handleCloseHint = () => {
    setShowHints(false);
  };

  const handleChangeDifficulty = (val: string) => {
    setDifficulty(val);
    if (val === "hard" && showHints) {
      setShowHints(false);
    }
  };

  const progress =
    ((levelIndex + (isFinished ? 1 : 0)) / QUESTIONS.length) * 100;

  const colorMap: Record<string, string> = {
    easy: "border-[#7ed957]",
    medium: "border-[#5170ff]",
    hard: "border-[#ff5757]",
  };

  const focusVisibleColorMap: Record<string, string> = {
    easy: "focus-visible:ring-[#7ed957]",
    medium: "focus-visible:ring-[#5170ff]",
    hard: "focus-visible:ring-[#ff5757]",
  };

  return (
    <section className="h-screen flex flex-col font-poppins bg-blue-50 relative lg:overflow-hidden">
      <div className="grid grid-cols-6 h-full">
        <div className="h-full lg:block hidden">
          <AdComponent slot="8173980703" />
        </div>
        <div className="pt-10 pb-2 flex-1 flex flex-col w-full max-w-7xl mx-auto relative px-5 col-span-full lg:col-span-4">
          <header className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center">
              <div className="w-14 h-14 bg-yellow-500 p-4 rounded-lg font-mono font-bold m-2 relative">
                <Bee />
              </div>
              <div>
                <h1 className="scroll-m-20 text-5xl font-semibold tracking-tight font-joti">
                  <span>
                    Flexbox <span className="text-yellow-500">Bee</span>
                  </span>
                </h1>
                <Badge>Tailwind v4.1</Badge>
              </div>
            </div>
            <div className="pt-5 md:pt-0">
              <Select value={difficulty} onValueChange={handleChangeDifficulty}>
                <SelectTrigger
                  className={`w-full p-5 ${focusVisibleColorMap[difficulty]}  ${colorMap[difficulty]}`}
                >
                  <SelectValue placeholder="Select a fruit" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Difficulty</SelectLabel>
                    <SelectItem value="easy">
                      <Bee color="#7ed957" className="size-1" />
                    </SelectItem>
                    <SelectItem value="medium">
                      <div className="flex gap-2">
                        <Bee color="#5170ff" className="size-1" />
                        <Bee color="#5170ff" className="size-1" />
                      </div>
                    </SelectItem>
                    <SelectItem value="hard">
                      <div className="flex gap-2">
                        <Bee color="#ff5757" className="size-1" />
                        <Bee color="#ff5757" className="size-1" />
                        <Bee color="#ff5757" className="size-1" />
                      </div>
                    </SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </header>

          <div className="py-5">
            <div className="flex justify-between space-y-1">
              <div>Overall Progress</div>
              <div>
                Level {levelIndex + 1} / {QUESTIONS.length}
              </div>
            </div>
            <ProgressBar progress={progress} />
          </div>

          <div className=" flex flex-col mt-5">
            <div className=" flex flex-col">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 flex-1">
                <div>
                  {difficulty !== "hard" && (
                    <div className="pb-5">
                      <h4 className="scroll-m-20 text-xl font-semibold tracking-tight">
                        {currentQuestion.title}
                      </h4>
                      <p className="leading-7">{currentQuestion.description}</p>
                    </div>
                  )}

                  {/* code editor */}
                  <div>
                    <div className="bg-gray-900 rounded-lg p-6 mb-8 shadow-lg overflow-x-auto">
                      <div className="font-mono text-sm flex">
                        {/* Line Numbers */}
                        <div className="text-gray-600 select-none pr-4 border-r border-gray-700 mr-4 leading-8 hidden md:block ">
                          <div className="h-8 flex items-center">1</div>
                          <div className="h-8 flex items-center">2</div>
                          <div className="h-8 flex items-center">3</div>
                          <div className="h-8 flex items-center">4</div>
                          <div className="h-8 flex items-center">5</div>
                        </div>

                        {/* Code Content */}
                        <div className="flex-1 leading-8">
                          <div className="flex items-center gap-2 md:h-8">
                            <span className="text-gray-500">
                              &lt;div class="
                            </span>
                            <input
                              type="text"
                              value={parentFlex}
                              onChange={(e) => setParentFlex(e.target.value)}
                              placeholder="flex"
                              className="user-input  md:w-80 "
                            />
                            <span className="text-gray-500">"&gt;</span>
                          </div>
                          <div className="ml-4 flex items-center gap-2 md:h-8">
                            <span className="text-gray-500">
                              &lt;div class="{currentQuestion.items[0].width}
                            </span>
                            {currentQuestion.items[0].itemSolutionClass && (
                              <input
                                type="text"
                                value={box1Flex}
                                onChange={(e) => setBox1Flex(e.target.value)}
                                placeholder="?"
                                className="user-input"
                              />
                            )}

                            <span className="text-gray-500 flex">
                              ..."&gt; <Bee className="" color="#7ed957" />{" "}
                              &lt;/div&gt;
                            </span>
                          </div>
                          <div className="ml-4 flex items-center gap-2 md:h-8">
                            <span className="text-gray-500">
                              &lt;div class="{currentQuestion.items[1].width}
                            </span>
                            {currentQuestion.items[1].itemSolutionClass && (
                              <input
                                type="text"
                                value={box2Flex}
                                onChange={(e) => setBox2Flex(e.target.value)}
                                placeholder="?"
                                className="user-input"
                              />
                            )}
                            <span className="text-gray-500 flex">
                              ..."&gt;
                              <Bee className="" color="#ff5757" />
                              &lt;/div&gt;
                            </span>
                          </div>
                          <div className="ml-4 flex items-center gap-2 md:h-8">
                            <span className="text-gray-500">
                              &lt;div class="{currentQuestion.items[2].width}
                            </span>
                            {currentQuestion.items[2].itemSolutionClass && (
                              <input
                                type="text"
                                value={box3Flex}
                                onChange={(e) => setBox3Flex(e.target.value)}
                                placeholder="?"
                                className="user-input"
                              />
                            )}
                            <span className="text-gray-500 flex">
                              ..."&gt; <Bee color="#5170ff" className="" />
                              &lt;/div&gt;
                            </span>
                          </div>
                          <div className="text-gray-500 md:h-8 flex items-center">
                            &lt;/div&gt;
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-end gap-2">
                        {difficulty === "easy" && (
                          <Button
                            onClick={handleShowHints}
                            className="bg-yellow-500 text-black shadow-[0_4px_0_hsl(40,96%,40%)] 
                        transition-all 
                        active:translate-y-[7px] active:shadow-none
                        hover:bg-yellow-400
                        duration-100 cursor-pointer rounded-lg"
                          >
                            <Lightbulb /> Hint
                          </Button>
                        )}

                        {isSolved && (
                          <Button
                            onClick={handleNextQuestion}
                            className="px-5 rounded-xl 
                        cursor-pointer
                        shadow-[0_4px_0_hsl(210,87%,36%)] 
                        transition-all 
                        active:translate-y-[7px] active:shadow-none
                        duration-100"
                          >
                            {currentQuestion.id ===
                            QUESTIONS[QUESTIONS.length - 1].id
                              ? "Finish"
                              : "Next"}
                          </Button>
                        )}
                      </div>

                      {difficulty === "medium" &&
                        currentQuestion.fullReferenceUrl.trim() !== "" && (
                          <div className="text-sm flex justify-center py-2">
                            <a
                              href={currentQuestion.fullReferenceUrl}
                              className="flex items-center gap-1 text-blue-600"
                              target="_blank"
                            >
                              Use the reference to find the answers
                              <ExternalLink size={15} />
                            </a>
                          </div>
                        )}
                    </div>

                    {showHints && difficulty === "easy" && (
                      <div className="text-sm my-8 bg-yellow-300/30 rounded-lg">
                        <div className="flex justify-end  p-2">
                          <CircleX
                            onClick={handleCloseHint}
                            className="text-red-600 cursor-pointer"
                          />
                        </div>
                        <div className="px-8 pb-8">
                          {currentQuestion.hints.map((item) => (
                            <div
                              className="grid grid-cols-2 space-y-2"
                              key={item.id}
                            >
                              <div className="font-bold">
                                {item.tailwindAttribute}
                              </div>
                              <div>{item.description}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="h-full min-h-[65vh] ">
                  <div
                    className={`h-full relative rounded-xl border-3 ${
                      isSolved ? "border-green-500" : "border-blue-600"
                    } bg-blue-100`}
                  >
                    <div className={`${parentFlex} h-full `}>
                      <div
                        className={`${currentQuestion.items[0].width} ${currentQuestion.items[0].height} ${box1Flex} bg-yellow-500 rounded-lg m-2 relative`}
                      >
                        <Bee color="#7ed957" />
                      </div>
                      <div
                        className={`${currentQuestion.items[1].width} ${currentQuestion.items[1].height} 
                        ${box2Flex} bg-yellow-500 rounded-lg m-2 relative`}
                      >
                        <Bee color="#ff5757" />
                      </div>
                      <div
                        className={`${currentQuestion.items[2].width} ${currentQuestion.items[2].height} ${box3Flex} bg-yellow-500 rounded-lg m-2 relative`}
                      >
                        <Bee color="#5170ff" />
                      </div>
                    </div>

                    <div
                      className={`absolute inset-0 ${currentQuestion.containerTargetClass}`}
                    >
                      {Array.from(currentQuestion.items).map((item, i) => (
                        <GhostItem
                          key={i}
                          color={`${
                            item.itemTargetBorderColor === "#7ed957"
                              ? "border-green-500"
                              : item.itemTargetBorderColor === "#ff5757"
                                ? "border-[#ff5757]"
                                : item.itemTargetBorderColor === "#5170ff"
                                  ? "border-[#5170ff]"
                                  : ""
                          } `}
                          width={item.width}
                          height={item.height}
                          custom={item.itemtargetClass ?? ""}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <footer className="flex flex-col justify-end h-full mt-2 lg:mt-0">
            <a
              target="_blank"
              href="https://tailwindcss.com/docs/installation/using-vite"
              className="text-sm text-blue-600 flex items-center gap-2"
            >
              Tailwind CSS Docs <ExternalLink size={15} />
            </a>
            <p className="text-sm">© 2025 Flexbox Bee. All rights reserved.</p>
          </footer>
          <SuccessModal isOpen={isFinished} />
        </div>
        <div className="h-full lg:block hidden">
          <AdComponent slot="8173980703" />
        </div>
      </div>
    </section>
  );
}
