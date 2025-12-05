import { loadStartups } from "../../../lib/server/loadStartups";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import StartupDetailHeader from "../StartupDetailHeader";
import StartupStats from "../StartupStats";
import StartupRelated from "../StartupRelated";
import { Startup, DetailPageProps } from "../../../types/startup";

export async function generateStaticParams() {
  const startups = loadStartups();
  return startups.map(s => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: DetailPageProps) {
  const startups = loadStartups();
  const startup = startups.find(s => s.slug === params.slug);
  if (!startup) return { title: "Not found" };
  return { title: `${startup.name} — ${startup.sector}`, description: startup.description || "" };
}

export default function StartupDetail({ params,searchParams }: DetailPageProps) {
  const startups = loadStartups();
  const startup = startups.find(s => s.slug === params.slug) as Startup | undefined;
  if (!startup) return <p>Not found</p>;
  const related = startups.filter(s => s.sector === startup.sector && s.slug !== startup.slug).slice(0,4);

  const routeMap: Record<string, string> = {
    "top-funded": "/top-funded",
    "startups": "/startups",
    "tag": `/tags/${searchParams.tag ?? ""}`,
  };

  const backHref = routeMap[searchParams.from || ""] ?? "/startups";

  return (
    <article className="max-w-4xl mx-auto space-y-6">
      <Link href={backHref} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/40 dark:bg-white/10 border border-slate-300/40 dark:border-white/20 backdrop-blur text-sm shadow hover:bg-slate-200/70 dark:hover:bg-slate-800/40">
        <ArrowLeft size={16} /> Back
      </Link>

      <StartupDetailHeader startup={startup} />
      <StartupStats startup={startup} />
      <StartupRelated related={related} />
    </article>
  );
}
