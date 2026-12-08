import { ActionForm, SubmitButton } from "@/components/admin/ActionForm";
import { Card, Field, PageTitle, inputClass } from "@/components/admin/Field";
import { requireAdmin } from "@/lib/dal";
import { changePassword } from "../../actions";

export default async function PasswordPage() {
  await requireAdmin();
  return (
    <>
      <PageTitle>Đổi mật khẩu</PageTitle>
      <Card className="max-w-md">
        <ActionForm action={changePassword} resetOnSuccess className="space-y-3">
          <Field label="Mật khẩu hiện tại">
            <input name="current" type="password" autoComplete="current-password" required className={inputClass} />
          </Field>
          <Field label="Mật khẩu mới" hint="Ít nhất 8 ký tự">
            <input name="next" type="password" autoComplete="new-password" required minLength={8} className={inputClass} />
          </Field>
          <Field label="Nhập lại mật khẩu mới">
            <input name="confirm" type="password" autoComplete="new-password" required minLength={8} className={inputClass} />
          </Field>
          <SubmitButton>Đổi mật khẩu</SubmitButton>
        </ActionForm>
      </Card>
    </>
  );
}
