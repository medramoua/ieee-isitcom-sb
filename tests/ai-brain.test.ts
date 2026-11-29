import assert from "node:assert/strict";
import { test } from "node:test";
import {
  finalQuestions as englishFinalQuestions,
  levels as englishLevels,
  type Question,
} from "../src/app/ai-brain/content";
import {
  finalQuestionsFr,
  levelsFr,
} from "../src/app/ai-brain/content.fr";

function assertQuestionParity(english: Question[], french: Question[]) {
  assert.deepEqual(
    french.map(({ id }) => id).sort(),
    english.map(({ id }) => id).sort(),
  );

  const frenchById = new Map(french.map((question) => [question.id, question]));
  for (const englishQuestion of english) {
    const frenchQuestion = frenchById.get(englishQuestion.id);
    assert.ok(frenchQuestion, `Missing French question ${englishQuestion.id}`);
    assert.equal(frenchQuestion.mode, englishQuestion.mode);

    if (frenchQuestion.mode === "choice") {
      assert.ok(
        frenchQuestion.options.includes(frenchQuestion.answer),
        `French answer must be an option for ${frenchQuestion.id}`,
      );
    } else if (frenchQuestion.mode === "order") {
      assert.deepEqual(
        [...frenchQuestion.answer].sort(),
        [...frenchQuestion.options].sort(),
        `French order answer must use every option for ${frenchQuestion.id}`,
      );
    } else if (englishQuestion.mode === "number") {
      assert.equal(frenchQuestion.answer, englishQuestion.answer);
      assert.equal(frenchQuestion.min, englishQuestion.min);
      assert.equal(frenchQuestion.max, englishQuestion.max);
    }
  }
}

test("French AI Brain lessons preserve IDs, question modes, and valid answers", () => {
  assert.equal(levelsFr.length, englishLevels.length);
  for (const englishLevel of englishLevels) {
    const frenchLevel = levelsFr.find(({ id }) => id === englishLevel.id);
    assert.ok(frenchLevel, `Missing French level ${englishLevel.id}`);
    assertQuestionParity(englishLevel.questions, frenchLevel.questions);
  }
  assertQuestionParity(englishFinalQuestions, finalQuestionsFr);
});
