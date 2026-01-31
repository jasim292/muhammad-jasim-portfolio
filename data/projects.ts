export type Project = {
  slug: string;
  title: string;
  year: string;
  summary: string;
  tags: string[];
  highlights: string[];
  links: {
    github?: string;
    liveDemo?: string;
    notebook?: string; // for colab
  };
};

export const projects: Project[] = [
  {
    slug: "jumofit",
    title: "JumoFit — Fitness + Platform Web App",
    year: "2026",
    summary:
      "A modern web experience built with a scalable structure and polished UI. Deployed on Vercel.",
    tags: ["Next.js", "UI/UX", "Vercel", "Full-Stack"],
    highlights: [
      "Deployed live on Vercel",
      "Clean, modern UI foundation",
      "Structured for growth (features, pages, and future integrations)",
    ],
    links: {
      github: "https://github.com/jasim292/jumofit",
      liveDemo: "https://jumofit-git-main-jasims-projects-76b08f8b.vercel.app",
    },
  },
  {
    slug: "jumosync",
    title: "JumoSync — Live Interview Platform",
    year: "2026",
    summary:
      "A live interview platform concept with a production-style repo setup and clear structure.",
    tags: ["Web App", "Platform", "Real-Time (planned)", "Full-Stack"],
    highlights: [
      "Interview-platform product direction",
      "Repo structured for real feature development",
      "Expandable into real-time sessions and dashboards",
    ],
    links: {
    github: "https://github.com/jasim292/jumosync",
    liveDemo: "https://jumosync-git-main-jasims-projects-76b08f8b.vercel.app",
        },

  },
  {
    slug: "credit-card-fraud-detection",
    title: "Credit Card Fraud Detection — Machine Learning",
    year: "2025",
    summary:
      "Machine learning project focused on imbalanced classification, evaluation metrics, and practical fraud detection workflow.",
    tags: ["Machine Learning", "Imbalanced Data", "Evaluation", "Colab"],
    highlights: [
      "Focus on fraud detection workflow and evaluation",
      "Notebook-based experimentation for reproducibility",
      "A practical applied ML project with real constraints",
    ],
    links: {
      notebook:
        "https://colab.research.google.com/drive/1EdAIDPwGgQDjclg4YvINi_C05Fu4Il_e?usp=sharing",
    },
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug);
}
