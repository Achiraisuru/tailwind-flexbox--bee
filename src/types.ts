export interface PuzzleLevel {
  id: number;
  type: "flex" | "grid";
  title: string;
  description: string;
  containerClasses: string;
  targetClasses: string;
  solution: string[];
  items: number;
  hintPrompt: string;
}

interface Hint {
  id: number;
  tailwindAttribute: string;
  description: string;
}

export interface Question {
  id: number;
  type: "flex" | "grid";
  title: string;
  description: string;
  containerTargetClass: string;
  containerSolutionClass: string[];
  category: string;
  items: [
    {
      width: string;
      height: string;
      itemtargetClass?: string;
      itemSolutionClass?: string[];
      itemSolutionWidth: string;
      itemSolutionHeight: string;
      itemTargetBorderColor?: string;
    },
    {
      width: string;
      height: string;
      itemtargetClass?: string;
      itemSolutionClass?: string[];
      itemSolutionWidth: string;
      itemSolutionHeight: string;
      itemTargetBorderColor?: string;
    },
    {
      width: string;
      height: string;
      itemtargetClass?: string;
      itemSolutionClass?: string[];
      itemSolutionWidth: string;
      itemSolutionHeight: string;
      itemTargetBorderColor?: string;
    }
  ];
  hints: Hint[];
}
