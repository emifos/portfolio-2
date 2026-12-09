import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-background sticky top-0 z-50">
      <div className="relative mx-auto flex items-center justify-between px-6 py-5">
        <Link
          href="/"
          className="text-text text-2xl font-semibold no-underline"
        >
          Emilie<span className="text-accent">.</span>
        </Link>

        <nav className="hidden gap-8 md:flex" aria-label="Main navigation">
          <Link
            href="/#about"
            className="hover:text-accent no-underline transition hover:scale-110"
          >
            About me
          </Link>
          <Link
            href="/#skills"
            className="hover:text-accent no-underline transition hover:scale-110"
          >
            Skills
          </Link>
          <Link
            href="/#projects"
            className="hover:text-accent no-underline transition hover:scale-110"
          >
            Projects
          </Link>
          <Link
            href="/#contact"
            className="hover:text-accent no-underline transition hover:scale-110"
          >
            Contact
          </Link>
        </nav>
        <details className="absolute inset-0 md:hidden">
          <summary className="text-accent absolute top-5 right-6 cursor-pointer list-none text-lg font-bold">
            Explore
          </summary>
          <nav className="bg-background/75 absolute top-full right-0 left-0 flex flex-col items-end gap-4 px-6 pb-4 shadow-lg backdrop-blur-md">
            <Link
              href="/#about"
              className="text-text hover:text-accent no-underline"
            >
              About me
            </Link>
            <Link
              href="/#skills"
              className="text-text hover:text-accent no-underline"
            >
              Skills
            </Link>
            <Link
              href="/#projects"
              className="text-text hover:text-accent no-underline"
            >
              Projects
            </Link>
            <Link
              href="/#contact"
              className="text-text hover:text-accent no-underline"
            >
              Contact
            </Link>
          </nav>
        </details>
      </div>
    </header>
  );
}
