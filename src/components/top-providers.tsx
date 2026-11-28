import Link from "next/link";
import { Tag } from "lucide-react";
import { ProviderCta } from "@/components/provider-cta";
import { RANKED_BRANDS } from "@/lib/dogfood/brands";

/**
 * Mid-article "Top 3 providers" block for breed guides (owner rule, 2026-11-28):
 * the overall top 3 from our ranking, each with an optional breed-specific line.
 * `notes` maps brand slug -> one sentence on why it fits this breed (data-backed).
 */
export function TopProviders({ title, notes = {} }: { title: string; notes?: Record<string, string> }) {
  const top = RANKED_BRANDS.slice(0, 3);
  return (
    <section aria-labelledby="top-providers" className="my-8 rounded-xl border border-[#F3E3A3] bg-[#FFFBEB] p-4 sm:p-5">
      <h2 id="top-providers" className="text-[19px] font-extrabold leading-snug text-[#191919] sm:text-[21px]">{title}</h2>
      <p className="mt-1 text-[13px] text-gray-600">
        Our overall top 3 from <Link href="/how-we-rank" className="font-semibold text-[#A16207] hover:underline">our ranking method</Link>. Scores are ours; offers are the brands&apos; own.
      </p>
      <ol className="mt-4 space-y-3">
        {top.map((b) => (
          <li key={b.slug} className="relative rounded-lg border border-gray-200 bg-white p-4 pl-12 shadow-sm">
            <span className="absolute left-3 top-4 flex h-7 w-7 items-center justify-center rounded-full bg-[#191919] text-[14px] font-bold text-white" aria-label={`Rank ${b.rank}`}>
              {b.rank}
            </span>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={b.logo} alt={`${b.name} logo`} width={110} height={30} className="h-[30px] w-auto max-w-[120px] object-contain" />
                  <span className="text-[15px] font-bold text-[#191919]">{b.score.toFixed(1)}<span className="text-[12px] font-semibold text-gray-500">/10 · {b.scoreLabel}</span></span>
                </div>
                <p className="mt-2 text-[14px] leading-snug text-gray-800">{notes[b.slug] ?? b.verdict}</p>
                <p className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-[#FEF3C7] px-2.5 py-1 text-[12.5px] font-bold text-[#713F12] ring-1 ring-inset ring-[#FDE68A]">
                  <Tag className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
                  {b.offer}
                </p>
              </div>
              <div className="flex shrink-0 flex-row items-center gap-3 sm:w-[150px] sm:flex-col sm:items-stretch">
                <ProviderCta
                  href={b.affiliateUrl}
                  providerName={b.name}
                  providerSlug={b.slug}
                  position={b.rank}
                  pageType="article"
                  sourceFlow="article_top3"
                  className="flex h-[42px] flex-1 items-center justify-center rounded-lg bg-[#A16207] px-4 sm:flex-none text-[15px] font-bold text-white transition-colors hover:bg-[#854D0E]"
                >
                  Visit Site
                </ProviderCta>
                <Link href={`/reviews/${b.slug}`} className="inline-block py-2 text-center text-[13px] font-semibold text-[#A16207] hover:underline">
                  Read review
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
