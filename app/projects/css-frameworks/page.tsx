import ProjectArticle from "@/app/components/ProjectArticle";

export default function CssFrameworksPage() {
  return (
    <ProjectArticle
      title="Connecta Social Media Application"
      course="CSS Frameworks"
      images={[
        {
          src: "/login-css-1.png",
          alt: "Connecta login page",
          caption: "Login page",
        },
        {
          src: "/feed-css.png",
          alt: "Connecta feed page",
          caption: "Feed page",
        },
        {
          src: "/profile-css.png",
          alt: "Connecta profile page",
          caption: "Profile page",
        },
      ]}
      tags={["Tailwind CSS", "HTML", "JavaScript"]}
      liveUrl="https://emifos.github.io/ca-frameworks/"
      githubUrl="https://github.com/emifos/ca-frameworks/blob/main/readme.md"
      description="Connecta is a front-end social media application built as part of the CSS Frameworks course at Noroff. The main focus was design and layout using Tailwind CSS, with semantic HTML as the foundation and a small amount of JavaScript for the mobile menu and filter modal.
      The application has three pages: a login page, a feed and a profile page. All pages are built mobile-first and adapt to larger screens with Tailwind's responsive utilities. Since the focus was on the front-end, the project does not connect to an API or back-end."
    />
  );
}
