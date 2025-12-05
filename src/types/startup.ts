export type Startup = {
  id: string;
  name: string;
  slug: string;
  logo: string;
  sector: string;
  funding_usd?: number;
  stage?: string;
  hq?: string;
  description?: string;
  tags: string[];
  founded_year?: number;
  impact_score?: number;
  website?: string;
};

// [slug]/page.tsx
export type DetailPageProps = {
  params: { slug: string };
  searchParams: { from?: string; tag?: string };
};
