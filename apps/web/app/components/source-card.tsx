"use client";

import { useState } from "react";

import type {
  ChatMessage,
  ChatSource,
} from "../types/chat";

interface Props {
  source: ChatSource;
  index: number;
}

export function SourceCard({
  source,
  index,
}: Props) {
  const [open, setOpen] =
    useState(index === 0);

  const percentage = Math.round(
    source.score * 100,
  );

  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
      <button
        type="button"
        onClick={() =>
          setOpen((previous) => !previous)
        }
        className="flex w-full items-center justify-between p-5 text-left transition hover:bg-gray-50"
      >
        <div>
          <h3 className="font-semibold text-gray-900">
            Source #{index + 1}
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            {source.messages.length} message
            {source.messages.length === 1
              ? ""
              : "s"}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium">
            {percentage}% Match
          </span>

          <span className="text-xl font-light">
            {open ? "−" : "+"}
          </span>
        </div>
      </button>

      {open && (
        <div className="border-t p-5">
          {/* Metadata */}
          <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-lg bg-gray-50 p-4">
              <p className="text-xs uppercase tracking-wide text-gray-500">
                Channel
              </p>

              <p className="mt-1 font-medium">
                #{source.channelName}
              </p>
            </div>

            <div className="rounded-lg bg-gray-50 p-4">
              <p className="text-xs uppercase tracking-wide text-gray-500">
                Conversation
              </p>

              <p className="mt-1 font-medium">
                {source.threadId
                  ? "Thread"
                  : "Root Conversation"}
              </p>
            </div>

            <div className="rounded-lg bg-gray-50 p-4">
              <p className="text-xs uppercase tracking-wide text-gray-500">
                Relevance
              </p>

              <p className="mt-1 font-medium">
                {percentage}%
              </p>
            </div>
          </div>

          {/* Source ID */}
          <div className="mb-6">
            <p className="mb-1 text-xs uppercase tracking-wide text-gray-500">
              Source ID
            </p>

            <code className="break-all text-xs text-gray-700">
              {source.sourceId}
            </code>
          </div>

          {/* Conversation */}
          <div>
            <h4 className="mb-4 text-sm font-semibold text-gray-900">
              Conversation
            </h4>

            <div className="space-y-4">
              {source.messages.map(
                (
                  message: ChatMessage,
                ) => (
                  <div
                    key={message.discordMessageId}
                    className="rounded-lg border bg-gray-50 p-4"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <div className="font-medium text-gray-900">
                        {
                          message.authorName
                        }
                      </div>

                      <div className="text-xs text-gray-500">
                        {new Date(
                          message.createdAt,
                        ).toLocaleString()}
                      </div>
                    </div>

                    <p className="whitespace-pre-wrap text-sm leading-6 text-gray-800">
                      {message.content}
                    </p>
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}