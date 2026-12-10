import { useState } from "react";
import { BrowserRouter, Link, Navigate, Route, Routes, useNavigate, useParams } from "react-router";
import { mamaShopAdventure } from "./data/mamaShopAdventure.js";
import { mamaShopDraft } from "./data/SCRAPEDmamaShopDraft.js";
import { dimensions } from "./data/scoringConfig.js";
import { personalities } from "./data/personalities.js";
import LandingPage from "./pages/LandingPage.jsx";
import QuizPage from "./pages/QuizPage.jsx";
import RevealPage from "./pages/RevealPage.jsx";
import { calculateResult } from "./utils/calculateResult.js";
import "./styles/global.css";

const adventure = new Map(mamaShopAdventure.map(question => [question.id, question]));
const remedial = new Map(mamaShopDraft.map(question => [question.id, question]));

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

function followAnswers(answerIds, questionsById) {
  let currentId = "q1";
  const answers = [];
  for (const id of answerIds) {
    const option = questionsById.get(currentId)?.options.find(answer => answer.id === id);
    if (!option) break;
    answers.push(option);
    currentId = option.nextQuestion;
  }
  return { currentId, answers };
}

function StoryRoutes({ previousEdition = false }) {
  const questionsById = previousEdition ? remedial : adventure;
  const base = previousEdition ? "/remedial" : "";
  const storageKey = previousEdition ? "got-2-dollars-remedial-progress" : "got-2-dollars-adventure-progress";
  const [session, setSession] = useState(() => loadSession(storageKey));
  const navigate = useNavigate();
  const { currentId, answers } = followAnswers(session.answerIds, questionsById);
  const previousAnswer = answers.at(-1)?.id;

  function save(nextSession) {
    setSession(nextSession);
    try {
      localStorage.setItem(storageKey, JSON.stringify(nextSession));
    } catch {
      // Keep the current playthrough in memory.
    }
  }

  function choose(option) {
    save({ ...session, answerIds: [...answers.map(answer => answer.id), option.id] });
    if (option.nextQuestion === "reveal") navigate(`${base}/reveal`);
    window.scrollTo(0, 0);
  }

  function goBack() {
    save({ ...session, answerIds: answers.slice(0, -1).map(answer => answer.id) });
    navigate(`${base}/quiz`);
    window.scrollTo(0, 0);
  }

  function restart() {
    save(newSession());
    navigate(`${base}/quiz`);
    window.scrollTo(0, 0);
  }

  return (
    <Routes>
      <Route index element={
        previousEdition ? <main className="story-panel">
          <h1>Got $2?</h1>
          <p>Got time before remedial? Want go Mama Shop?</p>
          <button type="button" onClick={() => navigate(`${base}/${currentId === "reveal" ? "reveal" : "quiz"}`)}>
            {answers.length ? "Continue" : "Start"}
          </button>
          <p><Link to="/">Back to the new adventure</Link></p>
        </main> : (
          <LandingPage
            hasProgress={answers.length > 0}
            onStart={() => {
              navigate(currentId === "reveal" ? "/reveal" : "/quiz");
              window.scrollTo(0, 0);
            }}
          />
        )
      } />
      <Route path="quiz" element={
        currentId === "reveal" ? <Navigate to={`${base}/reveal`} replace /> : (
          <QuizPage
            key={currentId}
            question={questionsById.get(currentId)}
            previousAnswer={previousAnswer}
            onChoose={choose}
            onBack={answers.length ? goBack : undefined}
            onRestart={restart}
          />
        )
      } />
      <Route path="reveal" element={
        currentId !== "reveal" ? <Navigate to={`${base}/quiz`} replace /> : (
          <RevealPage
            personality={personalities[calculateResult(answers, session.tieBreakers).code]}
            onRestart={restart}
            onBack={goBack}
          />
        )
      } />
      {!previousEdition && <Route path="result/:code" element={<SharedResultRoute onRestart={restart} />} />}
      <Route path="*" element={<Navigate to={base || "/"} replace />} />
    </Routes>
  );
}

function SharedResultRoute({ onRestart }) {
  const { code } = useParams();
  const personality = Object.hasOwn(personalities, code) ? personalities[code] : null;

  return personality ? (
    <RevealPage key={code} personality={personality} onRestart={onRestart} />
  ) : <Navigate to="/" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/classroom-preview" element={<Navigate to="/quiz" replace />} />
        <Route path="/remedial/*" element={<StoryRoutes key="remedial" previousEdition />} />
        <Route path="/*" element={<StoryRoutes key="adventure" />} />
      </Routes>
    </BrowserRouter>
  );
}
