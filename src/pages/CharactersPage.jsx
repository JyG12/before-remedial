import { Link } from "react-router";
import { personalities } from "../data/personalities.js";
import { displayResultCode } from "../data/scoringConfig.js";

export default function CharactersPage() {
  return (
    <main className="result-page character-gallery">
      <h1>All Characters</h1>
      <Link to="/">Back to the quiz</Link>
      <ul className="character-grid">
        {Object.values(personalities).map(({ code, name, image, theme }) => (
          <li key={code}>
            <Link
              to={`/result/${displayResultCode(code)}`}
              style={{ background: theme.background, color: theme.text }}
            >
              <img src={image} alt="" width="360" height="360" loading="lazy" />
              <span>{name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
