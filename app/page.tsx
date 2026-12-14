import Image from "next/image";
import ProjectCard from "@/app/components/ProjectCard";

const skills = [
  { name: "HTML", color: "text-badge-1" },
  { name: "CSS", color: "text-badge-2" },
  { name: "Tailwind CSS", color: "text-badge-3" },
  { name: "JavaScript", color: "text-badge-4" },
  { name: "React", color: "text-badge-5" },
  { name: "Next.js", color: "text-badge-1" },
  { name: "GitHub", color: "text-badge-2" },
  { name: "VS Code", color: "text-badge-3" },
  { name: "Figma", color: "text-badge-4" },
  { name: "API", color: "text-badge-5" },
  { name: "TypeScript", color: "text-badge-1" },
  { name: "ESLint", color: "text-badge-2" },
  { name: "Vercel", color: "text-badge-3" },
  { name: "E2E Testing", color: "text-badge-4" },
  { name: "Node.js", color: "text-badge-5" },
  { name: "REST API", color: "text-badge-1" },
];

export default function Home() {
  return (
    <main>
      <section
        id="about"
        className="relative flex min-h-screen snap-start flex-col items-center justify-start gap-12 px-6 pt-40 pb-20 text-center md:flex-row md:justify-center md:py-20 md:text-left"
      >
        <div className="w-full max-w-xl">
          <p className="text-accent mb-3 text-sm tracking-widest uppercase">
            Welcome to my portfolio
          </p>
          <h1 className="mb-3 text-4xl font-bold sm:text-5xl">
            Hi, I&apos;m Emilie Fosmo
          </h1>
          <h2 className="text-accent mb-6 text-2xl font-semibold">
            Frontend Developer
          </h2>
          <p className="text-text/75 mb-8 leading-8">
            Frontend development student with a background in nursing and a
            strong interest in technology and digital solutions. I enjoy
            exploring new technologies, learning new skills and creating
            intuitive, user-friendly experiences. I&apos;m curious about
            different areas of development and always eager to take on new
            challenges.
          </p>
          <a
            href="mailto:emilie.fosmo@hotmail.com"
            className="bg-accent text-background inline-block rounded-lg px-6 py-3 font-medium no-underline transition hover:-translate-y-1 hover:brightness-110"
          >
            Contact me
          </a>
        </div>
        <div className="w-full max-w-xs md:max-w-sm">
          <Image
            src="/portfolio-bilde-2.png"
            alt="Portrait of Emilie Fosmo"
            width={400}
            height={500}
            className="h-auto w-full rounded-xl object-cover shadow-xl"
          />
        </div>
        <a
          href="#skills"
          aria-label="Scroll to skills"
          className="text-accent absolute bottom-8 left-1/2 -translate-x-1/2 text-3xl no-underline transition hover:translate-y-1"
        >
          <i className="fa-solid fa-arrow-down" aria-hidden="true"></i>
        </a>
      </section>
      <section
        id="skills"
        className="relative flex min-h-screen snap-start flex-col justify-center px-6 py-20"
      >
        <div className="mx-auto w-full max-w-6xl">
          <h2 className="mb-12 text-center text-3xl font-bold sm:text-4xl">
            Skills
          </h2>
          <ul className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {skills.map((skill) => (
              <li
                key={skill.name}
                className={`bg-card rounded-lg border border-white/10 p-6 text-center font-medium transition hover:-translate-y-1 ${skill.color}`}
              >
                {skill.name}
              </li>
            ))}
          </ul>
        </div>
        <a
          href="#projects"
          aria-label="Scroll to projects"
          className="text-accent absolute bottom-8 left-1/2 -translate-x-1/2 text-3xl no-underline transition hover:translate-y-1"
        >
          <i className="fa-solid fa-arrow-down" aria-hidden="true"></i>
        </a>
      </section>
      <section
        id="projects"
        className="relative flex min-h-screen snap-start flex-col justify-center px-6 py-20"
      >
        <div className="mx-auto w-full max-w-6xl">
          <h2 className="mb-12 text-center text-3xl font-bold sm:text-4xl">
            Projects
          </h2>
          <div className="grid grid-cols-1 justify-items-center gap-8 md:grid-cols-2 xl:grid-cols-3">
            <ProjectCard
              href="/projects/css-frameworks"
              image="/css-frameworks-img-2.png"
              imageAlt="Screenshot of CSS frameworks project"
              course="CSS Frameworks"
              title="Connecta Social Media"
              teaser="A social media app with a login, feed and profile built with a focus on Tailwind CSS."
              tags={["Tailwind CSS", "HTML", "JavaScript"]}
            />
            <ProjectCard
              href="/projects/js-frameworks"
              image="/js-frameworks-img-2.png"
              imageAlt="Screenshot of JS frameworks project"
              course="JS Frameworks"
              title="E & T Online Shop"
              teaser="An online shop where you can browse products, built with focus on JS frameworks."
              tags={[
                "TypeScript",
                "JavaScript",
                "Tailwind CSS",
                "React",
                "Next.js",
              ]}
            />
            <ProjectCard
              href="/projects/semester-project-2"
              image="/semester-project-img.jpg"
              imageAlt="Screenshot of semester project 2"
              course="Semester Project 2"
              title="Valora House Auction Site"
              teaser="An auction site where users can create listings and place bids."
              tags={["JavaScript", "HTML", "Tailwind CSS"]}
            />
          </div>
        </div>
        <a
          href="#contact"
          aria-label="Scroll to contact"
          className="text-accent absolute bottom-8 left-1/2 -translate-x-1/2 text-3xl no-underline transition hover:translate-y-1"
        >
          <i className="fa-solid fa-arrow-down" aria-hidden="true"></i>
        </a>
      </section>
      <section
        id="contact"
        className="relative flex min-h-screen snap-start flex-col justify-center px-6 py-20"
      >
        <div className="mx-auto w-full max-w-3xl">
          <h2 className="mb-12 text-center text-3xl font-bold sm:text-4xl">
            Contact Me
          </h2>
          <div className="grid w-full gap-6 sm:grid-cols-2">
            <div className="bg-card flex flex-col items-center justify-center rounded-xl border border-white/10 p-8 text-center shadow-lg">
              <Image
                src="/portfolio-bilde-2.png"
                alt=""
                width={112}
                height={112}
                className="border-accent mb-5 h-28 w-28 rounded-full border-2 object-cover"
              />
              <ul className="text-text/80 space-y-4 text-sm">
                <li>
                  <i
                    className="fa-regular fa-address-card text-accent mr-2"
                    aria-hidden="true"
                  ></i>
                  Emilie Sofie Fosmo
                </li>
                <li>
                  <i
                    className="fa-regular fa-envelope text-accent mr-2"
                    aria-hidden="true"
                  ></i>
                  <a
                    href="mailto:emilie.fosmo@hotmail.com"
                    className="text-text hover:text-accent break-all no-underline"
                  >
                    emilie.fosmo@hotmail.com
                  </a>
                </li>
                <li>
                  <i
                    className="fa-solid fa-location-dot text-accent mr-2"
                    aria-hidden="true"
                  ></i>
                  Asker, Norway
                </li>
              </ul>
            </div>
            <div className="bg-card flex flex-col items-center justify-center rounded-xl border border-white/10 p-8 text-center shadow-lg">
              <h3 className="mb-5 text-center text-xl font-semibold sm:text-left">
                Links
              </h3>
              <ul className="text-text/80 space-y-4 text-sm">
                <li>
                  <i
                    className="fa-brands fa-github text-accent mr-2"
                    aria-hidden="true"
                  ></i>
                  <a
                    href="https://github.com/emifos"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text hover:text-accent no-underline"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <i
                    className="fa-brands fa-linkedin text-accent mr-2"
                    aria-hidden="true"
                  ></i>
                  <a
                    href="https://www.linkedin.com/in/emilie-sofie-fosmo-1b9bb1228/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text hover:text-accent no-underline"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <i
                    className="fa-solid fa-file text-accent mr-2"
                    aria-hidden="true"
                  ></i>
                  <a
                    href="/CV-Emilie.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text hover:text-accent no-underline"
                  >
                    Download CV
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <a
          href="#about"
          aria-label="Back to top"
          className="text-accent absolute bottom-8 left-1/2 -translate-x-1/2 text-3xl no-underline transition hover:-translate-y-1"
        >
          <i className="fa-solid fa-arrow-up" aria-hidden="true"></i>
        </a>
      </section>
    </main>
  );
}
