export interface RelatedCandidate {
  slug: string;
  title: string;
  excerpt?: string;
  tags?: string[];
  publish_date?: string;
}
export function pickRelated<T extends RelatedCandidate>(current: RelatedCandidate | null, posts: T[], count?: number): T[];
