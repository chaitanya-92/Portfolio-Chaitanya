import { useSelector } from "react-redux";
import Navbar from "../Molecules/Navbar";
import Eyes from "../Atoms/Eyes";

export default function Home() {
  const theme = useSelector((state) => state.theme.theme);

  return (
   <div className={`${theme === "yellow" ? "theme-yellow" : "bg-grid"} bg-grid min-h-screen`}>
    <Navbar />
    <Eyes />
  </div>

  );
}
