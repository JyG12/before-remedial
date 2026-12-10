export default function QuizPage({ question, previousAnswer, onChoose, onBack, onRestart }) {
  const story = [
    question.storyVariants?.[previousAnswer],
    question.sceneOverrides?.[previousAnswer] ?? question.story,
  ].filter(Boolean).join(" ");

  return (
    <main className="story-panel">
      {onBack && <button type="button" className="story-back" onClick={onBack}>Back</button>}
      {question.illustration && <img className="story-illustration" {...question.illustration} />}
      <p className="story-narration">{story}</p>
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
