import { createFileRoute } from "@tanstack/react-router";
import { Hero, PortfolioShell } from "@/components/portfolio/shell";
import {
  About,
  Achievements,
  Certifications,
  Contact,
  Education,
  Experience,
  Exploring,
  Skills,
} from "@/components/portfolio/sections";
import { Projects } from "@/components/portfolio/projects";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Akshay Sudam Pawar | Python Developer & AI Enthusiast" },
      {
        name: "description",
        content:
          "Explore the portfolio of Akshay Sudam Pawar, a Computer Science Engineering graduate focused on Python development, Artificial Intelligence, Machine Learning, and innovative software solutions.",
      },
      { property: "og:title", content: "Akshay Sudam Pawar | Python Developer & AI Enthusiast" },
      {
        property: "og:description",
        content:
          "Python, AI, and purposeful software. Explore Akshay's projects, internship experience, technical skills, and engineering journey.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <PortfolioShell>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Certifications />
      <Education />
      <Achievements />
      <Exploring />
      <Contact />
    </PortfolioShell>
  );
}
