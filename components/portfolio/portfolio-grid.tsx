"use client";

import * as React from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  PORTFOLIO_FILTER_CATEGORIES,
  PORTFOLIO_PROJECTS,
  UPCOMING_REAL_ESTATE_PROJECT,
  type PortfolioCategoryFilter,
} from "@/lib/portfolio-data";
import { ArrowRight, Building2, Clock, ExternalLink, Globe, Monitor } from "lucide-react";

export function PortfolioGrid() {
  const [selectedCategory, setSelectedCategory] = React.useState<PortfolioCategoryFilter>("All Projects");

  const filteredProjects = React.useMemo(() => {
    if (selectedCategory === "All Projects") return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((project) => project.categoryFilter === selectedCategory);
  }, [selectedCategory]);

  const showUpcomingRealEstate =
    selectedCategory === "All Projects" || selectedCategory === "Real Estate";

  return (
    <div className="space-y-8">
      {/* Category Filters */}
      <div
        role="tablist"
        aria-label="Filter client portfolio by industry"
        className="flex flex-wrap items-center gap-2"
      >
        {PORTFOLIO_FILTER_CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all touch-target border ${
                isActive
                  ? "bg-slate-900 text-white border-slate-900 shadow-xs"
                  : "bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Portfolio Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <Card
            key={project.slug}
            className="border-slate-200 bg-white overflow-hidden flex flex-col justify-between hover:border-blue-300 hover:shadow-md transition-all"
          >
            <div>
              {/* Screenshot Frame */}
              <Link
                href={`/portfolio/${project.slug}/`}
                className="block relative aspect-[16/10] bg-slate-100 border-b border-slate-200 overflow-hidden group"
                aria-label={`View ${project.name} case study`}
              >
                {project.screenshots ? (
                  <img
                    src={project.screenshots.desktop}
                    alt={project.screenshots.desktopAlt}
                    width={1440}
                    height={900}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-slate-50 space-y-2">
                    <Monitor className="h-8 w-8 text-slate-400" aria-hidden="true" />
                    <div className="text-xs font-semibold text-slate-700">
                      {project.displayDomain}
                    </div>
                    <span className="text-[11px] text-slate-500">
                      Hosting Reactivation Pending
                    </span>
                  </div>
                )}
              </Link>

              <CardHeader className="p-5 pb-2 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="secondary" className="text-[11px]">
                    {project.categoryFilter}
                  </Badge>
                  <span className="text-[11px] font-mono text-slate-500">{project.displayDomain}</span>
                </div>
                <CardTitle className="text-lg font-bold text-slate-900">
                  <Link href={`/portfolio/${project.slug}/`} className="hover:text-blue-600 transition-colors">
                    {project.name}
                  </Link>
                </CardTitle>
                <p className="text-[11px] font-medium text-blue-700">{project.industryLabel}</p>
              </CardHeader>

              <CardContent className="px-5 pt-1 pb-4">
                <CardDescription className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {project.shortDescription}
                </CardDescription>
              </CardContent>
            </div>

            <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
              <Button asChild variant="primary" size="sm">
                <Link href={`/portfolio/${project.slug}/`}>
                  <span>Case Study</span>
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </Button>

              {project.liveStatus === "live" && project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-blue-600 py-1.5 px-2"
                >
                  <Globe className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                  <span>Live Site</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-1 text-[11px] text-amber-800 font-medium">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  <span>Hosting Paused</span>
                </span>
              )}
            </div>
          </Card>
        ))}

        {/* Project 8: Upcoming Real Estate Website (Not Inventing Domain or Broken Link) */}
        {showUpcomingRealEstate && (
          <Card className="border-dashed border-slate-300 bg-slate-50/70 flex flex-col justify-between">
            <div>
              <div className="aspect-[16/10] bg-slate-100 border-b border-dashed border-slate-300 flex flex-col items-center justify-center p-6 text-center space-y-2">
                <div className="h-10 w-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-600">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="text-xs font-semibold text-slate-700">
                  Pre-Launch Real Estate Platform
                </span>
                <span className="text-[11px] text-slate-500 max-w-[220px]">
                  Developed • Awaiting production domain launch &amp; client approval
                </span>
              </div>

              <CardHeader className="p-5 pb-2 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="outline" className="text-[11px] bg-white">
                    Real Estate
                  </Badge>
                  <span className="text-[11px] font-medium text-amber-800">Upcoming Case Study</span>
                </div>
                <CardTitle className="text-lg font-bold text-slate-900">
                  {UPCOMING_REAL_ESTATE_PROJECT.title}
                </CardTitle>
                <p className="text-[11px] font-medium text-slate-600">
                  {UPCOMING_REAL_ESTATE_PROJECT.statusLabel}
                </p>
              </CardHeader>

              <CardContent className="px-5 pt-1 pb-4">
                <CardDescription className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {UPCOMING_REAL_ESTATE_PROJECT.summary}
                </CardDescription>
              </CardContent>
            </div>

            <div className="px-5 pb-5 pt-3 border-t border-slate-200/70">
              <Link
                href="/company/contact/?product=website-development&industry=Real+Estate"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:underline"
              >
                <span>Enquire About Real Estate Websites</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
