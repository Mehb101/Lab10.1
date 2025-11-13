import React, { useState, useEffect } from "react";

const AdvancedCounter: React.FC = () => {
  const [count, setCount] = useState<number>(() => {
    const saved = localStorage.getItem("count");
    return saved ? JSON.parse(saved) : 0;
  });

  const [history, setHistory] = useState<number[]>([0]);
  const [step, setStep] = useState<number>(1);
  const [saved, setSaved] = useState<boolean>(false);

  useEffect(() => {
  if (history[history.length - 1] !== count) {
    setHistory((prev) => [...prev, count]);
  }
}, [count]);


  useEffect(() => {
    setSaved(false);
    const timer = setTimeout(() => {
      localStorage.setItem("count", JSON.stringify(count));
      setSaved(true);
    }, 400);
    return () => clearTimeout(timer);
  }, [count]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp") setCount((prev) => prev + step);
      else if (e.key === "ArrowDown") setCount((prev) => prev - step);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [step]);

  const increment = () => setCount((prev) => prev + step);
  const decrement = () => setCount((prev) => prev - step);
  const reset = () => {
    setCount(0);
    setHistory([0]);
    setSaved(false);
  };

  return (
    <div className="max-w-md mx-auto p-8 border border-gray-300 rounded-lg text-center shadow-sm bg-white">
      <h2 className="text-lg font-medium mb-2">Counter</h2>
      <h3 className="text-2xl font-semibold mb-6">
        Current Count: <span className="text-gray-800">{count}</span>
      </h3>

      <div className="space-x-3 mb-6">
        <button
          onClick={decrement}
          className="px-3 py-1 bg-gray-100 border border-gray-300 rounded hover:bg-gray-200"
        >
          Decrement
        </button>
        <button
          onClick={increment}
          className="px-3 py-1 bg-gray-100 border border-gray-300 rounded hover:bg-gray-200"
        >
          Increment
        </button>
        <button
          onClick={reset}
          className="px-4 py-1 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Reset
        </button>
      </div>

      <div className="mb-3">
        <label className="font-medium">
          Step Value:{" "}
          <input
            type="number"
            value={step}
            onChange={(e) => setStep(Number(e.target.value))}
            className="w-16 text-center border border-gray-300 rounded ml-1"
          />
        </label>
      </div>

      {saved && <p className="italic text-gray-500 mb-4">Changes saved.</p>}

      <div className="border-t border-gray-200 pt-3 mt-4">
        <h4 className="font-medium mb-1">Count History:</h4>
        <p className="text-gray-700">{history.join(", ")}</p>
      </div>
    </div>
  );
};

export default AdvancedCounter;