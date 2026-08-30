import type { EngagementModel } from "@succor/content-schema";

export const engagementModels: EngagementModel[] = [
  {
    model: "Fixed project",
    bestFor: "A defined build with a clear finish line",
    commitment: "One quote, milestones",
    whatYouGet: "Scope document, weekly demo, handover and training",
  },
  {
    model: "Retainer",
    bestFor: "Ongoing support, marketing or content",
    commitment: "Monthly, 3-month minimum",
    whatYouGet: "Named contact, agreed response time, monthly report",
  },
  {
    model: "Embedded team",
    bestFor: "Long programmes needing your own capacity",
    commitment: "Per person, per month",
    whatYouGet: "Developers or creatives working inside your team",
  },
  {
    model: "Advisory",
    bestFor: "A second opinion before you spend",
    commitment: "By the day",
    whatYouGet: "Review, written recommendation, no obligation to build",
  },
];
