import { dimensions } from "../data/scoringConfig.js";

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
