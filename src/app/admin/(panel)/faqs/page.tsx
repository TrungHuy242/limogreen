import { asc } from "drizzle-orm";
import { ActionForm, SubmitButton } from "@/components/admin/ActionForm";
import { Card, Field, PageTitle, inputClass } from "@/components/admin/Field";
import { db } from "@/db/client";
import { faqs } from "@/db/schema";
import { requireAdmin } from "@/lib/dal";
import { deleteFaq, saveFaq } from "../../actions";

type Faq = typeof faqs.$inferSelect;

function FaqFields({ faq }: { faq?: Faq }) {
  return (
    <div className="grid gap-3">
      {faq && <input type="hidden" name="id" value={faq.id} />}
      <Field label="Câu hỏi">
        <input name="question" defaultValue={faq?.question} required className={inputClass} />
      </Field>
      <Field label="Trả lời">
        <textarea name="answer" defaultValue={faq?.answer} required rows={3} className={`${inputClass} py-2`} />
      </Field>
      <div className="flex flex-wrap items-center gap-4">
        <Field label="Thứ tự" className="w-28">
          <input name="sortOrder" type="number" defaultValue={faq?.sortOrder ?? 0} className={inputClass} />
        </Field>
        <label className="flex items-center gap-2 pt-6 text-sm font-semibold">
          <input type="checkbox" name="published" defaultChecked={faq?.published ?? true} className="size-5 accent-[#1E6B34]" />
          Hiện trên trang web
        </label>
      </div>
    </div>
  );
}

export default async function FaqsPage() {
  await requireAdmin();
  const list = db.select().from(faqs).orderBy(asc(faqs.sortOrder), asc(faqs.id)).all();

  return (
    <>
      <PageTitle>Hỏi đáp</PageTitle>
      <div className="space-y-4">
        {list.map((f) => (
          <Card key={f.id}>
            <ActionForm action={saveFaq} className="space-y-3">
              <FaqFields faq={f} />
              <SubmitButton>Lưu</SubmitButton>
            </ActionForm>
            <ActionForm action={deleteFaq} confirm="Xóa câu hỏi này?" className="mt-2">
              <input type="hidden" name="id" value={f.id} />
              <SubmitButton variant="danger">Xóa</SubmitButton>
            </ActionForm>
          </Card>
        ))}
        <Card title="Thêm câu hỏi">
          <ActionForm action={saveFaq} resetOnSuccess className="space-y-3">
            <FaqFields />
            <SubmitButton>Thêm</SubmitButton>
          </ActionForm>
        </Card>
      </div>
    </>
  );
}
