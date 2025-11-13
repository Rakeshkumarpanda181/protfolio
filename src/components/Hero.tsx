import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <div className="grid md:grid-cols-2 gap-10 items-center py-10">
      <div>
        <p className="text-sm text-gray-400 mb-2">Hello, I'm</p>

        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
          <span className="block">Rakesh Kumar Panda</span>
          <span className="block text-accent text-2xl md:text-3xl mt-3">
            AI • Machine Learning • Computer Vision
          </span>
        </h1>

        <p className="text-gray-300 mt-4 text-lg max-w-xl">
          Passionate about building real-world ML applications, data pipelines,
          and AI-driven solutions. Focused on Deep Learning and Computer Vision.
        </p>

        <div className="mt-6 flex gap-4 flex-wrap">
          <Link href="/projects" className="px-5 py-3 bg-accent text-black rounded-lg font-semibold shadow-lg">
            View Projects
          </Link>

          <a
            href="/resume.pdf"
            download
            className="px-5 py-3 border border-accent rounded-lg text-gray-200 hover:bg-accent hover:text-black transition"
          >
            Download Resume
          </a>
        </div>
      </div>

      <div className="flex justify-center">
        <div className="w-72 h-72 md:w-80 md:h-80 rounded-xl overflow-hidden shadow-xl border border-white/10">
          <Image
            src="/profile.jpg"
            alt="Rakesh Profile"
            width={500}
            height={500}
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}
