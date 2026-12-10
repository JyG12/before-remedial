import { useRef, useState } from "react";
import ResultCard from "../components/ResultCard.jsx";
import PersonalityReceipt from "../components/PersonalityReceipt.jsx";
import { exportCard } from "../utils/exportCard.js";
import "../styles/results.css";

export default function RevealPage({ personality, onRestart, onBack }) {
  const layout = useRef(null);
  const [saving, setSaving] = useState("");
  const [status, setStatus] = useState("");
  const [showLink, setShowLink] = useState(false);
  const shareUrl = new URL(`/result/${personality.code}`, window.location.origin).href;

  async function save(part) {
    setSaving(part);
    setStatus("");
    try {
      await exportCard(layout.current, part, personality.code);
      setStatus(part === "both" ? "Requested two PNG downloads." : "PNG download started.");
    } catch {
      setStatus("Couldn’t save the PNG. Please try again.");
    } finally {
      setSaving("");
    }
  }

  async function share() {
    setStatus("");
    setShowLink(false);
    if (navigator.share) {
      try {
        await navigator.share({ title: `Before Remedial · ${personality.name}`, url: shareUrl });
        return;
      } catch (error) {
        if (error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setStatus("Result link copied.");
    } catch {
      setShowLink(true);
      setStatus("Copy the result link below.");
    }
  }

  return (
    <main className="result-page">
      <div className="result-layout" ref={layout}>
        <ResultCard personality={personality} />
        <PersonalityReceipt personality={personality} />
      </div>
      <div className="result-actions">
        <button type="button" disabled={Boolean(saving)} onClick={() => save("card")}>Save Card</button>
        <button type="button" disabled={Boolean(saving)} onClick={() => save("receipt")}>Save Receipt</button>
        <button type="button" disabled={Boolean(saving)} onClick={() => save("both")}>Save Both</button>
        <button type="button" onClick={share}>Share Result</button>
        <button type="button" onClick={onRestart}>Play Again</button>
        {onBack && <button type="button" onClick={onBack}>Back</button>}
      </div>
      <p className="result-status" role="status">{saving ? "Preparing your PNG…" : status}</p>
      {showLink && <input className="result-share-link" aria-label="Result link" readOnly value={shareUrl} onFocus={event => event.currentTarget.select()} />}
    </main>
  );
}
