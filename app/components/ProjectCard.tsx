import Link from "next/link";
import Image from "next/image";

type ProjectCardProps = {
  href: string;
  image: string;
  imageAlt: string;
  course: string;
  title: string;
  teaser: string;
  tags: string[];
};

export default function ProjectCard({
  href,
  image,
  imageAlt,
  course,
  title,
  teaser,
  tags,
}: ProjectCardProps) {
  return (
    <Link
      href={href}
      className="group bg-card block w-full max-w-sm overflow-hidden rounded-xl border border-white/10 transition hover:-translate-y-1 hover:shadow-xl"
    >
      <article>
        <div className="relative">
          <Image
            src={image}
            alt={imageAlt}
            width={600}
            height={400}
            className="h-56 w-full object-cover"
          />
          <ul className="absolute bottom-3 left-3 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li key={tag} className="rounded bg-black/80 px-3 py-1 text-xs">
                {tag}
              </li>
            ))}
          </ul>
        </div>
        <div className="p-6">
          <p className="text-accent text-sm pb-1">{course}</p>
          <h3 className="mb-3 text-xl font-semibold">{title}</h3>
          <p className="text-text/75 mb-4 line-clamp-2 text-sm leading-6">
            {teaser}
          </p>
          <span className="bg-accent text-background inline-block rounded-lg px-4 py-2 text-sm font-medium no-underline transition group-hover:-translate-y-1 group-hover:brightness-110">
            Read more
          </span>
        </div>
      </article>
    </Link>
  );
}
