import "server-only";

// Link video TikTok hợp lệ: https://www.tiktok.com/@ten-kenh/video/1234567890
const VIDEO_URL = /^https:\/\/(www\.)?tiktok\.com\/@[\w.-]+\/video\/(\d+)/;

export function parseTikTokUrl(input: string) {
  const match = input.trim().match(VIDEO_URL);
  if (!match) return null;
  return { url: match[0].replace("://tiktok.com", "://www.tiktok.com"), videoId: match[2] };
}

// Lấy tiêu đề và ảnh bìa qua oEmbed chính thức của TikTok. Lỗi mạng thì trả null, vẫn lưu được link.
export async function fetchTikTokInfo(url: string) {
  try {
    const res = await fetch(`https://www.tiktok.com/oembed?url=${encodeURIComponent(url)}`, {
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { title?: string; thumbnail_url?: string };
    return { title: data.title?.slice(0, 300) ?? null, thumbnailUrl: data.thumbnail_url ?? null };
  } catch {
    return null;
  }
}
