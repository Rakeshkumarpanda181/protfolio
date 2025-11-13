export default function Section({
  title,
  children,
}: {
  title: string;
  children: any;
}) {
  return (
    <section className="bg-black/20 p-6 rounded-xl border border-white/10 shadow-lg mb-10">
      <h2 className="text-2xl font-semibold text-accent mb-4">{title}</h2>
      <div>{children}</div>
    </section>
  );
}
