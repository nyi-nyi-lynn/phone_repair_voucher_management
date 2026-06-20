import { useState } from "react";

const PATTERN_GRID = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

function PatternPad({ onPatternChange, onClear }) {
  const [patternNodes, setPatternNodes] = useState([]);
  const [isDrawing, setIsDrawing] = useState(false);

  const addPatternNode = (id) => {
    setPatternNodes((current) => {
      if (current.includes(id)) return current;

      const next = [...current, id];
      onPatternChange?.(`Pattern: ${next.join("->")}`);
      return next;
    });
  };

  const handlePatternStart = (id) => {
    setIsDrawing(true);
    setPatternNodes([id]);
    onPatternChange?.(`Pattern: ${id}`);
  };

  const handlePatternEnter = (id) => {
    if (isDrawing) addPatternNode(id);
  };

  const handlePatternEnd = () => {
    setIsDrawing(false);
  };

  const handleClearPattern = () => {
    setPatternNodes([]);
    onClear?.();
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-medium text-slate-700">Pattern Lock Pad</p>
        <button
          type="button"
          onClick={handleClearPattern}
          className="text-sm font-medium text-blue-600 hover:text-blue-800"
        >
          Clear
        </button>
      </div>
      <div
        className="grid grid-cols-3 gap-3 touch-none"
        onPointerUp={handlePatternEnd}
      >
        {PATTERN_GRID.flat().map((id) => {
          const selected = patternNodes.includes(id);

          return (
            <button
              key={id}
              type="button"
              onPointerDown={() => handlePatternStart(id)}
              onPointerEnter={() => handlePatternEnter(id)}
              onPointerUp={handlePatternEnd}
              className={`aspect-square rounded-full border-2 text-lg font-bold transition duration-150 ${
                selected
                  ? "border-blue-600 bg-blue-100 text-blue-700"
                  : "border-slate-300 bg-white text-slate-700"
              }`}
            >
              {id}
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-sm text-slate-600">
        သင့် pattern ကို ဖုန်း Password field ထဲသို့ မှတ်ပေးပြီးပါပြီ။
      </p>
    </div>
  );
}

export default PatternPad;
