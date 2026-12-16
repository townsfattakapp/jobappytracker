import { chatWithAI, extractJsonObject } from './aiGatewayClient'

export type QuizVerdict = 'correct' | 'partly' | 'incorrect'

export interface QuizGrade {
  verdict: QuizVerdict
  feedback: string
}

/**
 * Grades a learner's written answer against the reference answer, the way an
 * interviewer would: credit for the right idea in other words, no credit for
 * vague or wrong statements. Throws when the reviewer's reply is unusable.
 */
export async function gradeQuizAnswer(input: { topic: string; question: string; reference: string; answer: string }): Promise<QuizGrade> {
  const raw = await chatWithAI({
    json: true,
    temperature: 0,
    maxTokens: 400,
    messages: [
      {
        role: 'system',
        content: [
          'You grade a learner\'s short written answer to an interview-style question against a reference answer.',
          'Give credit for the right idea in different words. "correct": the key point is there and nothing important is wrong. "partly": on the right track but missing a key point or slightly wrong. "incorrect": wrong, irrelevant, or too vague to show understanding.',
          'Feedback: one or two plain sentences addressed to the learner, naming exactly what is missing or wrong; for a correct answer, say what would make it interview-strong. Do not repeat the whole reference answer.',
          'Respond ONLY with JSON: {"verdict": "correct" | "partly" | "incorrect", "feedback": "..."}',
        ].join('\n'),
      },
      {
        role: 'user',
        content: `Topic: ${input.topic}\nQuestion: ${input.question}\nReference answer: ${input.reference}\nLearner's answer: ${input.answer.slice(0, 3000)}`,
      },
    ],
  })
  const parsed = extractJsonObject<{ verdict?: unknown; feedback?: unknown }>(raw)
  const verdict = parsed.verdict
  if (verdict !== 'correct' && verdict !== 'partly' && verdict !== 'incorrect') throw new Error('The grader’s reply was incomplete. Try again.')
  return { verdict, feedback: typeof parsed.feedback === 'string' ? parsed.feedback.trim() : '' }
}
