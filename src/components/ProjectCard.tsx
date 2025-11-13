export default function ProjectCard({
  title,
  tech,
  desc,
}: {
  title: string;
  tech: string;
  desc: string;
}) {
  return (
    <div className="bg-black/20 p-5 rounded-xl border border-white/10 shadow-md hover:scale-[1.02] transition-transform">

      <h3 className="text-xl font-bold text-accent">{title}</h3>

      <p className="text-gray-300 mt-2 leading-relaxed">{desc}</p>

      <p className="text-gray-400 mt-3 text-sm font-medium">
        Tech: <span className="text-gray-200">{tech}</span>
      </p>

    </div>
  );
}
