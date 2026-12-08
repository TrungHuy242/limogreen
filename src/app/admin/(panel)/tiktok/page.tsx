/* eslint-disable @next/next/no-img-element -- ảnh bìa tải lên phục vụ từ /uploads */
import { asc } from "drizzle-orm";
import { ActionForm, SubmitButton } from "@/components/admin/ActionForm";
import { Card, Field, PageTitle, inputClass } from "@/components/admin/Field";
import { db } from "@/db/client";
import { tiktokVideos } from "@/db/schema";
import { requireAdmin } from "@/lib/dal";
import { addTikTok, deleteTikTok, updateTikTok } from "../../actions";

export default async function TikTokPage() {
  await requireAdmin();
  const list = db.select().from(tiktokVideos).orderBy(asc(tiktokVideos.sortOrder), asc(tiktokVideos.id)).all();

  return (
    <>
      <PageTitle description="Dán link video từ kênh TikTok. Trên trang web khách bấm vào ảnh bìa mới tải trình phát, lượt xem vẫn tính cho kênh. TikTok không cho lấy ảnh bìa tự động, nên bạn có thể tải ảnh bìa lên (chụp màn hình video là được).">
        Video TikTok
      </PageTitle>
      <Card title="Thêm video" className="mb-6">
        <ActionForm action={addTikTok} resetOnSuccess className="grid gap-3 sm:grid-cols-2">
          <Field label="Link video" hint="Mở video trên TikTok → Chia sẻ → Sao chép liên kết" className="sm:col-span-2">
            <input name="url" type="url" required placeholder="https://www.tiktok.com/@limogreen74/video/…" className={inputClass} />
          </Field>
          <Field label="Tiêu đề hiện trên thẻ (tùy chọn)">
            <input name="title" maxLength={120} placeholder="vd Chuyến Khe Sanh → Đà Nẵng" className={inputClass} />
          </Field>
          <Field label="Ảnh bìa (tùy chọn)" hint="Ảnh dọc 9:16, JPG/PNG/WEBP">
            <input name="cover" type="file" accept="image/jpeg,image/png,image/webp" className="block w-full text-sm" />
          </Field>
          <Field label="Thứ tự">
            <input name="sortOrder" type="number" defaultValue={0} className={inputClass} />
          </Field>
          <div className="self-end">
            <SubmitButton>Thêm video</SubmitButton>
          </div>
        </ActionForm>
      </Card>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((v) => (
          <li key={v.id} className="overflow-hidden rounded-xl border border-gray-200 bg-white">
            {v.thumbnailUrl ? (
              <img src={v.thumbnailUrl} alt="" className="aspect-[9/12] w-full object-cover" />
            ) : (
              <div className="flex aspect-[9/12] items-center justify-center bg-gray-100 p-4 text-center text-sm text-gray-500">
                Chưa có ảnh bìa (trang web hiện thẻ màu xanh)
              </div>
            )}
            <div className="space-y-2 p-3">
              <a href={v.url} target="_blank" rel="noopener noreferrer" className="block truncate text-xs text-gray-500 hover:underline">
                {v.url}
              </a>
              <ActionForm action={updateTikTok} className="space-y-2">
                <input type="hidden" name="id" value={v.id} />
                <input name="title" defaultValue={v.title ?? ""} maxLength={120} aria-label="Tiêu đề" placeholder="Tiêu đề" className={inputClass} />
                <label className="block text-xs font-semibold text-gray-600">
                  Đổi ảnh bìa
                  <input name="cover" type="file" accept="image/jpeg,image/png,image/webp" className="mt-1 block w-full text-sm font-normal" />
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  <input name="sortOrder" type="number" defaultValue={v.sortOrder} aria-label="Thứ tự" className={`${inputClass} w-20`} />
                  <label className="flex items-center gap-1.5 text-sm">
                    <input type="checkbox" name="published" defaultChecked={v.published} className="size-5 accent-[#1E6B34]" /> Hiện
                  </label>
                  <SubmitButton variant="ghost">Lưu</SubmitButton>
                </div>
              </ActionForm>
              <ActionForm action={deleteTikTok} confirm="Xóa video khỏi trang web?">
                <input type="hidden" name="id" value={v.id} />
                <SubmitButton variant="danger">Xóa</SubmitButton>
              </ActionForm>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
