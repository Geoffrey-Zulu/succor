/**
 * Shapes for the site's editorial content. Static arrays in apps/web today;
 * the same shape a Firestore collection or a Functions-served endpoint would
 * return once this content moves off static data.
 */

export interface ServiceLine {
  index: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
}

export interface WorkItem {
  id: string;
  tag: string;
  tagVariant: "accent" | "accent-2" | "outline";
  title: string;
  description: string;
  imageAlt: string;
}

export interface EngagementModel {
  model: string;
  bestFor: string;
  commitment: string;
  whatYouGet: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  imageAlt: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}
