import Image from "next/image";
import CopyLinkButton from "@/app/components/CopyLinkButton";

type ProjectImage = {
  src: string;
  alt: string;
  caption: string;
};

type ProjectArticleProps = {
  course: string;
  title: string;
  images: ProjectImage[];
  tags: string[];
  liveUrl: string;
  githubUrl: string;
  description: string;
};

export default function ProjectArticle({
  course,
  title,
  images,
  tags,
  liveUrl,
  githubUrl,
  description,
}: ProjectArticleProps) {
  return (
    <main className="mx-auto max-w-5xl px-6 pt-28 pb-20">
      <article className="bg-card overflow-hidden rounded-xl border border-white/10 shadow-lg">
        <div className="mb-8 mt-8 text-center">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>

            <CopyLinkButton />
          </div>
          <p className="text-accent mt-3 text-sm">{course}</p>
        </div>
        <div className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-3">
          {images.map((image) => (
            <div key={image.src}>
              <Image
                src={image.src}
                alt={image.alt}
                width={600}
                height={400}
                className="h-78 w-full rounded-xl border border-white/10 object-cover object-top"
              />
              <p className="text-text/60 px-3 py-2 text-center text-xs">
                {image.caption}
              </p>
            </div>
          ))}
        </div>
        <div className="px-8 pt-4 pb-8">
          <h2 className="mb-3 text-xl font-semibold">About this project</h2>
          <p className="text-text/75 mb-8 text-sm leading-7">{description}</p>
          <div className="flex flex-wrap items-center justify-between gap-6 border-t border-white/10 pt-6">
            <ul className="mb-4 flex flex-wrap justify-center gap-2">
              {tags.map((tag) => (
                <li key={tag} className="rounded bg-black/80 px-3 py-1 text-xs">
                  {tag}
                </li>
              ))}
            </ul>
            <div className="mb-8 flex flex-wrap justify-center gap-3">
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent text-background inline-block rounded-lg px-4 py-2 text-sm font-medium no-underline transition hover:-translate-y-1 hover:brightness-110"
              >
                Live site
              </a>
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent text-background inline-block rounded-lg px-4 py-2 text-sm font-medium no-underline transition hover:-translate-y-1 hover:brightness-110"
              >
                README on Github
              </a>
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}
