import { useState } from "react";

export default function FlexPlayground() {
  const [parentFlex, setParentFlex] = useState("");
  const [box1Flex, setBox1Flex] = useState("");
  const [box2Flex, setBox2Flex] = useState("");
  const [box3Flex, setBox3Flex] = useState("");

  const getFlexClass = (flex: string) => {
    if (!flex) return "";
    const trimmed = flex.trim();
    if (trimmed === "flex") return "flex";
    if (trimmed === "flex-none") return "flex-none";
    if (trimmed === "flex-1") return "flex-1";
    if (trimmed === "flex-auto") return "flex-auto";
    if (trimmed === "flex-initial") return "flex-initial";
    return "";
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">Flexbox Playground</h1>
        <p className="text-gray-600 mb-8">
          Fill in the blanks with flex attributes to see how they work
        </p>

        {/* Code Editor */}
        <div className="bg-gray-900 rounded-lg p-6 mb-8 shadow-lg">
          <div className="font-mono text-sm flex">
            {/* Line Numbers */}
            <div className="text-gray-600 select-none pr-4 border-r border-gray-700 mr-4 leading-8">
              <div className="h-8 flex items-center">1</div>
              <div className="h-8 flex items-center">2</div>
              <div className="h-8 flex items-center">3</div>
              <div className="h-8 flex items-center">4</div>
              <div className="h-8 flex items-center">5</div>
            </div>

            {/* Code Content */}
            <div className="flex-1 leading-8">
              <div className="flex items-center gap-2 h-8">
                <span className="text-gray-500">&lt;div class="</span>
                <input
                  type="text"
                  value={parentFlex}
                  onChange={(e) => setParentFlex(e.target.value)}
                  placeholder="flex"
                  className="bg-yellow-200 text-gray-900 px-2 py-1 rounded border-2 border-yellow-400 focus:outline-none focus:border-yellow-500 w-24 h-7"
                />
                <span className="text-gray-500">"&gt;</span>
              </div>
              <div className="ml-4 flex items-center gap-2 h-8">
                <span className="text-gray-500">&lt;div class="w-14</span>
                <input
                  type="text"
                  value={box1Flex}
                  onChange={(e) => setBox1Flex(e.target.value)}
                  placeholder="flex-?"
                  className="bg-yellow-200 text-gray-900 px-2 py-1 rounded border-2 border-yellow-400 focus:outline-none focus:border-yellow-500 w-32 h-7"
                />
                <span className="text-gray-500">..."&gt;01&lt;/div&gt;</span>
              </div>
              <div className="ml-4 flex items-center gap-2 h-8">
                <span className="text-gray-500">&lt;div class="w-64</span>
                <input
                  type="text"
                  value={box2Flex}
                  onChange={(e) => setBox2Flex(e.target.value)}
                  placeholder="flex-?"
                  className="bg-yellow-200 text-gray-900 px-2 py-1 rounded border-2 border-yellow-400 focus:outline-none focus:border-yellow-500 w-32 h-7"
                />
                <span className="text-gray-500">..."&gt;02&lt;/div&gt;</span>
              </div>
              <div className="ml-4 flex items-center gap-2 h-8">
                <span className="text-gray-500">&lt;div class="w-32</span>
                <input
                  type="text"
                  value={box3Flex}
                  onChange={(e) => setBox3Flex(e.target.value)}
                  placeholder="flex-?"
                  className="bg-yellow-200 text-gray-900 px-2 py-1 rounded border-2 border-yellow-400 focus:outline-none focus:border-yellow-500 w-32 h-7"
                />
                <span className="text-gray-500">..."&gt;03&lt;/div&gt;</span>
              </div>
              <div className="text-gray-500 h-8 flex items-center">
                &lt;/div&gt;
              </div>
            </div>
          </div>
        </div>

        {/* Visual Preview */}
        <div className="bg-white rounded-lg p-6 mb-8 shadow-sm">
          <h2 className="text-xl font-semibold mb-4">Preview</h2>
          <div
            className={`${getFlexClass(
              parentFlex
            )} gap-4 bg-gray-100 p-4 rounded border-2 border-gray-300`}
          >
            <div
              className={`w-14 ${getFlexClass(
                box1Flex
              )} bg-blue-500 text-white p-4 rounded flex items-center justify-center font-mono font-bold`}
            >
              01
            </div>
            <div
              className={`w-64 ${getFlexClass(
                box2Flex
              )} bg-green-500 text-white p-4 rounded flex items-center justify-center font-mono font-bold`}
            >
              02
            </div>
            <div
              className={`w-32 ${getFlexClass(
                box3Flex
              )} bg-purple-500 text-white p-4 rounded flex items-center justify-center font-mono font-bold`}
            >
              03
            </div>
          </div>
        </div>

        {/* Reference Guide */}
        <div className="bg-blue-50 rounded-lg p-6">
          <h2 className="text-xl font-semibold mb-4">Flex Options</h2>
          <div className="grid grid-cols-1 gap-3">
            <div className="bg-white p-3 rounded">
              <code className="font-semibold text-blue-600">flex-none</code>
              <p className="text-sm text-gray-600 mt-1">
                Item will not grow or shrink (maintains its width)
              </p>
            </div>
            <div className="bg-white p-3 rounded">
              <code className="font-semibold text-green-600">flex-1</code>
              <p className="text-sm text-gray-600 mt-1">
                Item will grow and shrink equally with other flex-1 items
              </p>
            </div>
            <div className="bg-white p-3 rounded">
              <code className="font-semibold text-purple-600">flex-auto</code>
              <p className="text-sm text-gray-600 mt-1">
                Item will grow/shrink based on its content size
              </p>
            </div>
            <div className="bg-white p-3 rounded">
              <code className="font-semibold text-orange-600">
                flex-initial
              </code>
              <p className="text-sm text-gray-600 mt-1">
                Item can shrink but will not grow (default behavior)
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
