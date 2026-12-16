import { dimensions } from "../data/scoringConfig.js";

export function followAnswers(answerIds, questionsById) {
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

export function calculateResult(answers, tieBreakers) {
  const scores = {};
  const secondaryScores = {};
  for (const { core, secondary = {} } of answers) {
    for (const [trait, points] of Object.entries(core)) {
      scores[trait] = (scores[trait] ?? 0) + points;
    }
    for (const [trait, points] of Object.entries(secondary)) {
      secondaryScores[trait] = (secondaryScores[trait] ?? 0) + points;
    }
  }

  const code = dimensions.map(([first, second], index) => {
    const difference = (scores[first] ?? 0) - (scores[second] ?? 0);
    if (difference > 0) return first;
    if (difference < 0) return second;
    return tieBreakers[index] === 0 ? first : second;
  }).join("");

  return { code, scores, secondaryScores };
}
