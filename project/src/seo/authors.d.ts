export interface Author {
  name: string;
  role: string;
  image: string;
  bio: string;
  profiles: string[];
}
export const AUTHORS: Record<string, Author>;
export function getAuthor(name: string | undefined | null): Author | null;
