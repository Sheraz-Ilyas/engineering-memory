  "use client";

  import { useState } from "react";
  import { SourceCard } from "./components/source-card";

  import type {
    ChatResponse,
    ChatSource,
  } from "./types/chat";

  export default function Home() {
    const [question, setQuestion] =
      useState("");

    const [loading, setLoading] =
      useState(false);

    const [answer, setAnswer] =
      useState("");

    const [sources, setSources] =
      useState<ChatSource[]>([]);

    const [error, setError] =
      useState("");

    async function ask() {
      if (!question.trim()) {
        return;
      }

      setLoading(true);
      setAnswer("");
      setSources([]);
      setError("");

      try {
        const response = await fetch(
          "/api/chat",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              question: question.trim(),
            }),
          },
        );

        const data =
          await response.json();

        if (!response.ok) {
          throw new Error(
            data.error ||
              "Something went wrong.",
          );
        }

        const result: ChatResponse =
          data;

        setAnswer(result.answer);
        setSources(result.sources);
      } catch (error) {
        console.error(
          "Chat request failed:",
          error,
        );

        setError(
          "Something went wrong while processing your question.",
        );
      } finally {
        setLoading(false);
      }
    }

    function handleKeyDown(
      event: React.KeyboardEvent<HTMLInputElement>,
    ) {
      if (event.key === "Enter") {
        ask();
      }
    }

    return (
      <main className="mx-auto min-h-screen max-w-5xl p-12">
        {/* Header */}
        <header>
          <h1 className="text-4xl font-bold">
            Engineering Memory
          </h1>

          <p className="mt-3 text-gray-600">
            Ask questions about your
            engineering conversations and
            discover the relevant context
            behind the answers.
          </p>
        </header>

        {/* Question Input */}
        <section className="mt-10">
          <div className="flex gap-4">
            <input
              type="text"
              value={question}
              onChange={(event) =>
                setQuestion(
                  event.target.value,
                )
              }
              onKeyDown={handleKeyDown}
              placeholder="Ask anything about your engineering conversations..."
              disabled={loading}
              className="flex-1 rounded-lg border px-4 py-3 outline-none focus:ring-2 focus:ring-black disabled:cursor-not-allowed disabled:bg-gray-100"
            />

            <button
              type="button"
              onClick={ask}
              disabled={
                loading ||
                question.trim().length === 0
              }
              className="rounded-lg bg-black px-6 py-3 font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Thinking..." : "Ask"}
            </button>
          </div>
        </section>

        {/* Loading State */}
        {loading && (
          <div className="mt-10 rounded-lg border p-6">
            <p className="text-gray-600">
              Searching engineering memory
              and generating an answer...
            </p>
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="mt-10 rounded-lg border border-red-200 bg-red-50 p-6">
            <p className="text-red-700">
              {error}
            </p>
          </div>
        )}

        {/* Answer */}
        {!loading && answer && (
          <section className="mt-10">
            <div className="rounded-lg border p-6">
              <h2 className="mb-4 text-xl font-bold">
                Answer
              </h2>

              <p className="whitespace-pre-wrap leading-7 text-gray-800">
                {answer}
              </p>

              {sources.length > 0 && (
                <p className="mt-5 text-sm text-gray-500">
                  Based on{" "}
                  {sources.length} relevant
                  conversation
                  {sources.length === 1
                    ? ""
                    : "s"}
                  .
                </p>
              )}
            </div>
          </section>
        )}

        {/* Sources */}
        {!loading &&
          answer &&
          sources.length > 0 && (
            <section className="mt-8">
              <div className="mb-4">
                <h2 className="text-xl font-bold">
                  Sources
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Conversations retrieved
                  and used to generate this
                  answer.
                </p>
              </div>

              <div className="space-y-3">
                {sources.map((source, index) => (
                  <SourceCard
                    key={source.messages[0]?.discordMessageId ?? index}
                    source={source}
                    index={index}
                  />
                ))}
              </div>
            </section>
          )}
      </main>
    );
  }