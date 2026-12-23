import { ImageResponse } from "next/og";
import { getCaseStudy, getCaseStudySlugs } from "@/lib/case-studies";
import { WithArrows, Eyebrow, OG_COLORS, OG_CONTENT_TYPE, OG_SIZE, OgFooter, loadOgFonts } from "@/lib/og";

// Social preview for each case study: the headline result, big, so the
// number does the selling when the link is shared on LinkedIn.
// One image per case study is generated at build time.

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = "Case study by Maria Sanchez Otero";

export function generateStaticParams() {
  return getCaseStudySlugs().map((slug) => ({ slug }));
}

export default async function CaseStudyOgImage({ params }: { params: { slug: string } }) {
  const fonts = await loadOgFonts();
  const { frontmatter } = getCaseStudy(params.slug);
  const title = frontmatter.title;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: OG_COLORS.canvas,
          padding: "64px 72px",
        }}
      >
        <Eyebrow>{`Case study · ${frontmatter.category}`}</Eyebrow>

        {frontmatter.metric && (
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              marginTop: 36,
              fontFamily: "Display",
              fontSize: frontmatter.metric.length > 28 ? 52 : 84,
              color: OG_COLORS.detail,
            }}
          >
            <WithArrows
              text={frontmatter.metric}
              size={frontmatter.metric.length > 28 ? 52 : 84}
              color={OG_COLORS.detail}
            />
          </div>
        )}

        <div
          style={{
            display: "flex",
            marginTop: 32,
            marginBottom: "auto",
            fontFamily: "Sans",
            fontSize: title.length > 48 ? 40 : 46,
            lineHeight: 1.2,
            color: OG_COLORS.ink,
            maxWidth: 1056,
          }}
        >
          {title}
        </div>

        <OgFooter right={frontmatter.client} />
      </div>
    ),
    { ...size, fonts }
  );
}
