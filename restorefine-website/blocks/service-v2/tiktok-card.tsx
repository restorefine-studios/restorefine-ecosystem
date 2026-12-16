"use client";

import { useState } from "react";
import { ArrowUpRight, Eye, Play } from "lucide-react";
import { formatViews, tiktokCoverSrc, type TikTokVideo } from "@/lib/tiktok-videos";

/**
 * One client TikTok: the video's cover with a play button, which swaps in
 * TikTok's embed player on click, then the client's name, view count and a link
 * out to the video. Shared by the Content page's rail and the CMS case studies.
 * The cover is served from this site, so visitors whose browser blocks TikTok
 * (Firefox strict or private, Brave, ad blockers) still see the video's picture,
 * and the player isn't loaded until someone asks for it.
 * `views` is null when TikTok's count couldn't be read; the pill is then left out.
 */
export function TikTokCard({ video: v, views }: { video: TikTokVideo; views: number | null }) {
  const [playing, setPlaying] = useState(false);
  const [coverFailed, setCoverFailed] = useState(false);
  return (
    <>
      <div className="relative aspect-[9/16] overflow-hidden rounded-[2rem] bg-zinc-950">
        {!coverFailed && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={tiktokCoverSrc(v)}
            alt=""
            loading="lazy"
            decoding="async"
            onError={() => setCoverFailed(true)}
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        {playing ? (
          <iframe
            src={`https://www.tiktok.com/player/v1/${v.id}?autoplay=1&description=0&music_info=0&rel=0&native_context_menu=0&closed_caption=0`}
            title={`${v.client} on TikTok`}
            allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play ${v.client}'s TikTok`}
            className="group absolute inset-0 flex cursor-pointer items-center justify-center bg-gradient-to-t from-black/50 via-transparent to-transparent"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-zinc-950 shadow-lg backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:bg-red-600 group-hover:text-white group-focus-visible:scale-110">
              <Play className="ml-1 h-7 w-7 fill-current" strokeWidth={0} aria-hidden="true" />
            </span>
          </button>
        )}
      </div>
      <a href={`https://www.tiktok.com/@${v.handle}/video/${v.id}`} target="_blank" rel="noopener noreferrer" className="group mt-4 flex items-start justify-between gap-4 px-1 no-underline">
        <span className="min-w-0 flex-1">
          {/* One line on every card: a long name truncates rather than pushing the views below it */}
          <span className="flex items-center gap-3">
            <span title={v.client} className="v2-card-title min-w-0 truncate text-zinc-950">{v.client}</span>
            {views !== null && (
              <span className="v2-small inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-zinc-100 px-2.5 py-1 font-medium text-zinc-700">
                <Eye className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                {formatViews(views)} views
              </span>
            )}
          </span>
          <span className="v2-small mt-1 block text-zinc-500">@{v.handle}</span>
        </span>
        <span aria-hidden="true" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-950 transition-colors duration-300 group-hover:bg-red-600 group-hover:text-white">
          <ArrowUpRight className="h-5 w-5" strokeWidth={2} />
        </span>
      </a>
    </>
  );
}
