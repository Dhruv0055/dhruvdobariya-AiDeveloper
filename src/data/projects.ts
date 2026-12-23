import type { Project } from "../types";
import { projects as source } from "../portfolio";

export const projects: Project[] = source.map(p => ({
  id: p.kind === "software" ? "qr-cafe-management" : p.slug,
  title: p.title,
  tagline: p.subtitle,
  category: p.kind === "website" ? "Web Applications" : p.kind === "software" ? "Custom Software" : "n8n Workflows",
  featured: p.featured,
  year: "",
  status: p.status,
  description: p.description,
  longDescription: p.overview,
  highlights: p.features,
  metrics: [p.challenge, p.solution],
  techStack: p.technologies,
  liveUrl: p.liveUrl,
  image: p.image ? "https://digitoraproducts.vercel.app" + p.image : undefined,
  accentColor: "#3B82F6"
}));
