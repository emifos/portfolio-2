import ProjectArticle from "@/app/components/ProjectArticle";

export default function JsFrameworksPage() {
  return (
    <ProjectArticle
      title="E & T Online Shop"
      course="JS Frameworks"
      images={[
        {
          src: "/js-feed.png",
          alt: "E & T feed page",
          caption: "Feed page",
        },
        {
          src: "/js-cart.png",
          alt: "E & T cart page",
          caption: "Cart page",
        },
        {
          src: "/js-contactform.png",
          alt: "E & T contact page",
          caption: "Contact page",
        },
      ]}
      tags={["TypeScript", "React", "Next.js", "Tailwind CSS", "JavaScript"]}
      liveUrl="https://javascript-frameworks-seven.vercel.app/"
      githubUrl="https://github.com/Theanordhoy/javascript-frameworks/blob/main/README.md"
      description="E & T is an online shop built as part of the JavaScript Frameworks course at Noroff. The project is built with Next.js and React, written in TypeScript and styled with Tailwind CSS. Users can browse and search for products, view product details, and add or remove items from the cart. The project also includes a checkout flow and a contact form with validation. The focus was on building reusable components, managing state and working with data in a modern JavaScript framework."
    />
  );
}
