import React, { useState, useRef } from "react";
import { ReactSketchCanvas } from "react-sketch-canvas";

export default function DrawableForm() {
  const [step, setStep] = useState(0);
  const [drawings, setDrawings] = useState({
    name: "",
    email: "",
    phone: "",
    query: "",
  });
  const [fakeDetectedText, setFakeDetectedText] = useState("");

  const canvasRef = useRef(null);

  const steps = ["name", "email", "phone", "query"];
  const currentKey = steps[step];

  const canvasStyles = {
    border: "2px dashed var(--text-color)",
    borderRadius: "12px",
    width: "350px",
    height: "150px",
    background: "var(--bg-color)",
  };

  // Fake OCR: simulate detected text
  const handleStrokeEnd = () => {
    // For demo: generate random text or first few letters of field name
    const simulatedText = currentKey.slice(0, 3) + Math.floor(Math.random() * 100);
    setFakeDetectedText(simulatedText);
  };

  const handleNext = () => {
    setDrawings({
      ...drawings,
      [currentKey]: (drawings[currentKey] + " " + fakeDetectedText).trim(),
    });
    setFakeDetectedText("");
    canvasRef.current.clearCanvas();
    if (step < steps.length - 1) setStep(step + 1);
    else alert("Form completed! Check console for results.");
    console.log("Form Data:", { ...drawings, [currentKey]: fakeDetectedText });
  };

  const handleClear = () => {
    canvasRef.current.clearCanvas();
    setFakeDetectedText("");
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <h2 className="text-2xl font-bold capitalize">Draw your {currentKey}</h2>

      <ReactSketchCanvas
        ref={canvasRef}
        style={canvasStyles}
        strokeWidth={4}
        strokeColor="var(--text-color)"
        onStrokeEnd={handleStrokeEnd}
      />

      <div className="text-center">
        <h3 className="text-lg font-semibold mt-4">Detected:</h3>
        <p className="text-xl font-mono mt-1 min-h-[1.5rem] text-white">
          {fakeDetectedText || "Draw something..."}
        </p>
      </div>

      <div className="flex gap-3">
        <button
          onClick={handleClear}
          className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition"
        >
          Clear
        </button>
        <button
          onClick={handleNext}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
        >
          {step === steps.length - 1 ? "Finish" : "Next"}
        </button>
      </div>

      <div className="mt-6 text-sm text-gray-400 w-72 text-left">
        {Object.entries(drawings).map(([k, v]) => (
          <div key={k}>
            <strong>{k}:</strong> {v || "-"}
          </div>
        ))}
      </div>
    </div>
  );
}
