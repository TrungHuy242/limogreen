/* eslint-disable @next/next/no-img-element -- ảnh tải lên phục vụ từ /uploads, không qua next/image */
import { desc } from "drizzle-orm";
import { ActionForm, SubmitButton } from "@/components/admin/ActionForm";
import { Card, Field, PageTitle, inputClass } from "@/components/admin/Field";
import { db } from "@/db/client";
import { reviews } from "@/db/schema";
import { requireAdmin } from "@/lib/dal";
import { deleteReview, saveReview } from "../../actions";

type Review = typeof reviews.$inferSelect;

function ReviewFields({ review }: { review?: Review }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {review && <input type="hidden" name="id" value={review.id} />}
      <Field label="Tên khách">
        <input name="name" defaultValue={review?.name} required className={inputClass} />
      </Field>
      <Field label="Chặng đã đi">
        <input name="routeLabel" defaultValue={review?.routeLabel ?? ""} placeholder="vd Đông Hà → Đà Nẵng" className={inputClass} />
      </Field>
      <Field label="Nội dung đánh giá" className="sm:col-span-2" hint="Chép đúng lời khách (từ Zalo, Facebook…).">
        <textarea name="content" defaultValue={review?.content} required rows={3} className={`${inputClass} py-2`} />
      </Field>
      <Field label="Số sao">
        <select name="rating" defaultValue={review?.rating ?? 5} className={inputClass}>
          {[5, 4, 3, 2, 1].map((n) => (
            <option key={n} value={n}>
              {n} sao
            </option>
          ))}
        </select>
      </Field>
      <Field label="Nguồn">
        <select name="source" defaultValue={review?.source ?? "Zalo"} className={inputClass}>
          {["Zalo", "Facebook", "TikTok", "Google", "Trực tiếp"].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </Field>
      <Field label="Ảnh kèm (tùy chọn)" hint="JPG/PNG/WEBP, tối đa 8MB">
        <input name="photo" type="file" accept="image/jpeg,image/png,image/webp" className="block w-full text-sm" />
      </Field>
      <div className="flex flex-col justify-end gap-2 pb-1 text-sm font-semibold">
        <label className="flex items-center gap-2">
          <input type="checkbox" name="published" defaultChecked={review?.published ?? true} className="size-5 accent-[#1E6B34]" />
          Hiện trên trang web
        </label>
        {review?.photoPath && (
          <label className="flex items-center gap-2 font-normal">
            <input type="checkbox" name="removePhoto" className="size-5" /> Xóa ảnh hiện tại
          </label>
        )}
      </div>
    </div>
  );
}

export default async function ReviewsPage() {
  await requireAdmin();
  const list = db.select().from(reviews).orderBy(desc(reviews.createdAt)).all();

  return (
    <>
      <PageTitle description="Chỉ đánh giá được bật “Hiện” mới lên trang. Chưa có đánh giá nào hiện thì mục này tự ẩn.">Đánh giá khách</PageTitle>
      <div className="space-y-4">
        <Card title="Thêm đánh giá">
          <ActionForm action={saveReview} resetOnSuccess className="space-y-3">
            <ReviewFields />
            <SubmitButton>Thêm đánh giá</SubmitButton>
          </ActionForm>
        </Card>
        {list.map((r) => (
          <Card key={r.id} title={`${r.name}${r.published ? "" : " (đang ẩn)"}`}>
            {r.photoPath && <img src={r.photoPath} alt="" className="mb-3 h-24 w-24 rounded-lg object-cover" />}
            <ActionForm action={saveReview} className="space-y-3">
              <ReviewFields review={r} />
              <SubmitButton>Lưu</SubmitButton>
            </ActionForm>
            <ActionForm action={deleteReview} confirm="Xóa đánh giá này?" className="mt-2">
              <input type="hidden" name="id" value={r.id} />
              <SubmitButton variant="danger">Xóa</SubmitButton>
            </ActionForm>
          </Card>
        ))}
      </div>
    </>
  );
}
