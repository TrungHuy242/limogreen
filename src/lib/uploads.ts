import "server-only";
import { randomUUID } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

export const UPLOAD_DIR = process.env.UPLOAD_DIR || path.join(/*turbopackIgnore: true*/ process.cwd(), "uploads");
export const PUBLIC_PREFIX = "/uploads/";

const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
const MAX_VIDEO_BYTES = 40 * 1024 * 1024;

export class UploadError extends Error {}

function assertFile(file: FormDataEntryValue | null, maxBytes: number, label: string): File {
  if (!(file instanceof File) || file.size === 0) throw new UploadError(`Chưa chọn ${label}.`);
  if (file.size > maxBytes) {
    throw new UploadError(`${label} quá lớn (tối đa ${Math.round(maxBytes / 1024 / 1024)}MB).`);
  }
  return file;
}

async function writeUpload(buffer: Buffer, ext: string) {
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  const name = `${randomUUID()}.${ext}`;
  await fs.writeFile(path.join(/*turbopackIgnore: true*/ UPLOAD_DIR, name), buffer);
  return PUBLIC_PREFIX + name;
}

// Ảnh: kiểm tra bằng sharp (file giả mạo sẽ lỗi), xoay đúng chiều, thu nhỏ, chuyển webp.
export async function saveImage(entry: FormDataEntryValue | null) {
  const file = assertFile(entry, MAX_IMAGE_BYTES, "ảnh");
  const input = Buffer.from(await file.arrayBuffer());
  let output: Buffer;
  try {
    output = await sharp(input)
      .rotate()
      .resize({ width: 2000, height: 2000, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 80 })
      .toBuffer();
  } catch {
    throw new UploadError("File không phải ảnh hợp lệ (dùng JPG, PNG hoặc WEBP).");
  }
  return writeUpload(output, "webp");
}

// Video: chỉ nhận MP4 (có chữ ký "ftyp" ở byte 4–8).
export async function saveVideo(entry: FormDataEntryValue | null) {
  const file = assertFile(entry, MAX_VIDEO_BYTES, "video");
  const buffer = Buffer.from(await file.arrayBuffer());
  if (buffer.subarray(4, 8).toString("ascii") !== "ftyp") {
    throw new UploadError("Video phải là file MP4.");
  }
  return writeUpload(buffer, "mp4");
}

export function resolveUpload(publicPath: string) {
  if (!publicPath.startsWith(PUBLIC_PREFIX)) return null;
  const name = path.basename(publicPath);
  if (!/^[a-f0-9-]{36}\.(webp|mp4)$/.test(name)) return null;
  return path.join(/*turbopackIgnore: true*/ UPLOAD_DIR, name);
}

export async function deleteUpload(publicPath: string | null | undefined) {
  if (!publicPath) return;
  const file = resolveUpload(publicPath);
  if (file) await fs.rm(file, { force: true });
}
