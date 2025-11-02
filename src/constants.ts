import { Question } from "./types/types";

export const QUESTIONS: Question[] = [
  {
    id: 1,
    type: "flex",
    category: "justify-content",
    title: "Center the Items",
    description:
      "Use Flexbox to center the items horizontally within the container",
    containerTargetClass: "flex justify-center",
    containerSolutionClass: ["flex", "justify-center"],
    items: [
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#7ed957",
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#ff5757",
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#5170ff",
      },
    ],
    hints: [
      {
        id: 1,
        tailwindAttribute: "flex",
        description: "Enables flexbox layout",
      },
      {
        id: 2,
        tailwindAttribute: "justify-center",
        description: "Centers flex items along the main axis",
      },
    ],
  },
  {
    id: 2,
    type: "flex",
    category: "justify-content",
    title: "Move Items to the End",
    description:
      "Use Flexbox to position all items at the end of the container",
    containerTargetClass: "flex justify-end",
    containerSolutionClass: ["flex", "justify-end"],
    items: [
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#7ed957",
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#ff5757",
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#5170ff",
      },
    ],
    hints: [
      {
        id: 1,
        tailwindAttribute: "flex",
        description: "Enables flexbox layout",
      },
      {
        id: 2,
        tailwindAttribute: "justify-end",
        description: "Aligns flex items to the end of the main axis",
      },
    ],
  },
  {
    id: 3,
    type: "flex",
    category: "justify-content",
    title: "Space Items Apart",
    description:
      "Use Flexbox to distribute items with equal space between them",
    containerTargetClass: "flex justify-between",
    containerSolutionClass: ["flex", "justify-between"],
    items: [
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#7ed957",
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#ff5757",
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#5170ff",
      },
    ],
    hints: [
      {
        id: 1,
        tailwindAttribute: "flex",
        description: "Enables flexbox layout",
      },
      {
        id: 2,
        tailwindAttribute: "justify-between",
        description: "Distributes items with equal space between them",
      },
    ],
  },
  {
    id: 4,
    type: "flex",
    category: "justify-content",
    title: "Create Equal Space Around Items",
    description:
      "Use Flexbox to distribute items with equal space around each side of each item",
    containerTargetClass: "flex justify-around",
    containerSolutionClass: ["flex", "justify-around"],
    items: [
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#7ed957",
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#ff5757",
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#5170ff",
      },
    ],
    hints: [
      {
        id: 1,
        tailwindAttribute: "flex",
        description: "Enables flexbox layout",
      },
      {
        id: 2,
        tailwindAttribute: "justify-around",
        description:
          "Distributes items with equal space around each side of each item",
      },
    ],
  },
  {
    id: 5,
    type: "flex",
    category: "justify-content",
    title: "Distribute Items Evenly",
    description:
      "Use Flexbox to distribute items with equal space between and around them",
    containerTargetClass: "flex justify-evenly",
    containerSolutionClass: ["flex", "justify-evenly"],
    items: [
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#7ed957",
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#ff5757",
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#5170ff",
      },
    ],
    hints: [
      {
        id: 1,
        tailwindAttribute: "flex",
        description: "Enables flexbox layout",
      },
      {
        id: 2,
        tailwindAttribute: "justify-evenly",
        description:
          "Distributes items with equal space between and around them",
      },
    ],
  },
  {
    id: 6,
    type: "flex",
    category: "flex-direction",
    title: "Reverse and Center Items",
    description:
      "Use Flexbox to reverse the order of items and center them horizontally.",
    containerTargetClass: "flex flex-row-reverse justify-center",
    containerSolutionClass: ["flex", "flex-row-reverse", "justify-center"],
    items: [
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#7ed957",
        itemtargetClass: "",
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemtargetClass: "",
        itemTargetBorderColor: "#ff5757",
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemtargetClass: "",
        itemTargetBorderColor: "#5170ff",
      },
    ],
    hints: [
      {
        id: 1,
        tailwindAttribute: "flex",
        description: "Enables flexbox layout",
      },
      {
        id: 2,
        tailwindAttribute: "flex-row-reverse",
        description: "Reverses the order of flex items in a row",
      },
      {
        id: 3,
        tailwindAttribute: "justify-center",
        description: "Centers flex items along the main axis",
      },
    ],
  },
  {
    id: 7,
    type: "flex",
    title: "Center Items Vertically",
    category: "flex-direction",
    description:
      "Use Flexbox to arrange items in a column and center them vertically.",
    containerTargetClass: "flex flex-col justify-center",
    containerSolutionClass: ["flex", "flex-col", "justify-center"],
    items: [
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#7ed957",
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#ff5757",
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#5170ff",
      },
    ],
    hints: [
      {
        id: 1,
        tailwindAttribute: "flex",
        description: "Enables flexbox layout",
      },
      {
        id: 2,
        tailwindAttribute: "flex-col",
        description: "Arranges flex items in a vertical column",
      },
      {
        id: 3,
        tailwindAttribute: "justify-center",
        description:
          "Centers flex items along the main axis (vertical in columns)",
      },
    ],
  },
  {
    id: 8,
    type: "flex",
    category: "flex-direction",
    title: "Reverse Column and Center",
    description:
      "Use Flexbox to arrange items in a reversed column and center them vertically",
    containerTargetClass: "flex flex-col-reverse justify-center",
    containerSolutionClass: ["flex", "flex-col-reverse", "justify-center"],
    items: [
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#7ed957",
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#ff5757",
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#5170ff",
      },
    ],
    hints: [
      {
        id: 1,
        tailwindAttribute: "flex",
        description: "Enables flexbox layout",
      },
      {
        id: 2,
        tailwindAttribute: "flex-col-reverse",
        description: "Reverses the order of flex items in a column",
      },
      {
        id: 3,
        tailwindAttribute: "justify-center",
        description:
          "Centers flex items along the main axis (vertical in columns)",
      },
    ],
  },
  {
    id: 9,
    type: "flex",
    category: "flex",
    title: "Make Items Grow in Available space",
    description: "Use Flexbox to make specific items fill the available space",
    containerTargetClass: "flex",
    containerSolutionClass: ["flex"],
    items: [
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemtargetClass: "",
        itemTargetBorderColor: "#7ed957",
      },
      {
        width: "w-64",
        height: "h-14",
        itemSolutionClass: ["flex-1"],
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemtargetClass: "flex-1",
        itemTargetBorderColor: "#ff5757",
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionClass: ["flex-1"],
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemtargetClass: "flex-1",
        itemTargetBorderColor: "#5170ff",
      },
    ],
    hints: [
      {
        id: 1,
        tailwindAttribute: "flex",
        description: "Enables flexbox layout",
      },
      {
        id: 2,
        tailwindAttribute: "flex-1",
        description:
          "Allows a flex item to grow and shrink as needed, ignoring its initial size",
      },
    ],
  },
  {
    id: 10,
    type: "flex",
    category: "flex",
    title: "Make Items Grow in Available space",
    description: "Use Flexbox to make items grow based on their initial size",
    containerTargetClass: "flex",
    containerSolutionClass: ["flex"],
    items: [
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemSolutionClass: ["flex-auto"],
        itemtargetClass: "flex-auto",
        itemTargetBorderColor: "#7ed957",
      },
      {
        width: "w-64",
        height: "h-14",
        itemSolutionClass: ["flex-auto"],
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemtargetClass: "flex-auto",
        itemTargetBorderColor: "#ff5757",
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionClass: ["flex-auto"],
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemtargetClass: "flex-auto",
        itemTargetBorderColor: "#5170ff",
      },
    ],
    hints: [
      {
        id: 1,
        tailwindAttribute: "flex",
        description: "Enables flexbox layout",
      },
      {
        id: 2,
        tailwindAttribute: "flex-auto",
        description:
          "Allows items to grow and shrink while considering their initial size",
      },
    ],
  },
  {
    id: 11,
    type: "flex",
    category: "flex",
    title: "Reverse and Fill Space",
    description:
      "Use Flexbox to reverse the item order and make them fill the available space.",
    containerTargetClass: "flex flex-row-reverse",
    containerSolutionClass: ["flex", "flex-row-reverse"],
    items: [
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemSolutionClass: ["flex-1"],
        itemtargetClass: "flex-1",
        itemTargetBorderColor: "#7ed957",
      },
      {
        width: "w-64",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#ff5757",
        itemSolutionClass: ["flex-1"],
        itemtargetClass: "flex-1",
      },
      {
        width: "w-32",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemSolutionClass: ["flex-1"],
        itemtargetClass: "flex-1",
        itemTargetBorderColor: "#5170ff",
      },
    ],
    hints: [
      {
        id: 1,
        tailwindAttribute: "flex",
        description: "Enables flexbox layout",
      },
      {
        id: 2,
        tailwindAttribute: "flex-row-reverse",
        description: "Reverses the order of flex items in a row",
      },
      {
        id: 3,
        tailwindAttribute: "flex-1",
        description:
          "Allows a flex item to grow and shrink as needed, ignoring its initial size",
      },
    ],
  },
  {
    id: 11,
    type: "flex",
    category: "align-items",
    title: "Center Items on Cross Axis",
    description:
      "Use Flexbox to center the items vertically within the container.",
    containerTargetClass: "flex items-center",
    containerSolutionClass: ["flex", "items-center"],
    items: [
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#7ed957",
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#ff5757",
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#5170ff",
      },
    ],
    hints: [
      {
        id: 1,
        tailwindAttribute: "flex",
        description: "Enables flexbox layout",
      },
      {
        id: 2,
        tailwindAttribute: "items-center",
        description: "Centers flex items along the cross axis",
      },
    ],
  },
  {
    id: 12,
    type: "flex",
    category: "align-items",
    title: "Align Items to Bottom",
    description:
      "Use Flexbox to align the items to the bottom of the container.",
    containerTargetClass: "flex items-end",
    containerSolutionClass: ["flex", "items-end"],
    items: [
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#7ed957",
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#ff5757",
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#5170ff",
      },
    ],
    hints: [
      {
        id: 1,
        tailwindAttribute: "flex",
        description: "Enables flexbox layout",
      },
      {
        id: 2,
        tailwindAttribute: "items-end",
        description: "Aligns flex items to the end of the cross axis",
      },
    ],
  },
  {
    id: 13,
    type: "flex",
    category: "align-items",
    title: "Center Items in Both Directions",
    description:
      "Use Flexbox to center the items both horizontally and vertically within the container.",
    containerTargetClass: "flex items-center justify-center",
    containerSolutionClass: ["flex", "items-center", "justify-center"],
    items: [
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#7ed957",
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#ff5757",
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#5170ff",
      },
    ],
    hints: [
      {
        id: 1,
        tailwindAttribute: "flex",
        description: "Enables flexbox layout",
      },
      {
        id: 2,
        tailwindAttribute: "items-center",
        description: "Centers flex items along the vertical axis",
      },
      {
        id: 3,
        tailwindAttribute: "justify-center",
        description: "Centers flex items along the horizontal axis",
      },
    ],
  },
  {
    id: 14,
    type: "flex",
    category: "align-items",
    title: "Align to Bottom Right Corner",
    description:
      "Use Flexbox to arrange items in a column and align them to the bottom right corner.",
    containerTargetClass: "flex items-end justify-end flex-col",
    containerSolutionClass: ["flex", "items-end", "justify-end", "flex-col"],
    items: [
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#7ed957",
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#ff5757",
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#5170ff",
      },
    ],
    hints: [
      {
        id: 1,
        tailwindAttribute: "flex",
        description: "Enables flexbox layout",
      },
      {
        id: 2,
        tailwindAttribute: "flex-col",
        description: "Arranges flex items in a vertical column",
      },
      {
        id: 3,
        tailwindAttribute: "justify-end",
        description: "Aligns flex items to the end of the horizontal axis",
      },
      {
        id: 4,
        tailwindAttribute: "items-end",
        description: "Aligns flex items to the end of the vertical axis",
      },
    ],
  },
  {
    id: 13,
    type: "flex",
    category: "align-items",
    title: "Reverse, Center and Align to Bottom",
    description:
      "Use Flexbox to reverse the item order, center them horizontally, and align them to the bottom.",
    containerTargetClass: "flex items-end justify-center flex-row-reverse",
    containerSolutionClass: [
      "flex",
      "items-end",
      "justify-center",
      "flex-row-reverse",
    ],
    items: [
      {
        width: "w-64",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#7ed957",
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#ff5757",
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#5170ff",
      },
    ],
    hints: [
      {
        id: 1,
        tailwindAttribute: "flex",
        description: "Enables flexbox layout",
      },
      {
        id: 2,
        tailwindAttribute: "flex-row-reverse",
        description: "Reverses the order of flex items in a row",
      },
      {
        id: 3,
        tailwindAttribute: "justify-center",
        description: "Centers flex items along the horizontal axis",
      },
      {
        id: 4,
        tailwindAttribute: "items-end",
        description: "Aligns flex items to the end of the vertical axis",
      },
    ],
  },
  {
    id: 14,
    type: "flex",
    category: "align-self",
    title: "Center a Single Item",
    description:
      "Use Flexbox to center one specific item vertically within the container.",
    containerTargetClass: "flex ",
    containerSolutionClass: ["flex"],
    items: [
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#7ed957",
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#ff5757",
        itemtargetClass: "self-center",
        itemSolutionClass: ["self-center"],
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#5170ff",
      },
    ],
    hints: [
      {
        id: 1,
        tailwindAttribute: "flex",
        description: "Enables flexbox layout",
      },
      {
        id: 2,
        tailwindAttribute: "self-center",
        description: "Centers a single flex item along the cross axis",
      },
    ],
  },
  {
    id: 15,
    type: "flex",
    category: "align-self",
    title: "Align a Single Item to Bottom",
    description:
      "Use Flexbox to align one specific item to the bottom of the container vertically.",
    containerTargetClass: "flex ",
    containerSolutionClass: ["flex"],
    items: [
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#7ed957",
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#ff5757",
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#5170ff",
        itemtargetClass: "self-end",
        itemSolutionClass: ["self-end"],
      },
    ],
    hints: [
      {
        id: 1,
        tailwindAttribute: "flex",
        description: "Enables flexbox layout",
      },
      {
        id: 2,
        tailwindAttribute: "self-end",
        description:
          "Aligns a single flex item to the end of the vertical axis",
      },
    ],
  },
  {
    id: 16,
    type: "flex",
    category: "align-self",
    title: "Space Items and Align One to Bottom",
    description:
      "Use Flexbox to distribute items with space between them and align one item to the bottom.",
    containerTargetClass: "flex justify-between",
    containerSolutionClass: ["flex", "justify-between"],
    items: [
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#7ed957",
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#ff5757",
        itemtargetClass: "self-end",
        itemSolutionClass: ["self-end"],
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#5170ff",
      },
    ],
    hints: [
      {
        id: 1,
        tailwindAttribute: "flex",
        description: "Enables flexbox layout",
      },
      {
        id: 2,
        tailwindAttribute: "justify-between",
        description: "Distributes items with equal space between them",
      },
      {
        id: 3,
        tailwindAttribute: "self-end",
        description:
          "Aligns a single flex item to the end of the vertical axis",
      },
    ],
  },
  {
    id: 16,
    type: "flex",
    category: "align-self",
    title: "Center Column with One Item at Right",
    description:
      "Use Flexbox to arrange items in a centered column with one item aligned to the right.",
    containerTargetClass: "flex justify-center flex-col",
    containerSolutionClass: ["flex", "justify-center", "flex-col"],
    items: [
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#7ed957",
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#ff5757",
        itemtargetClass: "self-end",
        itemSolutionClass: ["self-end"],
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#5170ff",
      },
    ],
    hints: [
      {
        id: 1,
        tailwindAttribute: "flex",
        description: "Enables flexbox layout",
      },
      {
        id: 2,
        tailwindAttribute: "flex-col",
        description: "Arranges flex items in a vertical column",
      },
      {
        id: 3,
        tailwindAttribute: "justify-center",
        description: "Centers flex items along the main axis",
      },
      {
        id: 4,
        tailwindAttribute: "self-end",
        description: "Aligns a single flex item to the end of the cross axis",
      },
    ],
  },
  {
    id: 17,
    type: "flex",
    category: "align-self",
    title: "Reverse Column with Mixed Alignment",
    description:
      "Use Flexbox to reverse items in a column, align them to the right, with one item on the left.",
    containerTargetClass: "flex flex-col-reverse items-end",
    containerSolutionClass: ["flex", "flex-col-reverse", "items-end"],
    items: [
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#7ed957",
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#ff5757",
        itemtargetClass: "self-start",
        itemSolutionClass: ["self-start"],
      },
      {
        width: "w-14",
        height: "h-14",
        itemSolutionWidth: "14",
        itemSolutionHeight: "14",
        itemTargetBorderColor: "#5170ff",
      },
    ],
    hints: [
      {
        id: 1,
        tailwindAttribute: "flex",
        description: "Enables flexbox layout",
      },
      {
        id: 2,
        tailwindAttribute: "flex-col-reverse",
        description: "Reverses the order of flex items in a column",
      },
      {
        id: 3,
        tailwindAttribute: "items-end",
        description: "Aligns flex items to the end of the cross axis",
      },
      {
        id: 4,
        tailwindAttribute: "self-start",
        description: "Aligns a single flex item to the start of the cross axis",
      },
    ],
  },
];
