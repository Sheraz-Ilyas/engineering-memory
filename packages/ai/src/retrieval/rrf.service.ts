import type { RetrievalCandidate } from "./types";

export class RrfService {
  private readonly k = 60;

  merge(
    vectorResults: RetrievalCandidate[],
    keywordResults: RetrievalCandidate[],
  ): RetrievalCandidate[] {
    const merged =
      new Map<
        string,
        {
          score: number;
          candidate: RetrievalCandidate;
        }
      >();

    vectorResults.forEach(
      (
        candidate,
        index,
      ) => {
        const score =
          1 /
          (this.k +
            index +
            1);

        const existing =
          merged.get(
            candidate.discordMessageId,
          );

        merged.set(
          candidate.discordMessageId,
          {
            score:
              (existing?.score ??
                0) + score,

            candidate,
          },
        );
      },
    );

    keywordResults.forEach(
      (
        candidate,
        index,
      ) => {
        const score =
          1 /
          (this.k +
            index +
            1);

        const existing =
          merged.get(
            candidate.discordMessageId,
          );

        merged.set(
          candidate.discordMessageId,
          {
            score:
              (existing?.score ??
                0) + score,

            candidate,
          },
        );
      },
    );

    return [...merged.values()]
      .sort(
        (a, b) =>
          b.score -
          a.score,
      )
      .map(
        (entry) => ({
          ...entry.candidate,

          score:
            entry.score,
        }),
      );
  }
}