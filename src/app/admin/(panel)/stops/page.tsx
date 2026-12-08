import { asc } from "drizzle-orm";
import { ActionForm, SubmitButton } from "@/components/admin/ActionForm";
import { Card, Field, PageTitle, inputClass } from "@/components/admin/Field";
import { db } from "@/db/client";
import { stops } from "@/db/schema";
import { requireAdmin } from "@/lib/dal";
import { deleteStop, saveStop } from "../../actions";

type Stop = typeof stops.$inferSelect;

function StopFields({ stop }: { stop?: Stop }) {
  return (
    <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,110px)]">
      {stop && <input type="hidden" name="id" value={stop.id} />}
      <Field label="Thành phố">
        <input name="city" defaultValue={stop?.city} required className={inputClass} />
      </Field>
      <Field label="Khu vực đón / trả">
        <input name="areas" defaultValue={stop?.areas} required placeholder="vd Sân bay, bến xe, nội thành" className={inputClass} />
      </Field>
      <Field label="Thứ tự">
        <input name="sortOrder" type="number" defaultValue={stop?.sortOrder ?? 0} className={inputClass} />
      </Field>
    </div>
  );
}

export default async function StopsPage() {
  await requireAdmin();
  const list = db.select().from(stops).orderBy(asc(stops.sortOrder), asc(stops.id)).all();

  return (
    <>
      <PageTitle description="Hiện ở mục “Một chuyến đi” trên trang chủ, theo thứ tự từ trên xuống.">Điểm đón</PageTitle>
      <div className="space-y-4">
        {list.map((s) => (
          <Card key={s.id}>
            <ActionForm action={saveStop} className="space-y-3">
              <StopFields stop={s} />
              <SubmitButton>Lưu</SubmitButton>
            </ActionForm>
            <ActionForm action={deleteStop} confirm="Xóa điểm đón này?" className="mt-2">
              <input type="hidden" name="id" value={s.id} />
              <SubmitButton variant="danger">Xóa</SubmitButton>
            </ActionForm>
          </Card>
        ))}
        <Card title="Thêm điểm đón">
          <ActionForm action={saveStop} resetOnSuccess className="space-y-3">
            <StopFields />
            <SubmitButton>Thêm</SubmitButton>
          </ActionForm>
        </Card>
      </div>
    </>
  );
}
