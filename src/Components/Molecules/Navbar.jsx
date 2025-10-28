// src/Components/Molecules/Navbar.jsx
import { Linkedin, Twitter, Github } from "lucide-react";
import ThemeToggleButton from "../Atoms/ThemeToggleButton";
import { useSelector } from "react-redux";
import EyeToggleButton from "../Atoms/EyeToggleButton";

export default function Navbar() {
  const theme = useSelector((state) => state.theme.theme);
  const navText = theme === "yellow" ? "text-black" : "text-white";

  return (
    <nav className={`w-full ${navText}`}>
      <div className="container mx-auto flex justify-between items-center py-4 px-32">
        {/* Left Icons */}
        <div className="flex items-center space-x-10">
          <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">
            <Linkedin size={24} />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
            <Twitter size={24} />
          </a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">
            <Github size={24} />
          </a>
        </div>

        {/* Right Controls */}
        <div className="flex items-center space-x-10">
          <ThemeToggleButton />
          <EyeToggleButton />
        </div>
      </div>
    </nav>
  );
}
