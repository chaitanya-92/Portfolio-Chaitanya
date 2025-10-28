import React from "react";

export default function SkillPage() {
  const codeString = `<Stack>
  <JavaScript />
  <Frontend>
    <Angular />
    <NextJS />
    <ReactJS />
  </Frontend>
  <TypeScript />
</Stack>`;

  const wrappedCode = codeString.split("").map((char, i) => (
    <span key={i}>{char}</span>
  ));

  return (
    <div
      className="shadow-md rounded-xl w-[380px] lg:w-[420px] bg-inherit transition-colors duration-300 auto-theme"
      style={{ border: "1px solid var(--text-color)" }}
    >
      <div className="flex items-center gap-2 px-4 py-2 border-b border-gray-200 auto-theme">
        <div className="w-3 h-3 bg-red-400 rounded-full"></div>
        <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
        <div className="w-3 h-3 bg-green-400 rounded-full"></div>
      </div>

      <pre className="p-4 text-sm font-mono rounded-b-xl overflow-x-auto text-emerald-400 auto-theme">
        <code>{wrappedCode}</code>
      </pre>
    </div>
  );
}
