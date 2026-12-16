import { neon } from "@neondatabase/serverless";
import { env } from "node:process";
import { mamaShopAdventure } from "../src/data/mamaShopAdventure.js";
import { dimensions, displayResultCode } from "../src/data/scoringConfig.js";
import { calculateResult, followAnswers } from "../src/utils/calculateResult.js";

const questions = new Map(mamaShopAdventure.map(question => [question.id, question]));
const uuid = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i;

export default async function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).end();
  }

  const { completionId, answerIds, tieBreakers } = request.body ?? {};
  if (typeof completionId !== "string" || !uuid.test(completionId)) {
    return response.status(400).end();
  }

  if (
    !Array.isArray(answerIds) || answerIds.length > questions.size ||
    !answerIds.every(id => typeof id === "string" && id.length <= 64) ||
    !Array.isArray(tieBreakers) || tieBreakers.length !== dimensions.length ||
    !tieBreakers.every(value => value === 0 || value === 1)
  ) return response.status(400).end();

  const { currentId, answers } = followAnswers(answerIds, questions);
  if (currentId !== "reveal" || answers.length !== answerIds.length) {
    return response.status(400).end();
  }

  const code = displayResultCode(calculateResult(answers, tieBreakers).code);
  const connection = env.DATABASE_URL;
  if (!connection) return response.status(503).end();
  try {
    const sql = neon(connection);
    await sql`
      INSERT INTO quiz_completions (completion_id, answer_ids, result_code)
      VALUES (${completionId}, ${JSON.stringify(answerIds)}::jsonb, ${code})
      ON CONFLICT (completion_id) DO NOTHING
    `;
    return response.status(204).end();
  } catch {
    return response.status(503).end();
  }
}
