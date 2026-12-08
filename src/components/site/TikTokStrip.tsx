"use client";

/* eslint-disable @next/next/no-img-element -- ảnh bìa lấy từ CDN của TikTok */
import { useState } from "react";
import { PlayIcon } from "./icons";

type Video = { id: number; url: string; title: string | null; thumbnailUrl: string | null };

const videoId = (url: string) => url.match(/\/video\/(\d+)/)?.[1];

// Hiện ảnh bìa trước; bấm vào mới tải trình phát chính thức của TikTok (trang nhẹ, lượt xem tính cho kênh).
function TikTokCard({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);
  const id = videoId(video.url);
  const label = video.title?.slice(0, 80) || "Video LimoGreen trên TikTok";

  return (
    <li className="relative aspect-[9/16] w-[220px] shrink-0 snap-start overflow-hidden rounded-2xl bg-night-2 sm:w-[260px]">
      {playing && id ? (
        <iframe
          src={`https://www.tiktok.com/player/v1/${id}?autoplay=1&rel=0`}
          title={label}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          className="size-full border-0"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label={`Phát video: ${label}`} className="group size-full text-left">
          {video.thumbnailUrl ? (
            <img src={video.thumbnailUrl} alt="" loading="lazy" className="size-full object-cover" />
          ) : (
            <img src="/images/LogoNoBakground.png" alt="" className="absolute left-1/2 top-[22%] w-32 -translate-x-1/2 brightness-0 invert opacity-80" />
          )}
          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night via-night/70 to-transparent p-4 pt-16">
            <span className="line-clamp-3 text-sm font-medium text-on-night">{video.title || "Xem chuyến xe trên TikTok"}</span>
          </span>
          <span className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-lime text-night transition-transform group-hover:scale-105">
            <PlayIcon className="ml-1 size-6" />
          </span>
        </button>
      )}
    </li>
  );
}

export function TikTokStrip({ videos, channelUrl }: { videos: Video[]; channelUrl: string }) {
  if (videos.length === 0) return null;
  return (
    <section id="video" aria-labelledby="video-title" className="scroll-mt-20 bg-night py-24 text-on-night sm:py-28">
      <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4 px-4">
        <h2 id="video-title" className="text-[clamp(2rem,4.5vw,3rem)] font-extrabold leading-tight tracking-tight">
          Chuyến xe mỗi ngày
        </h2>
        <a href={channelUrl} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap font-semibold text-lime hover:underline">
          Xem kênh TikTok ↗
        </a>
      </div>
      <ul className="mx-auto mt-10 flex max-w-6xl snap-x gap-4 overflow-x-auto px-4 pb-4">
        {videos.map((v) => (
          <TikTokCard key={v.id} video={v} />
        ))}
      </ul>
    </section>
  );
}
