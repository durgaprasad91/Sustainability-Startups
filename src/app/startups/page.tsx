import StartupsList from "../startups/StartupsList";
import BackButton from "../../components/ui/BackButton";
import { loadStartups } from "../../lib/server/loadStartups";

export const metadata = { title: "Startups — Sustainability Directory" };

export default function StartupsPage() {
  const startups = loadStartups();

  return (
    <div className="space-y-1">
      <BackButton href="/" label="Back" />
      <StartupsList initialItems={startups} />
    </div>
  );
}
