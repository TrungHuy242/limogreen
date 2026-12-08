import fs from "node:fs";
import { Readable } from "node:stream";
import { resolveUpload } from "@/lib/uploads";

// Phục vụ ảnh/video đã tải lên khi chạy trên máy dev.
// Trên VPS, Nginx phục vụ thẳng /uploads/ nên request không tới đây.

const TYPES: Record<string, string> = { webp: "image/webp", mp4: "video/mp4" };

export async function GET(request: Request, ctx: RouteContext<"/uploads/[name]">) {
  const { name } = await ctx.params;
  const file = resolveUpload(`/uploads/${name}`);
  if (!file || !fs.existsSync(file)) return new Response("Not found", { status: 404 });

  const size = fs.statSync(file).size;
  const headers = new Headers({
    "Content-Type": TYPES[name.split(".").pop() ?? ""] ?? "application/octet-stream",
    "Cache-Control": "public, max-age=31536000, immutable",
    "Accept-Ranges": "bytes",
  });

  // Hỗ trợ Range để video tua và phát được trên Safari.
  const range = request.headers.get("range")?.match(/bytes=(\d*)-(\d*)/);
  if (range) {
    const start = range[1] ? Number(range[1]) : 0;
    const end = range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
    if (start >= size || start > end) {
      return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
    }
    headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
    headers.set("Content-Length", String(end - start + 1));
    const stream = Readable.toWeb(fs.createReadStream(file, { start, end })) as ReadableStream;
    return new Response(stream, { status: 206, headers });
  }

  headers.set("Content-Length", String(size));
  return new Response(Readable.toWeb(fs.createReadStream(file)) as ReadableStream, { headers });
}
