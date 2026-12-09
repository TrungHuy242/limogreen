/* eslint-disable @next/next/no-img-element -- ảnh tải lên phục vụ từ /uploads, không qua next/image */
import { asc } from "drizzle-orm";
import { ActionForm, SubmitButton } from "@/components/admin/ActionForm";
import { Card, Field, PageTitle, inputClass } from "@/components/admin/Field";
import { db } from "@/db/client";
import { media } from "@/db/schema";
import { MEDIA_SLOTS, type MediaSlot } from "@/lib/content";
import { requireAdmin } from "@/lib/dal";
import { deleteMedia, updateMedia, uploadMedia } from "../../actions";

export default async function MediaPage() {
  await requireAdmin();
  const items = db.select().from(media).orderBy(asc(media.sortOrder), asc(media.id)).all();
  const slots = Object.keys(MEDIA_SLOTS) as MediaSlot[];

  return (
    <>
      <PageTitle description="Mỗi ảnh/video gắn vào một vị trí trên trang. Một vị trí có nhiều ảnh thì trang dùng ảnh có thứ tự nhỏ nhất (riêng Bộ sưu tập hiện tất cả).">
        Ảnh & video
      </PageTitle>
      <Card title="Tải lên" className="mb-6">
        <ActionForm action={uploadMedia} resetOnSuccess className="grid gap-3 sm:grid-cols-2">
          <Field label="Vị trí trên trang">
            <select name="slot" required className={inputClass}>
              {slots.map((s) => (
                <option key={s} value={s}>
                  {MEDIA_SLOTS[s].label} ({MEDIA_SLOTS[s].kind === "video" ? "video MP4" : "ảnh"})
                </option>
              ))}
            </select>
          </Field>
          <Field label="File" hint="Ảnh JPG/PNG/WEBP tối đa 8MB · Video MP4 tối đa 40MB, nên quay ngang, 10–30 giây">
            <input name="file" type="file" required accept="image/jpeg,image/png,image/webp,video/mp4" className="block w-full text-sm" />
          </Field>
          <Field label="Mô tả ngắn (cho người khiếm thị và Google)">
            <input name="alt" placeholder="vd Hàng ghế sau xe Limo Green rộng rãi" className={inputClass} />
          </Field>
          <Field label="Thứ tự">
            <input name="sortOrder" type="number" defaultValue={0} className={inputClass} />
          </Field>
          <div className="sm:col-span-2">
            <SubmitButton>Tải lên</SubmitButton>
          </div>
        </ActionForm>
      </Card>

      {slots.map((slot) => {
        const list = items.filter((m) => m.slot === slot);
        return (
          <section key={slot} className="mb-6">
            <h2 className="mb-2 text-sm font-bold text-gray-700">
              {MEDIA_SLOTS[slot].label} {list.length === 0 && <span className="font-normal text-amber-700">· chưa có</span>}
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((m) => (
                <li key={m.id} className="overflow-hidden rounded-xl border border-gray-200 bg-white">
                  {m.kind === "video" ? (
                    <video src={m.path} muted playsInline controls preload="metadata" className="aspect-video w-full bg-black object-cover" />
                  ) : (
                    <img src={m.path} alt={m.alt ?? ""} className="aspect-video w-full object-cover" />
                  )}
                  <div className="space-y-2 p-3">
                    <ActionForm action={updateMedia} className="space-y-2">
                      <input type="hidden" name="id" value={m.id} />
                      <input name="alt" defaultValue={m.alt ?? ""} aria-label="Mô tả" placeholder="Mô tả" className={inputClass} />
                      <div className="flex gap-2">
                        <input name="sortOrder" type="number" defaultValue={m.sortOrder} aria-label="Thứ tự" className={`${inputClass} w-24`} />
                        <SubmitButton variant="ghost">Lưu</SubmitButton>
                      </div>
                    </ActionForm>
                    <ActionForm action={deleteMedia} confirm="Xóa file này khỏi trang web?">
                      <input type="hidden" name="id" value={m.id} />
                      <SubmitButton variant="danger">Xóa</SubmitButton>
                    </ActionForm>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}
