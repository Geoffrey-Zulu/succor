import type { WorkItem } from "@succor/content-schema";

export const workItems: WorkItem[] = [
  {
    id: "case-1",
    tag: "Software",
    tagVariant: "accent",
    title: "Your first case study",
    description:
      "Replace this with the client, the problem in one sentence, and the one number that changed. Keep it to three lines.",
    imageAlt: "Project 1 screenshot",
  },
  {
    id: "case-2",
    tag: "Brand & film",
    tagVariant: "accent-2",
    title: "Your second case study",
    description:
      "A creative piece works well here — the brand you built, the film you shot, and where the client used it.",
    imageAlt: "Project 2 screenshot",
  },
  {
    id: "case-3",
    tag: "Support",
    tagVariant: "outline",
    title: "Your third case study",
    description:
      "A retainer story proves you stay. How long you have supported them, and what has not broken since.",
    imageAlt: "Project 3 screenshot",
  },
];
