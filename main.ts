import * as dotenv from "dotenv";
dotenv.config();

async function generateText(userPrompt: string): Promise<string> {
  const apiKey = process.env.OPENROUTER_API_KEY;
  const model = process.env.MODEL_NAME;

  if (!apiKey) throw new Error("OPENROUTER_API_KEY is not set in .env");
  if (!model) throw new Error("MODEL_NAME is not set in .env");

  const response = await fetch(
    "https://openrouter.ai/api/v1/chat/completions",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        messages: [{ role: "user", content: userPrompt }],
      }),
    },
  );

  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

// CLI entry point
(async () => {
  const prompt = process.argv.slice(2).join(" ");

  if (!prompt) {
    console.error('Usage: npx ts-node main.ts "your prompt here"');
    process.exit(1);
  }

  try {
    const result = await generateText(prompt);
    console.log(result);
  } catch (err) {
    console.error("Error:", err instanceof Error ? err.message : err);
    process.exit(1);
  }
})();
