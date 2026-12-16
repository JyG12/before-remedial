import { personalities } from "../data/personalities.js";
import { displayResultCode, traitLabels } from "../data/scoringConfig.js";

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

export default function ResultCard({ personality, appUrl }) {
  const {
    name, code, image, summary, ingredients, taglines, friendGroup, thingsYoudSay,
    strengths, weaknesses, hiddenTalent, toxicTrait, bestRecessBuddies, mightFightWith, theme,
  } = personality;
  const displayCode = displayResultCode(code);
  const appAddress = appUrl && `${appUrl.host}${appUrl.pathname.replace(/\/$/, "")}`;
  const palette = {
    "--character-paper": theme.sectionBackground,
    "--character-accent": theme.accent,
    "--character-section": theme.background,
    "--character-ink": theme.text,
    "--character-bar": theme.progressBar,
  };

  return (
    <article className="personality-card" style={palette} aria-label={`${name} personality card`}>
      <header className="result-hero">
        <div className="result-portrait"><img src={image} alt={name} /></div>
        <div className="result-identity">
          <p className="result-intro">You got</p>
          <h1>{name}!</h1>
          <p className="result-code">
            <strong>{displayCode}</strong> · {[...displayCode].map(letter => traitLabels[letter]).join(", ")}
          </p>
          <p className="result-summary">{summary}</p>
        </div>
      </header>

      <section className="result-ingredients">
        <h2>What’s inside</h2>
        {ingredients.map(({ label, percentage }) => (
          <div className="result-ingredient" key={label}>
            <strong>{percentage}%</strong><span>{label}</span>
            <div className="result-ingredient-track" aria-hidden="true">
              <div style={{ width: `${percentage}%` }} />
            </div>
          </div>
        ))}
      </section>

      <section className="result-friend-role">
        <h2>You in a friend group</h2>
        <p>{friendGroup}</p>
      </section>
      <ul className="result-taglines">
        {taglines.map(tagline => <li key={tagline}>{tagline}</li>)}
      </ul>

      <section className="result-detail">
        <h2>Things you’d say</h2>
        <ul>{thingsYoudSay.map(line => <li key={line}>“{line}”</li>)}</ul>
      </section>

      <div className="result-pair result-detail">
        <section className="result-group">
          <h3>Strengths</h3>
          <ul className="result-traits">{strengths.map(item => <li key={item}>{item}</li>)}</ul>
        </section>
        <section className="result-group">
          <h3>Weaknesses</h3>
          <ul className="result-traits">{weaknesses.map(item => <li key={item}>{item}</li>)}</ul>
        </section>
      </div>

      <div className="result-pair result-detail">
        <section><h3>Hidden talent</h3><p>{hiddenTalent}</p></section>
        <section><h3>Your toxic trait</h3><p>{toxicTrait}</p></section>
      </div>

      <div className="result-pair result-detail result-compatibility">
        <CompatibilityGroup title="Best recess buddies" codes={bestRecessBuddies} />
        <CompatibilityGroup title="You might unfriend" codes={mightFightWith} />
      </div>

      {appUrl && <footer className="result-footer"><a href={appUrl.href}>{appAddress}</a></footer>}
    </article>
  );
}
