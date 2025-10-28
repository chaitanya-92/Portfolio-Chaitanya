// src/App.jsx
import "./App.css";
import "./index.css";
import Layout from "./Components/Pages/Layout";
import About from "./Components/Pages/AboutPage";
import SkillsPage from "./Components/Pages/SkillsPage";

function App() {
  return (
    <Layout
      pages={[
        // Page 1
        <>
          <About />
          <SkillsPage />
          <SkillsPage />
          <About />
        </>,
        // Page 2
        <>
          <SkillsPage />
          <About />
          <About />
          <SkillsPage />
        </>,
        // Page 3
        <>
          <About />
          <About />
          <SkillsPage />
          <SkillsPage />
        </>,
        // Page 4
        <>
          <SkillsPage />
          <SkillsPage />
          <About />
          <About />
        </>,
      ]}
    />
  );
}

export default App;
