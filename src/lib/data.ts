import "server-only";
import { asc, desc, eq } from "drizzle-orm";
import { db } from "@/db/client";
import { faqs, media, reviews, routes, settings, stops, tiktokVideos } from "@/db/schema";
import { SETTING_DEFAULTS, type MediaSlot, type SettingKey } from "./content";

export type SiteSettings = Record<SettingKey, string>;

export function getSettings(): SiteSettings {
  const rows = db.select().from(settings).all();
  const map = { ...SETTING_DEFAULTS } as SiteSettings;
  for (const row of rows) {
    if (row.key in map) map[row.key as SettingKey] = row.value;
  }
  return map;
}

export type MediaItem = { path: string; alt: string | null; kind: "image" | "video" };

export function getSiteData() {
  const mediaRows = db.select().from(media).orderBy(asc(media.sortOrder), asc(media.id)).all();
  const bySlot = (slot: MediaSlot): MediaItem[] =>
    mediaRows.filter((m) => m.slot === slot).map((m) => ({ path: m.path, alt: m.alt, kind: m.kind }));

  return {
    settings: getSettings(),
    routes: db.select().from(routes).where(eq(routes.active, true)).orderBy(asc(routes.sortOrder), asc(routes.id)).all(),
    stops: db.select().from(stops).orderBy(asc(stops.sortOrder), asc(stops.id)).all(),
    reviews: db.select().from(reviews).where(eq(reviews.published, true)).orderBy(desc(reviews.createdAt)).limit(12).all(),
    faqs: db.select().from(faqs).where(eq(faqs.published, true)).orderBy(asc(faqs.sortOrder), asc(faqs.id)).all(),
    tiktok: db
      .select()
      .from(tiktokVideos)
      .where(eq(tiktokVideos.published, true))
      .orderBy(asc(tiktokVideos.sortOrder), asc(tiktokVideos.id))
      .all(),
    media: {
      heroVideo: bySlot("hero_video")[0] ?? null,
      heroPoster: bySlot("hero_poster")[0] ?? null,
      legs: {
        danang: bySlot("leg_danang")[0] ?? null,
        haivan: bySlot("leg_haivan")[0] ?? null,
        hue: bySlot("leg_hue")[0] ?? null,
        quangtri: bySlot("leg_quangtri")[0] ?? null,
      },
      interior: bySlot("interior")[0] ?? null,
      gallery: bySlot("gallery"),
    },
  };
}

export type SiteData = ReturnType<typeof getSiteData>;
