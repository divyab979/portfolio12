export interface ProjectData {
  id: string;
  title: string;
  subtitle: string;
  tagline: string;
  category: string;
  techStack: string[];
  year: string;
  role: string;
  featured: boolean;
  coverImage: string;
  screenshots: string[];
  liveUrl?: string;
  githubUrl?: string;
  summary: string;
  contentMarkdown: string;
  memoryCardColor?: string;
  memoryCardBlockSize?: string;
}
