import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/lib/case-studies";
import Metric from "@/components/Metric";
import Tag from "@/components/Tag";

// Outcome first: the metric leads, then who it was for, then the story.
// Rows sit directly on the page, separated by black rules.
export default function CaseStudyCard({ caseStudy }: { caseStudy: CaseStudy }) {
  const { slug, frontmatter } = caseStudy;

  return (
    <Link
      href={`/work/${slug}`}
      className="group grid gap-6 border-t border-ink py-10 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:py-14"
    >
      <div className="flex flex-col gap-4">
        <span className="eyebrow">{frontmatter.client}</span>
        {frontmatter.metric && (
          <Metric className="text-metric text-detail">{frontmatter.metric}</Metric>
        )}
      </div>

      <div className="flex items-start justify-between gap-8">
        <div className="flex flex-col gap-4">
          <h3 className="text-xl font-medium leading-snug text-ink underline decoration-transparent decoration-1 underline-offset-4 transition-colors duration-150 [font-family:var(--font-sans)] group-hover:decoration-detail">
            {frontmatter.title}
          </h3>
          <p className="max-w-xl text-ink-muted">{frontmatter.summary}</p>

          {frontmatter.tags && frontmatter.tags.length > 0 && (
            <div className="flex flex-wrap gap-x-5 gap-y-1">
              {frontmatter.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
          )}
        </div>

        {frontmatter.thumbnail && (
          <div className="relative hidden h-28 w-40 flex-shrink-0 overflow-hidden sm:block">
            <Image src={frontmatter.thumbnail} alt="" fill sizes="160px" className="object-cover" />
          </div>
        )}
      </div>
    </Link>
  );
}
