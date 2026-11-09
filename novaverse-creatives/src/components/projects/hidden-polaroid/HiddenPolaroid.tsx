import OverviewP from "./Overview";
import Context from "./Context";
import Problem from "./Problem";
import Research from "./Research";
import ResearchSynthesis from "./ResearchSynthesis";
import Analysis from "./Analysis";
import Ideation from "./Ideation";
import Solution from "./Solution";
import ExperienceArchitecture from "./ExperienceArchitecture";
import ExperienceSystem from "./ExperienceSystem";
import ServiceSystem from "./ServiceSystem";
import Interface from "./Interface";
import Design from "./Design";
import Memory from "./Memory";
import MemoryFlipBook from "./MemoryFlipBook";
import Validation from "./Validation";
import Iteration from "./Iteration";
import ReflectionP from "./Reflection";

import "./HiddenPolaroid.css";

export default function HiddenPolaroid() {
  return (
    <main className="hidden-polaroid">

      {/* =====================================================
          01 — OVERVIEW
          ===================================================== */}

      <OverviewP />


      {/* =====================================================
          02 — CONTEXT
          ===================================================== */}

      <Context />


      {/* =====================================================
          03 — THE PROBLEM
          ===================================================== */}

      <Problem />


      {/* =====================================================
          04 — RESEARCH
          ===================================================== */}

      <Research />


      {/* =====================================================
          05 — RESEARCH SYNTHESIS
          ===================================================== */}

      <ResearchSynthesis />


      {/* =====================================================
          06 — ANALYSIS
          ===================================================== */}

      <Analysis />


      {/* =====================================================
          07 — IDEATION
          ===================================================== */}

      <Ideation />


      {/* =====================================================
          08 — THE SOLUTION
          ===================================================== */}

      <Solution />


      {/* =====================================================
          09 — EXPERIENCE ARCHITECTURE
          ===================================================== */}

      <ExperienceArchitecture />


      {/* =====================================================
          10 — EXPERIENCE SYSTEM
          ===================================================== */}

      <ExperienceSystem />


      {/* =====================================================
          11 — SERVICE SYSTEM
          ===================================================== */}

      <ServiceSystem />


      {/* =====================================================
          12 — INTERFACE
          ===================================================== */}

      <Interface />


      {/* =====================================================
          13 — DESIGN
          ===================================================== */}

      <Design />


      {/* =====================================================
          14 — MEMORY
          ===================================================== */}

      <Memory />


      {/* =====================================================
          15 — MEMORY FLIP BOOK
          ===================================================== */}

      <MemoryFlipBook />


      {/* =====================================================
          16 — VALIDATION
          ===================================================== */}

      <Validation />


      {/* =====================================================
          17 — ITERATION
          ===================================================== */}

      <Iteration />


      {/* =====================================================
          18 — REFLECTION
          ===================================================== */}

      <ReflectionP />

    </main>
  );
}