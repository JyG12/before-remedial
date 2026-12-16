import { useRef, useState } from "react";
import { Link } from "react-router";
import ResultCard from "../components/ResultCard.jsx";
import { exportCard } from "../utils/exportCard.js";
import { displayResultCode } from "../data/scoringConfig.js";
import "../styles/results.css";

export default function RevealPage({ personality, onRestart }) {
  const layout = useRef(null);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState("");
  const [showLink, setShowLink] = useState(false);
  const displayCode = displayResultCode(personality.code);
  const shareUrl = new URL(`/result/${displayCode}`, window.location.origin).href;
  const shareTitle = `Before Remedial · ${personality.name}`;
  const telegramUrl = `https://t.me/share/url?${new URLSearchParams({ url: shareUrl, text: shareTitle })}`;

  async function save() {
    setSaving(true);
    setStatus("");
    try {
      await exportCard(layout.current, displayCode);
      setStatus("PNG download started.");
    } catch {
      setStatus("Couldn’t save the PNG. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  async function share() {
    setStatus("");
    setShowLink(false);
    if (navigator.share) {
      try {
        await navigator.share({ title: shareTitle, url: shareUrl });
        return;
      } catch (error) {
        if (error.name === "AbortError") return;
      }
    }
    setShowLink(true);
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setStatus("Result link copied.");
    } catch {
      setStatus("Copy the result link below.");
    }
  }

  return (
    <main className="result-page result-page-phone">
      <div className="result-layout" ref={layout}>
        <ResultCard personality={personality} appUrl={new URL(import.meta.env.BASE_URL, window.location.origin)} />
        <div className="result-actions">
          <button type="button" disabled={saving} onClick={save}>Download Image</button>
          <button type="button" onClick={share}>Share Results</button>
          {onRestart ? (
            <button type="button" onClick={onRestart}>Play Again</button>
          ) : (
            <Link to="/" onClick={() => window.scrollTo(0, 0)}>Take the Quiz</Link>
          )}
        </div>
        {showLink && (
          <div className="result-share-options">
            <div className="result-actions">
              <a href={telegramUrl} target="_blank" rel="noopener noreferrer">Share on Telegram</a>
              <button type="button" onClick={copyLink}>Copy Link</button>
            </div>
            <input className="result-share-link" aria-label="Result link" readOnly value={shareUrl} onFocus={event => event.currentTarget.select()} />
          </div>
        )}
        <p className="result-status" role="status">{saving ? "Preparing your PNG…" : status}</p>
        <div className="result-actions">
          <Link to="/characters">All Characters</Link>
        </div>
      </div>
    </main>
  );
}
