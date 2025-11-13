import Link from "next/link";
import { useRouter } from "next/router";

export default function Header() {
  const r = useRouter();

  const navClass = (href: string) =>
    `px-3 py-2 rounded-md font-medium ${r.pathname === href ? "text-accent" : "text-gray-300"}`;

  return (
    <header className="flex items-center justify-between py-6">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-md bg-gradient-to-br from-primary to-accent flex items-center justify-center text-black font-bold">
          RK
        </div>
        <div className="text-lg font-bold">Rakesh Kumar Panda</div>
      </div>

      <nav className="hidden md:flex items-center gap-2">
        <Link href="/" className={navClass("/")}>Home</Link>
        <Link href="/about" className={navClass("/about")}>About</Link>
        <Link href="/skills" className={navClass("/skills")}>Skills</Link>
        <Link href="/projects" className={navClass("/projects")}>Projects</Link>
        <Link href="/contact" className={navClass("/contact")}>Contact</Link>
      </nav>
    </header>
  );
}
