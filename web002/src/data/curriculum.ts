import rawRegions from './regions.json';

export type GradeLevel = 'SMP' | 'SMA';

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface GuidedStep {
  prompt: string;
  hint: string;
  answer: string;
}

export interface TopicIsland {
  id: string;
  title: string;
  titleEn: string;
  grade: GradeLevel;
  gradeDetail: string;
  minutes: number;
  prerequisiteIds: string[];
  mapPos: { x: number; y: number };
  summary: string;
  summaryEn: string;
  videoDuration: string;
  keyConcepts: string[];
  guidedSteps: GuidedStep[];
  quiz: QuizQuestion[];
}

export interface RegionData {
  slug: string;
  name: string;
  nameEn: string;
  archipelagoName: string;
  archipelagoNameEn: string;
  shortSummary: string;
  shortSummaryEn: string;
  grades: GradeLevel[];
  gradeLabel: string;
  gradeLabelEn: string;
  topicCount: number;
  estimatedHours: number;
  coordinates: string;
  heroFeatured: boolean;
  heroPos: { x: number; y: number };
  islandShape: 'archipelago-west' | 'archipelago-north' | 'archipelago-east' | 'archipelago-south';
  cardCornerStyle: 'organic-a' | 'organic-b' | 'organic-c' | 'organic-d';
  cardSurface: 'pasir' | 'putih';
  prerequisitesSummary: string;
  prerequisitesSummaryEn: string;
  topics: TopicIsland[];
}

export interface RegionsDataset {
  heroRoutePath: string;
  regions: RegionData[];
}

export const REGIONS_DATASET = rawRegions as RegionsDataset;

export function getRegionBySlug(slug: string): RegionData | undefined {
  return REGIONS_DATASET.regions.find((r) => r.slug === slug);
}

export function getTopicByIds(regionSlug: string, topicId: string): {
  region: RegionData;
  topic: TopicIsland;
  index: number;
} | null {
  const region = getRegionBySlug(regionSlug);
  if (!region) return null;
  const index = region.topics.findIndex((t) => t.id === topicId);
  if (index === -1) return null;
  return { region, topic: region.topics[index], index };
}
