import { asc } from "drizzle-orm";
import { ActionForm, SubmitButton } from "@/components/admin/ActionForm";
import { Card, Field, PageTitle, inputClass } from "@/components/admin/Field";
import { db } from "@/db/client";
import { routes } from "@/db/schema";
import { requireAdmin } from "@/lib/dal";
import { deleteRoute, saveRoute } from "../../actions";

type Route = typeof routes.$inferSelect;

function RouteFields({ route }: { route?: Route }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {route && <input type="hidden" name="id" value={route.id} />}
      <Field label="Điểm đi">
        <input name="fromCity" defaultValue={route?.fromCity} required className={inputClass} />
      </Field>
      <Field label="Điểm đến">
        <input name="toCity" defaultValue={route?.toCity} required className={inputClass} />
      </Field>
      <Field label="Giá xe ghép (đồng / khách)" hint="Để trống = hiện “Gọi để báo giá”">
        <input name="priceShared" inputMode="numeric" defaultValue={route?.priceShared ?? ""} placeholder="vd 250000" className={inputClass} />
      </Field>
      <Field label="Giá bao xe (đồng / chuyến)" hint="Để trống nếu không bán bao xe">
        <input name="pricePrivate" inputMode="numeric" defaultValue={route?.pricePrivate ?? ""} placeholder="vd 1200000" className={inputClass} />
      </Field>
      <Field label="Ghi chú" className="sm:col-span-2">
        <input name="note" defaultValue={route?.note ?? ""} placeholder="vd Giá ngày lễ có thể thay đổi" className={inputClass} />
      </Field>
      <Field label="Thứ tự hiển thị">
        <input name="sortOrder" type="number" defaultValue={route?.sortOrder ?? 0} className={inputClass} />
      </Field>
      <label className="flex items-center gap-2 self-end pb-2 text-sm font-semibold">
        <input type="checkbox" name="active" defaultChecked={route?.active ?? true} className="size-5 accent-[#1E6B34]" />
        Hiện trên trang web
      </label>
    </div>
  );
}

export default async function RoutesPage() {
  await requireAdmin();
  const list = db.select().from(routes).orderBy(asc(routes.sortOrder), asc(routes.id)).all();

  return (
    <>
      <PageTitle description="Giá hiện ở mục Giá vé trên trang chủ. Chiều ngược lại dùng chung giá.">Giá & tuyến</PageTitle>
      <div className="space-y-4">
        {list.map((r) => (
          <Card key={r.id} title={`${r.fromCity} ⇄ ${r.toCity}`}>
            <ActionForm action={saveRoute} className="space-y-3">
              <RouteFields route={r} />
              <SubmitButton>Lưu</SubmitButton>
            </ActionForm>
            <ActionForm action={deleteRoute} confirm="Xóa tuyến này?" className="mt-2">
              <input type="hidden" name="id" value={r.id} />
              <SubmitButton variant="danger">Xóa tuyến</SubmitButton>
            </ActionForm>
          </Card>
        ))}
        <Card title="Thêm tuyến mới">
          <ActionForm action={saveRoute} resetOnSuccess className="space-y-3">
            <RouteFields />
            <SubmitButton>Thêm tuyến</SubmitButton>
          </ActionForm>
        </Card>
      </div>
    </>
  );
}
