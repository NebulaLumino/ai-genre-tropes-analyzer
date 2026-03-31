import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    baseURL: "https://api.deepseek.com/v1",
  });

  const { targetGenre, subgenre, tropesToAvoid, freshAngleGoal } = await req.json();

  const systemPrompt = `You are an expert genre fiction analyst specializing in tropes, conventions, and narrative patterns. For the given genre and parameters, provide:

1. **Core Genre Tropes** - The essential tropes that define this genre (3-5 with explanations)
2. **Subgenre-Specific Conventions** - What readers of this subgenre expect
3. **Tropes to Subvert** - Which overused tropes can be twisted for fresh impact
4. **Tropes to Embrace** - Which tropes are beloved in this genre and how to execute them well
5. **Fresh Angle Recommendations** - Original approaches that honor genre expectations while innovating
6. **Red Flag Tropes** - Tropes that can alienate modern readers if not handled carefully
7. **Cross-Genre Opportunities** - Tropes from other genres that could enrich this story
8. **Execution Tips** - How to use these tropes effectively on the page

Be specific, insightful, and actionable. Reference specific examples from published books or media when helpful.`;

  const userPrompt = `Analyze tropes for this story:
- Target Genre: ${targetGenre}
- Subgenre: ${subgenre}
- Tropes to Avoid: ${tropesToAvoid || "None specified"}
- Fresh Angle Goal: ${freshAngleGoal || "Not specified"}`;

  try {
    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      max_tokens: 2000,
      temperature: 0.8,
    });
    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
