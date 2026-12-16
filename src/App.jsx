import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate, useParams } from "react-router";
import { mamaShopAdventure } from "./data/mamaShopAdventure.js";
import { dimensions, storedResultCode } from "./data/scoringConfig.js";
import { personalities } from "./data/personalities.js";
import LandingPage from "./pages/LandingPage.jsx";
import QuizPage from "./pages/QuizPage.jsx";
import RevealPage from "./pages/RevealPage.jsx";
import CharactersPage from "./pages/CharactersPage.jsx";
import { calculateResult, followAnswers } from "./utils/calculateResult.js";
import "./styles/global.css";

const adventure = new Map(mamaShopAdventure.map(question => [question.id, question]));
const questionIdsInCharacterWorlds = new Set(mamaShopAdventure
  .filter(({ chapter, id }) => chapter >= 5 && chapter <= 7 && id !== "counter-return")
  .map(({ id }) => id));

function newSession() {
  return {
    answerIds: [],
    tieBreakers: dimensions.map(() => Math.random() < 0.5 ? 0 : 1),
  };
}

function loadSession(storageKey) {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (
      Array.isArray(saved?.answerIds) &&
      Array.isArray(saved.tieBreakers) &&
      saved.tieBreakers.length === dimensions.length &&
      saved.tieBreakers.every(value => value === 0 || value === 1)
    ) return saved;
  } catch {
    // The quiz can still run when storage is unavailable.
  }
  return newSession();
}

function StoryRoutes() {
  const storageKey = "got-2-dollars-adventure-progress";
  const [session, setSession] = useState(() => loadSession(storageKey));
  const navigate = useNavigate();
  const location = useLocation();
  const { currentId, answers } = followAnswers(session.answerIds, adventure);
  const previousAnswer = answers.at(-1)?.id;
  const completionPayload = currentId === "reveal" && session.completionId
    ? JSON.stringify({
      completionId: session.completionId,
      answerIds: session.answerIds,
      tieBreakers: session.tieBreakers,
    })
    : null;

  useEffect(() => {
    if (!completionPayload) return;
    fetch("/api/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: completionPayload,
      keepalive: true,
    }).catch(() => {});
  }, [completionPayload]);

  function save(nextSession) {
    setSession(nextSession);
    try {
      localStorage.setItem(storageKey, JSON.stringify(nextSession));
    } catch {
      // Keep the current playthrough in memory.
    }
  }

  function choose(option) {
    const nextSession = { ...session, answerIds: [...answers.map(answer => answer.id), option.id] };
    if (option.nextQuestion === "reveal") {
      nextSession.completionId = crypto.randomUUID();
    }
    save(nextSession);
    if (option.nextQuestion === "reveal") navigate("/reveal");
    window.scrollTo(0, 0);
  }

  function restart() {
    save(newSession());
    navigate("/quiz", { state: { coverSeen: true } });
    window.scrollTo(0, 0);
  }

  return (
    <Routes>
      <Route index element={
          <LandingPage
            hasProgress={answers.length > 0}
            onStart={() => {
              navigate(currentId === "reveal" ? "/reveal" : "/quiz", { state: { coverSeen: true } });
              window.scrollTo(0, 0);
            }}
          />
      } />
      <Route path="quiz" element={
        !location.state?.coverSeen ? <Navigate to="/" replace /> :
        currentId === "reveal" ? <Navigate to="/reveal" replace /> : (
          <QuizPage
            key={currentId}
            question={adventure.get(currentId)}
            previousAnswer={previousAnswer}
            highlightCharacters={questionIdsInCharacterWorlds.has(currentId)}
            onChoose={choose}
            onRestart={restart}
          />
        )
      } />
      <Route path="reveal" element={
        currentId !== "reveal" ? <Navigate to="/" replace /> : (
          <RevealPage
            personality={personalities[calculateResult(answers, session.tieBreakers).code]}
            onRestart={restart}
          />
        )
      } />
      <Route path="result/:code" element={<SharedResultRoute />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function SharedResultRoute() {
  const { code: routeCode } = useParams();
  const code = storedResultCode(routeCode);
  const personality = Object.hasOwn(personalities, code) ? personalities[code] : null;

  return personality ? (
    <RevealPage key={code} personality={personality} />
  ) : <Navigate to="/" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/classroom-preview" element={<Navigate to="/quiz" state={{ coverSeen: true }} replace />} />
        <Route path="/characters" element={<CharactersPage />} />
        <Route path="/*" element={<StoryRoutes />} />
      </Routes>
    </BrowserRouter>
  );
}
