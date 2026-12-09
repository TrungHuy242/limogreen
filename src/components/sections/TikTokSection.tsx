"use client";

/* eslint-disable @next/next/no-img-element -- ảnh bìa tải lên từ admin hoặc từ CDN TikTok */
import React, { useState } from "react";
import { Play } from "lucide-react";

type Video = { id: number; url: string; title: string | null; thumbnailUrl: string | null };

const videoId = (url: string) => url.match(/\/video\/(\d+)/)?.[1];

/* Hiện ảnh bìa trước; bấm vào mới tải trình phát chính thức của TikTok (trang nhẹ, lượt xem tính cho kênh). */
function TikTokCard({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);
  const id = videoId(video.url);
  const label = video.title?.slice(0, 80) || "Chuyến xe LimoGreen trên TikTok";

  return (
    <li className="relative aspect-[9/16] w-[210px] sm:w-[240px] shrink-0 snap-start overflow-hidden rounded-2xl border border-rule bg-paper-3">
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
            <img src="/images/LogoNoBakground.png" alt="" className="absolute left-1/2 top-[24%] w-32 -translate-x-1/2 opacity-80" />
          )}
          <span className="absolute inset-x-0 bottom-0 bg-surface/95 border-t border-rule px-3.5 py-3">
            <span className="line-clamp-2 text-sm font-semibold text-ink">{label}</span>
          </span>
          <span className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-accent-ink editorial-shadow-sm transition-transform group-hover:scale-105">
            <Play className="ml-0.5 size-5" fill="currentColor" aria-hidden="true" />
          </span>
        </button>
      )}
    </li>
  );
}

export const TikTokSection = ({ videos, channelUrl }: { videos: Video[]; channelUrl: string }) => {
  if (videos.length === 0) return null;
  return (
    <section id="video" className="scroll-mt-28 bg-paper-2 border-y border-rule py-12 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-accent">Nhật ký chuyến xe</p>
          <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-ink tracking-[-0.015em]">
            Lăn bánh mỗi ngày trên tuyến
          </h2>
        </div>
        <a
          href={channelUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center min-h-[44px] font-semibold text-sm text-accent hover:text-accent-hover underline underline-offset-2 whitespace-nowrap"
        >
          Xem kênh TikTok
        </a>
      </div>
      <ul className="max-w-5xl mx-auto mt-7 px-4 sm:px-6 lg:px-8 flex snap-x gap-4 overflow-x-auto pb-3">
        {videos.map((v) => (
          <TikTokCard key={v.id} video={v} />
        ))}
      </ul>
    </section>
  );
};
