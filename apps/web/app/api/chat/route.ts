import { NextRequest, NextResponse } from "next/server";

import { RagService } from "@engineering-memory/ai";

const ragService = new RagService();

export async function POST(req: NextRequest) {
  try {
    const { question } = await req.json();

    if (
      typeof question !== "string" ||
      question.trim().length === 0
    ) {
      return NextResponse.json(
        {
          error: "Question is required",
        },
        {
          status: 400,
        },
      );
    }

    const result =
      await ragService.answer(question);

    return NextResponse.json(result);
  } catch (error) {
    console.error(
      "Chat API error:",
      error,
    );

    return NextResponse.json(
      {
        error: "Internal server error",
      },
      {
        status: 500,
      },
    );
  }
}