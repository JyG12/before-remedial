import { personalities } from "../data/personalities.js";

function CompatibilityGroup({ title, codes }) {
  return (
    <section className="result-group">
      <h3>{title}</h3>
      <ul className="result-friends">
        {codes.map(code => {
          const character = personalities[code];
          return (
            <li key={code}>
              <img src={character.image} alt="" />
              <span>{character.name}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default function ResultCard({ personality }) {
  const { name, code, image, summary, ingredients, strengths, weaknesses, bestRecessBuddies, mightFightWith, theme } = personality;
  const palette = {
    "--character-paper": theme.background,
    "--character-accent": theme.accent,
    "--character-section": theme.sectionBackground,
    "--character-ink": theme.text,
    "--character-bar": theme.progressBar,
  };

  return (
    <article className="personality-card" style={palette} aria-label={`${name} personality card`}>
      <header className="result-hero">
        <div className="result-portrait"><img src={image} alt={name} /></div>
        <div className="result-identity">
          <p className="result-brand">Before Remedial</p>
          <p className="result-intro">You are...</p>
          <h1>{name}</h1>
          <p className="result-code">{code}</p>
          <ul className="result-taglines">
            {personality.taglines.map(tagline => <li key={tagline}>{tagline}</li>)}
          </ul>
        </div>
      </header>

      <p className="result-summary">{summary}</p>

      <section className="result-ingredients">
        <h2>What’s inside?</h2>
        {ingredients.map(({ label, percentage }) => (
          <div className="result-ingredient" key={label}>
            <div className="result-ingredient-label"><span>{label}</span><span>{percentage}%</span></div>
            <div className="result-ingredient-track" aria-hidden="true">
              <div style={{ width: `${percentage}%` }} />
            </div>
          </div>
        ))}
      </section>

      <div className="result-pair">
        <section className="result-group">
          <h3>Strengths</h3>
          <ul className="result-traits">{strengths.map(item => <li key={item}>{item}</li>)}</ul>
        </section>
        <section className="result-group">
          <h3>Weaknesses</h3>
          <ul className="result-traits">{weaknesses.map(item => <li key={item}>{item}</li>)}</ul>
        </section>
      </div>

      <div className="result-pair">
        <CompatibilityGroup title="Best recess buddies" codes={bestRecessBuddies} />
        <CompatibilityGroup title="Might fight over $2 with" codes={mightFightWith} />
      </div>

      <footer className="result-footer">A little piece of your childhood.</footer>
    </article>
  );
}
