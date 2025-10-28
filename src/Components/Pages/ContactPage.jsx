import React, { useState } from "react";
import ContactForm from "../Forms/ContactForm";
import DrawableForm from "../Forms/DrawableForm";
import VoiceForm from "../Forms/VoiceForm";

export default function ContactPage() {
  const [mode, setMode] = useState("normal");

  return (
    <div className="p-8 flex flex-col items-center gap-6">
      <div className="flex gap-4">
        <button onClick={() => setMode("normal")}>Normal</button>
        <button onClick={() => setMode("draw")}>Draw</button>
        <button onClick={() => setMode("voice")}>Voice</button>
      </div>

      {mode === "normal" && <ContactForm />}
      {mode === "draw" && <DrawableForm />}
      {mode === "voice" && <VoiceForm />}
    </div>
  );
}
