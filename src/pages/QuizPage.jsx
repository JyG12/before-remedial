import { useState } from "react";

export default function QuizPage({ question, previousAnswer, onChoose, onBack, onRestart }) {
  const [missingImage, setMissingImage] = useState(false);
  const story = [
    question.storyVariants?.[previousAnswer],
    question.sceneOverrides?.[previousAnswer] ?? question.story,
  ].filter(Boolean).join("\n\n");

  return (
    <main className="story-panel">
      {onBack && <button type="button" className="story-back" onClick={onBack}>Back</button>}
      <h1>{question.title}</h1>
      <p className="story-narration">{story}</p>
      {question.image && (missingImage ? (
        <div className="story-placeholder" aria-hidden="true" />
      ) : (
        <img className="story-image" src={question.image} alt="" onError={() => setMissingImage(true)} />
      ))}
      {question.question && <h2>{question.question}</h2>}
      {question.type === "placeholder" && (
        <>
          <p><strong>End of the current draft.</strong> The rest of this route is still being written.</p>
          <button type="button" onClick={onRestart}>Restart adventure</button>
        </>
      )}
      <div className="story-options">
        {question.options.map(option => (
          <button type="button" key={option.id} onClick={() => onChoose(option)}>{option.text}</button>
        ))}
      </div>
    </main>
  );
}
