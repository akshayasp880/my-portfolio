import { describe, expect, it } from "vitest";
import { credentials, education, profile, projects, skillGroups } from "./portfolio";

describe("Portfolio accuracy", () => {
  it("uses the supplied resume PDF", () => {
    expect(profile.resume).toBe("/resume.pdf");
  });
  it("keeps the confirmed engineering result", () => {
    expect(education.find((item) => item.title === "Bachelor of Engineering")?.percentage).toBe(
      "75.52%",
    );
  });
  it("keeps Jarvis in progress", () => {
    expect(projects.find((item) => item.id === "jarvis")?.status).toBe("In Progress");
  });
  it("keeps the climate concept in progress", () => {
    expect(projects.find((item) => item.id === "climate")?.status).toBe("In Progress");
  });
  it("does not invent project repository or deployment links", () => {
    expect(projects.map((item) => [item.github, item.demo])).toEqual([
      [null, null],
      [null, null],
      [null, null],
      [null, null],
    ]);
  });
  it("does not publish unverified additional credentials", () => {
    expect(credentials.filter((item) => !item.verified).map((item) => item.title)).toEqual([
      "Deloitte Data Analytics",
      "Deloitte Cyber Job Simulation",
      "Advanced Excel / Masters in Advanced Excel",
      "Personality Development",
      "Capgemini — exact credential pending",
    ]);
  });
  it("uses only the approved established technical skills", () => {
    expect(skillGroups.flatMap((group) => group.skills).toSorted()).toEqual(
      [
        "Python",
        "Java",
        "JavaScript",
        "HTML5",
        "CSS3",
        "Spring",
        "Spring Boot",
        "JDBC",
        "Hibernate",
        "REST APIs",
        "SQL",
        "Object-Oriented Programming (OOP)",
        "Data Structures and Algorithms",
        "Operating Systems",
        "Computer Networks",
        "SDLC",
        "Requirement Analysis",
        "Application Development",
        "Debugging",
        "Code Optimization",
        "Agile Methodologies",
        "Git",
        "GitHub",
        "Eclipse IDE",
        "Visual Studio Code",
        "Maven",
        "Postman",
        "Computer Vision",
        "OpenCV",
        "MediaPipe",
        "Natural Language Processing",
        "Gemini API",
        "Prompt Engineering",
      ].toSorted(),
    );
  });
});
