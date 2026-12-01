import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyLayout } from "@/components/shared/case-study-layout";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return PORTFOLIO_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PORTFOLIO_PROJECTS.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Project Case Study",
    };
  }

  const canonicalUrl = `https://www.hanva.in/portfolio/${project.slug}/`;
  const title = `${project.name} Case Study — ${project.categoryFilter} Website & SEO`;

  return {
    title,
    description: project.shortDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonicalUrl,
      siteName: "Hanva Technologies",
      title: `${title} | Hanva Technologies`,
      description: project.shortDescription,
      images: [
        {
          url: project.screenshots?.desktop
            ? `https://www.hanva.in${project.screenshots.desktop}`
            : "https://www.hanva.in/og-image.png",
          width: 1440,
          height: 900,
          alt: `${project.name} website project preview`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Hanva Technologies`,
      description: project.shortDescription,
      images: [
        project.screenshots?.desktop
          ? `https://www.hanva.in${project.screenshots.desktop}`
          : "https://www.hanva.in/og-image.png",
      ],
    },
  };
}

export default async function PortfolioCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PORTFOLIO_PROJECTS.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return <CaseStudyLayout project={project} />;
}
