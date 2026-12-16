const characterPortraits = {
  "Country Eraser": ["country-eraser", "country-erasers.png"],
  "Rainbow Spring": ["rainbow-spring", "rainbow-spring.png"],
  Marble: ["marble", "marbles.png"],
  "Jelly Cup": ["jelly-cup", "jelly-cup-pink.png"],
  "Ice Gem Biscuit": ["ice-gem-biscuit", "ice-gem-biscuits.png"],
};
const characterNames = new RegExp(`\\b(${Object.keys(characterPortraits).join("|")})\\b`);

function StoryText({ text, highlightCharacters }) {
  if (!highlightCharacters) return text;
  return text.split(characterNames).map((part, index) => {
    if (index % 2 === 0) return part;
    const [character, portrait] = characterPortraits[part];
    return (
      <span className={`story-character story-character-${character}`} key={index}>
        <img src={`/characters/${portrait}`} alt="" width="16" height="16" />{part}
      </span>
    );
  });
}

export default function QuizPage({ question, previousAnswer, onChoose, onRestart, highlightCharacters }) {
  const story = [
    question.storyVariants?.[previousAnswer],
    question.sceneOverrides?.[previousAnswer] ?? question.story,
  ].filter(Boolean).join(" ");

  return (
    <main className="story-panel">
      {question.illustration && <img className="story-illustration" {...question.illustration} />}
      <p className="story-narration"><StoryText text={story} highlightCharacters={highlightCharacters} /></p>
      {question.question && <h2 className="story-question"><StoryText text={question.question} highlightCharacters={highlightCharacters} /></h2>}
      {question.type === "placeholder" && (
        <>
          <p><strong>End of the current draft.</strong> The rest of this route is still being written.</p>
          <button type="button" onClick={onRestart}>Restart adventure</button>
        </>
      )}
      <div className="story-options">
        {question.options.map(option => (
          <button type="button" key={option.id} onClick={() => onChoose(option)}>
            <StoryText text={option.text} highlightCharacters={highlightCharacters} />
          </button>
        ))}
      </div>
    </main>
  );
}
