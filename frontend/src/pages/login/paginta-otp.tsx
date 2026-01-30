import { OTPForm } from "@/components/otp-form";

export function PaginaOTP() {
  return (
    <div className="min-h-svh md:p-10  flex items-center justify-center w-full p-6">
      <div className="w-full max-w-sm">
        <OTPForm />
      </div>
    </div>
  );
}
