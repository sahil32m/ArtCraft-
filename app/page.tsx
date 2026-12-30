"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Box, ChevronDown, CircleHelp, Download, ImagePlus, Layers3, LayoutDashboard, Plus, Sparkles, WandSparkles } from "lucide-react";

const ModelViewer = dynamic(() => import("@/components/ModelViewer"), { ssr: false });

type ModelType = "car" | "chair" | "headphones" | "object";

export default function Home() {
  const [prompt, setPrompt] = useState("A detailed white Toyota Fortuner Legender SUV, black roof, sharp split LED headlights, bold front grille, alloy wheels and realistic proportions");
  const [modelType, setModelType] = useState<ModelType>("car");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("Describe an object to create a preview.");
  const [imageName, setImageName] = useState("");

  async function generate() {
    setBusy(true);
    setMessage("Preparing your 3D preview…");
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Generation failed");
      setModelType(data.modelType);
      setMessage(data.message);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  function downloadNote() {
    const note = [
      "ArtCraft preview export",
      "This is a procedural Legender-inspired preview, not a manufacturer-accurate production mesh.",
      "Prompt: " + prompt,
      "Preview type: Toyota Fortuner Legender-inspired SUV (" + modelType + ")",
      "Connect a text/image-to-3D provider to export GLB/GLTF geometry.",
    ].join("\n");
    const blob = new Blob([note], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "artcraft-preview-readme.txt";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#"><span className="brand-mark"><Box size={21} /></span><span>ARTCRAFT<small>3D CREATION STUDIO</small></span></a>
        <div className="workspace-label">WORKSPACE <ChevronDown size={14} /></div>
        <nav>
          <a className="nav-item active" href="#"><LayoutDashboard size={17} /> Studio</a>
          <a className="nav-item" href="#projects"><Layers3 size={17} /> My projects <span className="soon">Soon</span></a>
          <a className="nav-item" href="#marketplace"><Box size={17} /> Marketplace <span className="soon">Soon</span></a>
        </nav>
        <div className="sidebar-bottom"><div className="help-icon"><CircleHelp size={17} /></div><div><b>Need a hand?</b><small>Explore the getting started guide.</small></div></div>
      </aside>

      <section className="main-area">
        <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> <b>AI 3D Generator</b></div><div className="top-actions"><span className="plan-pill">STARTER WORKSPACE</span><div className="avatar">A</div></div></header>
        <div className="content">
          <div className="page-heading"><div><div className="eyebrow"><Sparkles size={14} /> YOUR CREATIVE WORKSPACE</div><h1>Turn ideas into <span>3D reality.</span></h1><p>Describe an object and build a 3D starting point in seconds.</p></div><button className="new-button" onClick={() => { setPrompt(""); setMessage("Ready for a new idea."); }}><Plus size={16} /> New project</button></div>

          <div className="studio-grid">
            <section className="panel prompt-panel">
              <div className="panel-title"><div className="title-icon"><WandSparkles size={17} /></div><div><h2>AI 3D Generator</h2><p>Describe what you want to create</p></div></div>
              <label className="field-label" htmlFor="prompt">YOUR PROMPT</label>
              <textarea id="prompt" value={prompt} onChange={(e) => setPrompt(e.target.value)} maxLength={500} placeholder="A detailed description of your 3D object…" />
              <div className="prompt-meta"><span>Be clear about shape, material and details.</span><span>{prompt.length}/500</span></div>
              <label className="field-label">REFERENCE IMAGE <span className="optional">OPTIONAL</span></label>
              <label className="upload-zone"><ImagePlus size={20} /><span>{imageName || "Upload a reference image"}</span><small>PNG, JPG or WEBP · local preview only</small><input type="file" accept="image/png,image/jpeg,image/webp" onChange={(e) => setImageName(e.target.files?.[0]?.name ?? "")} /></label>
              <button className="generate-button" disabled={busy || !prompt.trim()} onClick={generate}><Sparkles size={17} /> {busy ? "Preparing preview…" : "Generate 3D preview"}</button>
              <p className="status-message">{message}</p>
              <div className="tip"><b>Starter mode</b><span>This version creates a local interactive preview recipe. A real AI mesh provider and secure API key are needed for downloadable generated geometry.</span></div>
            </section>

            <section className="panel preview-panel">
              <div className="preview-header"><div><h2>3D Preview</h2><p>Interactive viewport · orbit to inspect</p></div><span className="live-dot">PREVIEW</span></div>
              <ModelViewer modelType={modelType} />
              <div className="preview-footer"><div className="model-label"><span className="model-dot" /><div><b>{modelType === "car" ? "Toyota Fortuner Legender" : modelType === "chair" ? "Furniture concept" : modelType === "headphones" ? "Product concept" : "3D object concept"}</b><small>Legender-inspired procedural 3D model</small></div></div><button className="export-button" onClick={downloadNote}><Download size={15} /> Export info</button></div>
            </section>
          </div>

          <section className="bottom-strip" id="projects"><div><span className="strip-icon"><Layers3 size={18} /></span><div><b>Your creation history</b><small>Project saving and asset library are coming in the next milestone.</small></div></div><span className="coming-soon">COMING SOON</span></section>
        </div>
      </section>
    </main>
  );
}