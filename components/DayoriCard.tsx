import Link from "next/link";
import ArticleNewBadge from "@/components/ArticleNewBadge";
import {
  DayoriItem,
  extractFirstImageUrl,
  getDayoriThumbnailUrl,
} from "@/lib/microcms";
import {
  formatJaDate,
  isPublishedWithinDays,
  RECENT_PUBLISH_DAYS,
} from "@/lib/date";

type Props = {
  item: DayoriItem;
  titleTag?: "h2" | "h3";
};

export default function DayoriCard({ item, titleTag = "h2" }: Props) {
  const firstImageUrl = extractFirstImageUrl(item.body);
  const thumbnailUrl = firstImageUrl
    ? getDayoriThumbnailUrl(firstImageUrl, 640, 400)
    : null;
  const showNew = isPublishedWithinDays(item.publishedAt, RECENT_PUBLISH_DAYS);
  const TitleTag = titleTag;

  return (
    <Link
      href={`/dayori/${item.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#e8d46a]/40 bg-white shadow-sm transition hover:border-[#c2185b]/40 hover:shadow-md"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-[#fce4ec]/65 via-[#fefdfb] to-[#f5e6a6]/45">
        {thumbnailUrl ? (
          <img
            src={thumbnailUrl}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <img
              src="/images/十文字総合開発_ロゴだけ.svg"
              alt=""
              className="h-20 w-auto opacity-45 transition duration-300 group-hover:scale-105"
            />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <time
            className="text-xs font-medium text-[#c2185b]"
            dateTime={item.publishedAt ?? ""}
          >
            {formatJaDate(item.publishedAt)}
          </time>
          {showNew ? <ArticleNewBadge /> : null}
        </div>
        <TitleTag className="line-clamp-2 min-h-[2.75rem] text-sm font-bold leading-relaxed text-[#333] sm:text-base">
          {item.title}
        </TitleTag>
      </div>
    </Link>
  );
}
