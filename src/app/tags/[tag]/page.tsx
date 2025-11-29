import { loadStartups } from "../../../lib/server/loadStartups";
import Link from "next/link";

export async function generateStaticParams() {
  const startups = loadStartups();
  const tags = new Set<string>();

  startups.forEach((s) => s.tags.forEach((t) => tags.add(t)));

  return Array.from(tags).map((tag) => ({ tag }));
}

export default function TagPage({ params }: any) {
  const startups = loadStartups();
  const list = startups.filter((s) => s.tags.includes(params.tag));

  return (
    <div>
      <h1 className="text-2xl font-bold">Tag: #{params.tag}</h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
        {list.map((s) => (
          <Link
            key={s.slug}
            href={`/startups/${s.slug}`}
            className="card"
          >
            <div className="flex items-center gap-3">
              <img src={s.logo} className="w-12 h-12 object-contain rounded" />

              <div>
                <div className="font-semibold">{s.name}</div>

                <div className="text-xs text-slate-500">
                  {s.sector} · ${s.funding_usd?.toLocaleString() ?? "0"}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
