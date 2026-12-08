import Image from "next/image";
import { ActionForm, SubmitButton } from "@/components/admin/ActionForm";
import { Field, inputClass } from "@/components/admin/Field";
import { login } from "../actions";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-sm rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <Image src="/images/LogoNoBakground.png" alt="LimoGreen" width={180} height={50} className="mx-auto h-12 w-auto" />
        <h1 className="mt-4 text-center text-xl font-bold">Đăng nhập quản trị</h1>
        <ActionForm action={login} className="mt-6 space-y-4">
          <Field label="Email">
            <input name="email" type="email" autoComplete="username" required className={inputClass} />
          </Field>
          <Field label="Mật khẩu">
            <input name="password" type="password" autoComplete="current-password" required className={inputClass} />
          </Field>
          <SubmitButton className="w-full">Đăng nhập</SubmitButton>
        </ActionForm>
      </div>
    </main>
  );
}
