import { Link } from "react-router";

export default function LandingPage({ hasProgress, onStart }) {
  return (
    <main className="story-panel adventure-cover">
      <h1>What Mama Shop character are you?</h1>
      <img
        className="story-illustration"
        src="/mama-shop-cover-v2.png"
        width={1254}
        height={1254}
        alt="All sixteen Mama Shop snacks and toys gather outside the shop, including Ice Gem Biscuit with a single pink icing swirl."
      />
      <button type="button" onClick={onStart}>
        {hasProgress ? "Continue" : "Start"}
      </button>
      <Link to="/remedial">Play the previous quiz</Link>
    </main>
  );
}
