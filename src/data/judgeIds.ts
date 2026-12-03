// Ids of DSA problems that have an on-site solver. Lightweight list (no code),
// imported by the proxy and the DSA sheet so they don't bundle every starter.
// Keep in sync with judgeProblems in dsaJudge.ts (verified by a check in that file).
export const judgeIds: string[] = [
  "two-sum",
  "best-time-stock",
  "kadane",
  "contains-duplicate",
  "valid-parentheses",
  "binary-search",
  "valid-anagram",
  "valid-palindrome",
  "move-zeroes",
  "climbing-stairs",
  "reverse-linked-list",
  "house-robber",
  "coin-change",
  "longest-substring",
  "search-rotated",
  "min-size-subarray",
  "container-water",
];

export const judgeIdSet: ReadonlySet<string> = new Set(judgeIds);
