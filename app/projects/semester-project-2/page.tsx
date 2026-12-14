import ProjectArticle from "@/app/components/ProjectArticle";

export default function SemesterProjectPage() {
  return (
    <ProjectArticle
      title="Valora House Auction Site"
      course="Semester Project 2"
      images={[
        {
          src: "/semester-project-feed.png",
          alt: "Valora house feed page",
          caption: "Feed page",
        },
        {
          src: "/semester-project-create.png",
          alt: "Valora house create listing",
          caption: "Create listing page",
        },
        {
          src: "/semester-project-profile.png",
          alt: "Valora house profile page",
          caption: "Profile page",
        },
      ]}
      tags={["HTML", "JavaScript", "Tailwind CSS"]}
      liveUrl="https://emifos.github.io/Semester-Project-2/"
      githubUrl="https://github.com/emifos/Semester-Project-2/blob/main/README.md"
      description="This project is a student-only auction web application developed as a part of the Noroff Frontend Development Semester Project 2. The application is built with HTML, Tailwind CSS and Vanilla JavaScript, and uses the Noroff Auction API for data and authentication.  The application allows registered users to create auction listings, place bids using virtual credits, and manage their profiles. Visitors can browse, search, and view listings without logging in."
    />
  );
}
