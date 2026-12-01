import { ProjectData } from '../types/project';

// Simple frontmatter parser for browser compatibility without heavy node buffer dependencies
export function parseFrontmatter(markdown: string): { data: Record<string, any>; content: string } {
  const frontmatterRegex = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/;
  const match = markdown.match(frontmatterRegex);

  if (!match) {
    return { data: {}, content: markdown };
  }

  const yamlBlock = match[1];
  const content = match[2];
  const data: Record<string, any> = {};

  yamlBlock.split(/\r?\n/).forEach((line) => {
    const colonIndex = line.indexOf(':');
    if (colonIndex !== -1) {
      const key = line.slice(0, colonIndex).trim();
      let value = line.slice(colonIndex + 1).trim();

      // Handle strings, arrays, booleans
      if (value.startsWith('[') && value.endsWith(']')) {
        const items = value
          .slice(1, -1)
          .split(',')
          .map((item) => item.trim().replace(/^["']|["']$/g, ''));
        data[key] = items;
      } else if (value.toLowerCase() === 'true') {
        data[key] = true;
      } else if (value.toLowerCase() === 'false') {
        data[key] = false;
      } else {
        data[key] = value.replace(/^["']|["']$/g, '');
      }
    }
  });

  return { data, content };
}

// Built-in raw project definitions for instantaneous client rendering
const rawProjects = [
  {
    raw: `---
id: "retro-os"
title: "Retro OS & RPG Portfolio"
subtitle: "Gamified 90s Desktop & 2D Pixel RPG Experience"
tagline: "High-performance retro windowing OS with built-in RPG room & PS2 memory card browser"
category: "Frontend & Gamification"
techStack: ["React 19", "TypeScript", "Tailwind CSS v4", "Web Audio API", "Vite"]
year: "2026"
role: "Lead Frontend Engineer & Game Designer"
featured: true
coverImage: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop&q=80"
screenshots: [
  "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80",
  "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&auto=format&fit=crop&q=80"
]
liveUrl: "https://retro-portfolio.dev"
githubUrl: "https://github.com/developer/retro-os-portfolio"
summary: "An interactive retro web application combining 2D RPG room navigation, simulated Windows 95 custom windowing OS, PS2 memory card browser, and accessible printable paper resume."
memoryCardColor: "#2b5797"
---

# Retro OS & RPG Gamified Portfolio

## Overview
Built to wow recruiters and tech enthusiasts, this portfolio project transforms traditional web resumes into an immersive, multi-mode retro system experience.

### Key Technical Achievements
- **Zero 3rd-party window manager libraries**: Built a lightweight React custom windowing system supporting Z-index stacking, titlebar dragging, edge resizing, minimizing, and maximizing.
- **Web Audio Synthesizer**: Implemented dynamic Web Audio API tone synthesis to recreate vintage mechanical clicks, boot chords, and pixel game sounds without external audio assets.
- **WCAG 2.1 AAA Accessibility**: Roving tabindex for keyboard navigation, high contrast focus outlines, screen-reader aria-live announcements, and print-optimized layout.
`
  },
  {
    raw: `---
id: "ai-assistant"
title: "Retro AI Chat Assistant"
subtitle: "Interactive Simulated 90s AIM Developer Assistant"
tagline: "Natural language query interface for technical bio, project recommendations, and skills"
category: "AI & Interactive"
techStack: ["React 19", "TypeScript", "Tailwind CSS v4", "i18next"]
year: "2025"
role: "Full Stack AI Developer"
featured: true
coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80"
screenshots: [
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80"
]
liveUrl: "https://ai-assistant-demo.dev"
githubUrl: "https://github.com/developer/ai-chat-assistant"
summary: "Interactive virtual assistant styled like vintage 90s instant messaging client capable of answering questions about candidate background, experience, tech stack, and availability."
memoryCardColor: "#b91d47"
---

# Retro AI Chat Assistant

## Overview
A custom chat client integrated directly inside the OS Desktop environment. Visitors can converse with a virtual version of the developer to quickly learn about qualifications, work history, and contact details.

### Highlights
- Intelligent response matching for fast query resolution.
- Multi-language translation support (EN, PT-BR, ES).
- Retro AIM/MSN sound effects on message send and receive.
`
  },
  {
    raw: `---
id: "cyber-synth"
title: "CyberSynth DAW & Audio Engine"
subtitle: "WebAudio Synthesizer & Visualizer"
tagline: "In-browser digital audio workstation with real-time waveform rendering"
category: "Web Audio & Graphics"
techStack: ["TypeScript", "Canvas 2D", "Web Audio API", "React"]
year: "2025"
role: "Audio Systems Engineer"
featured: true
coverImage: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80"
screenshots: [
  "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&auto=format&fit=crop&q=80"
]
liveUrl: "https://cybersynth.dev"
githubUrl: "https://github.com/developer/cyber-synth"
summary: "Professional browser-based synthesizer with custom oscillator channels, ADSR envelopes, filter controls, and 60fps canvas audio spectrum visualizer."
memoryCardColor: "#00a300"
---

# CyberSynth DAW

## Overview
An interactive music synthesis playground running entirely in web browser threads.

### Tech Details
- Low-latency Web Audio API node connections.
- Double-buffered 60 FPS HTML5 Canvas audio visualizer.
- MIDI controller hardware API integration support.
`
  }
];

export function getAllProjects(): ProjectData[] {
  return rawProjects.map(({ raw }) => {
    const { data, content } = parseFrontmatter(raw);
    return {
      id: data.id || 'project',
      title: data.title || 'Untitled Project',
      subtitle: data.subtitle || '',
      tagline: data.tagline || '',
      category: data.category || 'Engineering',
      techStack: Array.isArray(data.techStack) ? data.techStack : [],
      year: data.year || '2026',
      role: data.role || 'Software Engineer',
      featured: Boolean(data.featured),
      coverImage: data.coverImage || '',
      screenshots: Array.isArray(data.screenshots) ? data.screenshots : [],
      liveUrl: data.liveUrl,
      githubUrl: data.githubUrl,
      summary: data.summary || '',
      contentMarkdown: content,
      memoryCardColor: data.memoryCardColor || '#000080',
    };
  });
}
