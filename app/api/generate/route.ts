import { NextResponse } from "next/server";

const allowedTypes = ["car", "chair", "headphones", "object"] as const;
type ModelType = (typeof allowedTypes)[number];

function classifyPrompt(prompt: string): ModelType {
  const value = prompt.toLowerCase();
  if (/car|vehicle|truck|sports car|automobile/.test(value)) return "car";
  if (/chair|sofa|table|desk|furniture|stool/.test(value)) return "chair";
  if (/headphone|earbud|speaker|gadget|electronics/.test(value)) return "headphones";
  return "object";
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { prompt?: string };
    const prompt = body.prompt?.trim();

    if (!prompt) {
      return NextResponse.json({ error: "Please enter a description." }, { status: 400 });
    }
    if (prompt.length > 500) {
      return NextResponse.json({ error: "Prompt must be 500 characters or fewer." }, { status: 400 });
    }

    // Safe starter mode: this returns a local preview recipe, not an AI-generated mesh.
    // Connect a licensed text/image-to-3D provider here when credentials and billing are configured.
    return NextResponse.json({
      mode: "preview",
      modelType: classifyPrompt(prompt),
      prompt,
      message: "Preview recipe created. Connect a 3D generation provider to produce a downloadable AI mesh.",
    });
  } catch {
    return NextResponse.json({ error: "Invalid request. Please try again." }, { status: 400 });
  }
}