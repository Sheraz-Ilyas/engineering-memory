"use client";

import { useState } from "react";

import type { RagSource } from "@engineering-memory/ai";

export default function Home() {
  const [question, setQuestion] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [answer, setAnswer] =
    useState("");

  const [sources, setSources] =
    useState<RagSource[]>([]);

  const [error, setError] =
    useState("");

  async function ask() {
    if (!question.trim()) {
      return;
    }

    setLoading(true);
    setError("");
    setAnswer("");
    setSources([]);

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
            question,
          }),
        },
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ??
            "Something went wrong",
        );
      }

      setAnswer(data.answer);
      setSources(data.sources);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-5xl p-12">
      <h1 className="text-4xl font-bold">
        Engineering Memory
      </h1>

      <p className="mt-3 text-gray-600">
        Ask questions about your engineering
        conversations.
      </p>

      <div className="mt-10 flex gap-4">
        <input
          className="flex-1 rounded border p-3"
          value={question}
          onChange={(event) =>
            setQuestion(
              event.target.value,
            )
          }
          onKeyDown={(event) => {
            if (
              event.key === "Enter"
            ) {
              ask();
            }
          }}
          placeholder="Ask anything..."
          disabled={loading}
        />

        <button
          onClick={ask}
          disabled={
            loading ||
            !question.trim()
          }
          className="rounded bg-black px-6 py-3 text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? "Searching..." : "Ask"}
        </button>
      </div>

      {loading && (
        <p className="mt-8">
          Searching engineering memory...
        </p>
      )}

      {error && (
        <div className="mt-8 rounded border border-red-300 bg-red-50 p-4 text-red-700">
          {error}
        </div>
      )}

      {!loading && answer && (
        <section className="mt-10">
          <div className="rounded border p-6">
            <h2 className="mb-4 text-xl font-bold">
              Answer
            </h2>

            <p className="whitespace-pre-wrap">
              {answer}
            </p>
          </div>

          {sources.length > 0 && (
            <div className="mt-8">
              <h2 className="mb-4 text-xl font-bold">
                Sources
              </h2>

              <div className="space-y-4">
                {sources.map(
                  (source, index) => (
                    <div
                      key={
                        source.sourceId
                      }
                      className="rounded border p-5"
                    >
                      <div className="mb-4 flex justify-between">
                        <h3 className="font-semibold">
                          Source {index + 1}
                        </h3>

                        <span className="text-sm text-gray-500">
                          Relevance:{" "}
                          {(
                            source.score *
                            100
                          ).toFixed(1)}
                          %
                        </span>
                      </div>

                      <div className="space-y-3">
                        {source.messages.map(
                          (message) => (
                            <div
                              key={
                                message.discordMessageId
                              }
                              className="rounded bg-gray-50 p-3"
                            >
                              <p className="text-sm font-semibold text-amber-950">
                                {
                                  message.authorName
                                }
                              </p>

                              <p className="mt-1 text-black">
                                {
                                  message.content
                                }
                              </p>
                            </div>
                          ),
                        )}
                      </div>
                    </div>
                  ),
                )}
              </div>
            </div>
          )}
        </section>
      )}
    </main>
  );
}