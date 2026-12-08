import { ActionForm, SubmitButton } from "@/components/admin/ActionForm";
import { Card, Field, PageTitle, inputClass } from "@/components/admin/Field";
import { SETTING_DEFAULTS, SETTING_LABELS, type SettingKey } from "@/lib/content";
import { getSettings } from "@/lib/data";
import { requireAdmin } from "@/lib/dal";
import { saveSettings } from "../../actions";

export default async function SettingsPage() {
  await requireAdmin();
  const current = getSettings();
  const keys = Object.keys(SETTING_DEFAULTS) as SettingKey[];

  return (
    <>
      <PageTitle description="Thay đổi áp dụng ngay cho trang web.">Cài đặt chung</PageTitle>
      <Card>
        <ActionForm action={saveSettings} className="grid gap-4 sm:grid-cols-2">
          {keys.map((key) => (
            <Field key={key} label={SETTING_LABELS[key]} className={key.startsWith("hero") ? "sm:col-span-2" : undefined}>
              <input name={key} defaultValue={current[key]} required className={inputClass} />
            </Field>
          ))}
          <div className="sm:col-span-2">
            <SubmitButton>Lưu cài đặt</SubmitButton>
          </div>
        </ActionForm>
      </Card>
    </>
  );
}
