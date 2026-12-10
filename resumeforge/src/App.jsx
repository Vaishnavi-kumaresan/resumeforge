import { useRef } from "react";
import { Routes, Route, NavLink, Navigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { resetResume, loadSample } from "./store/resumeSlice";
import Editor from "./components/Editor";
import Preview from "./components/Preview";
import CustomizationPanel from "./components/CustomizationPanel";
import ExportButton from "./components/ExportButton";

function Workspace({ sheetRef }) {
  return (
    <div className="split">
      <aside className="left"><Editor /></aside>
      <section className="right">
        <CustomizationPanel />
        <Preview ref={sheetRef} />
      </section>
    </div>
  );
}

function PreviewOnly({ sheetRef }) {
  return (
    <div className="solo">
      <CustomizationPanel />
      <Preview ref={sheetRef} />
    </div>
  );
}

export default function App() {
  const sheetRef = useRef(null);
  const d = useDispatch();
  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">ResumeForge</div>
        <nav>
          <NavLink to="/editor">Editor</NavLink>
          <NavLink to="/preview">Full preview</NavLink>
        </nav>
        <div className="actions">
          <button type="button" onClick={() => d(loadSample())}>Load sample</button>
          <button type="button" onClick={() => window.confirm("Clear all fields?") && d(resetResume())}>Clear</button>
          <ExportButton targetRef={sheetRef} />
        </div>
      </header>
      <Routes>
        <Route path="/" element={<Navigate to="/editor" replace />} />
        <Route path="/editor" element={<Workspace sheetRef={sheetRef} />} />
        <Route path="/preview" element={<PreviewOnly sheetRef={sheetRef} />} />
        <Route path="*" element={<Navigate to="/editor" replace />} />
      </Routes>
    </div>
  );
}
