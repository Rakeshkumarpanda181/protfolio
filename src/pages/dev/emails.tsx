import fs from "fs";
import path from "path";
import type { GetServerSideProps } from "next";

export default function Emails({ entries }: { entries: string[] }) {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Dev: Saved Emails</h1>
      {entries.length === 0 ? (
        <p>No saved emails found in <code>tmp/emails.log</code>.</p>
      ) : (
        <ul className="space-y-2">
          {entries.map((e, i) => (
            <li key={i} className="p-3 bg-gray-800 rounded">
              <pre className="whitespace-pre-wrap text-sm">{e}</pre>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  // Only allow this page in development
  if (process.env.NODE_ENV !== "development") {
    return { notFound: true };
  }

  const logPath = path.join(process.cwd(), "tmp", "emails.log");
  let entries: string[] = [];
  try {
    if (fs.existsSync(logPath)) {
      const raw = fs.readFileSync(logPath, "utf8");
      entries = raw
        .split(/\r?\n/)
        .filter(Boolean)
        .reverse();
    }
  } catch (e) {
    entries = [`Failed to read log: ${String(e)}`];
  }

  return { props: { entries } };
};
