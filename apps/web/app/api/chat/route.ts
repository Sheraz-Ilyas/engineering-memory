import { AgentService } from './../../../../../packages/ai/src/agent/agent.service';
import { NextRequest, NextResponse } from "next/server";


const agent = new AgentService();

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

    const answer =
      await agent.decide(question);


    return NextResponse.json(answer);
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