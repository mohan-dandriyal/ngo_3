import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";

import template from "@/app/data/template.json";
import CauseDetail from "@/app/components/cause/Causedetail";
import LoadingScreen from "@/app/components/ui/LoadingScreen";

import type { Cause, CauseDetails } from "@/app/types/template.type";

const data = template.siteContent.causes;
const extra = template.siteContent.causeDetails;

type PageProps = {
  params: Promise<{ slug: string }>;
};

const causes = data.causes as Cause[];

const detailsBySlug = extra.details as unknown as Record<
  string,
  CauseDetails
>;

export function generateStaticParams() {
  return causes.map((cause) => ({
    slug: cause.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const cause = causes.find((item) => item.slug === slug);

  if (!cause) {
    return {
      title: `Cause not found | ${data.meta.siteName}`,
    };
  }

  return {
    title: `${cause.title} | ${data.meta.siteName}`,
    description: cause.description,
    openGraph: {
      title: cause.title,
      description: cause.description,
      images: [cause.image],
    },
  };
}

async function CauseDetailContent({ params }: PageProps) {
  const { slug } = await params;

  const cause = causes.find((item) => item.slug === slug);

  if (!cause) {
    notFound();
  }

  const related = causes
    .filter((item) => item.slug !== cause.slug)
    .sort(
      (a, b) =>
        Number(b.category === cause.category) -
        Number(a.category === cause.category)
    )
    .slice(0, 3);

  return (
    <CauseDetail
      cause={cause}
      related={related}
      details={detailsBySlug[slug] ?? null}
      detailLabels={extra.labels}
      currencySymbol={data.hero.currencySymbol}
      breadcrumbRoot={data.hero.breadcrumb[1].label}
      labels={data.featured}
      grid={{
        eyebrow: data.grid.eyebrow,
        titleStart: (data.grid as any).relatedTitleStart || "Other ways to",
        titleAccent: (data.grid as any).relatedTitleAccent || "make a difference.",
        raisedLabel: data.grid.raisedLabel,
      }}
      cta={data.cta}
    />
  );
}

export default function CauseDetailPage({ params }: PageProps) {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <CauseDetailContent params={params} />
    </Suspense>
  );
}
