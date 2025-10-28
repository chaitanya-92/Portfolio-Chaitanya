// src/Components/VoiceForm.jsx
import React, { useState } from "react";
import SpeechRecognition, { useSpeechRecognition } from "react-speech-recognition";

export default function VoiceForm() {
  const [form, setForm] = useState({});
  const { transcript, listening, resetTranscript } = useSpeechRecognition();

  const handleProcess = () => {
    const nameMatch = transcript.match(/name is ([a-zA-Z ]+)/i);
    const emailMatch = transcript.match(/email is ([\w.-]+@[\w.-]+\.\w+)/i);
    const queryMatch = transcript.match(/query is (.+)/i);

    setForm({
      name: nameMatch?.[1] || "",
      email: emailMatch?.[1] || "",
      query: queryMatch?.[1] || "",
    });
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-lg font-semibold">
        🎤 Speak: “Hi my name is [name], my email is [email], and my query is [query].”
      </p>

      <div className="flex gap-4">
        <button
          onClick={SpeechRecognition.startListening}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Start
        </button>
        <button
          onClick={SpeechRecognition.stopListening}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          Stop
        </button>
        <button
          onClick={() => {
            handleProcess();
            resetTranscript();
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Process
        </button>
      </div>

      <textarea
        value={transcript}
        readOnly
        className="w-96 h-24 border border-gray-300 p-3 rounded"
      />

      {Object.keys(form).length > 0 && (
        <div className="mt-4 bg-gray-900 text-white p-4 rounded">
          <h3>Extracted Data:</h3>
          <p>Name: {form.name}</p>
          <p>Email: {form.email}</p>
          <p>Query: {form.query}</p>
        </div>
      )}
    </div>
  );
}
