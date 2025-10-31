import {  PuzzleLevel } from "./types";

export const LEVELS: PuzzleLevel[] = [
  {
    id: 1,
    type: "flex",
    title: "Center the Item",
    description:
      "Use Flexbox to perfectly center the item both horizontally and vertically within the container.",
    containerClasses:
      "flex bg-slate-800/50 rounded-lg border-2 border-slate-700 w-full h-64 p-4",
    targetClasses: "flex justify-center items-center",
    solution: ["justify-center", "items-center"],
    items: 1,
    hintPrompt:
      "How can you control alignment on both the main and cross axes in Flexbox?",
  },
  {
    id: 2,
    type: "flex",
    title: "Space Them Out",
    description:
      "These three items are too close! Use Flexbox to distribute them evenly with space between them.",
    containerClasses:
      "flex bg-slate-800/50 rounded-lg border-2 border-slate-700 w-full h-64 p-4",
    targetClasses: "flex justify-between items-center",
    solution: ["justify-between", "items-center"],
    items: 3,
    hintPrompt:
      "Which justify property pushes the first and last items to the edges?",
  },
  {
    id: 3,
    type: "flex",
    title: "Columnar Arrangement",
    description:
      "Arrange the items in a vertical column and distribute them with space around each one.",
    containerClasses:
      "flex bg-slate-800/50 rounded-lg border-2 border-slate-700 w-full h-64 p-4",
    targetClasses: "flex flex-col justify-around",
    solution: ["flex-col", "justify-around"],
    items: 3,
    hintPrompt:
      "What class changes the direction of the main axis? And which justify property gives equal space on all sides of an item?",
  },
  {
    id: 4,
    type: "flex",
    title: "Wrapping Up",
    description:
      "There are too many items to fit in one row. Make them wrap to the next line and add a gap between them.",
    containerClasses:
      "flex bg-slate-800/50 rounded-lg border-2 border-slate-700 w-full h-64 p-4",
    targetClasses: "flex flex-wrap items-center gap-4",
    solution: ["flex-wrap", "gap-4"],
    items: 8,
    hintPrompt:
      "Which Flexbox property allows items to flow onto multiple lines? How do you create space between all items?",
  },
  {
    id: 5,
    type: "grid",
    title: "Simple Grid",
    description:
      "Time for Grid! Arrange these four items into a 2x2 grid with a small gap.",
    containerClasses:
      "bg-slate-800/50 rounded-lg border-2 border-slate-700 w-full h-64 p-4",
    targetClasses: "grid grid-cols-2 gap-4 place-items-center",
    solution: ["grid", "grid-cols-2", "gap-4"],
    items: 4,
    hintPrompt:
      "To start, you need to define the container as a grid. Then, how do you specify the number of columns?",
  },
  {
    id: 6,
    type: "grid",
    title: "Advanced Grid Layout",
    description:
      "Create a grid with 3 columns and 2 rows, ensuring the items are centered within their cells.",
    containerClasses:
      "bg-slate-800/50 rounded-lg border-2 border-slate-700 w-full h-64 p-4",
    targetClasses: "grid grid-cols-3 grid-rows-2 gap-2 place-items-center",
    solution: ["grid", "grid-cols-3", "grid-rows-2"],
    items: 6,
    hintPrompt:
      "You know how to define columns. How would you explicitly define the number of rows as well?",
  },
];
