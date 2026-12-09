import { NextResponse } from "next/server";
import { createTransactionPinResetOtp, resetUserTransactionPin } from "@/lib/auth-db";

const noStoreHeaders = { "Cache-Control": "no-store" };

export async function POST(request: Request) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json(
      { error: "Reset PIN demo hanya tersedia di mode development." },
      { status: 503, headers: noStoreHeaders },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Permintaan tidak valid." }, { status: 400, headers: noStoreHeaders });
  }

  const action = body.action;
  const email = typeof body.email === "string" ? body.email.trim() : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return NextResponse.json({ error: "Masukkan email yang valid." }, { status: 400, headers: noStoreHeaders });
  }

  try {
    if (action === "request") {
      const result = await createTransactionPinResetOtp(email);
      if (!result.success && result.reason === "rate_limited") {
        return NextResponse.json(
          { error: "Tunggu sebentar sebelum meminta OTP baru." },
          { status: 429, headers: noStoreHeaders },
        );
      }
      if (!result.success) {
        return NextResponse.json({ error: "Email belum terdaftar." }, { status: 404, headers: noStoreHeaders });
      }
      return NextResponse.json(
        { message: "OTP demo berhasil dibuat.", demoOtp: result.otp },
        { headers: noStoreHeaders },
      );
    }

    if (action === "confirm") {
      const otp = typeof body.otp === "string" ? body.otp : "";
      const newPin = typeof body.newPin === "string" ? body.newPin : "";
      const confirmPin = typeof body.confirmPin === "string" ? body.confirmPin : "";
      if (!/^\d{6}$/.test(otp)) {
        return NextResponse.json({ error: "OTP harus terdiri dari 6 angka." }, { status: 400, headers: noStoreHeaders });
      }
      if (!/^\d{6}$/.test(newPin)) {
        return NextResponse.json({ error: "PIN harus terdiri dari 6 angka." }, { status: 400, headers: noStoreHeaders });
      }
      if (newPin !== confirmPin) {
        return NextResponse.json(
          { error: "Konfirmasi PIN baru tidak cocok." },
          { status: 400, headers: noStoreHeaders },
        );
      }

      const result = await resetUserTransactionPin(email, otp, newPin);
      if (!result.success) {
        return NextResponse.json(
          { error: result.reason === "locked" ? "Terlalu banyak percobaan. Minta OTP baru." : "OTP salah atau sudah kedaluwarsa." },
          { status: result.reason === "locked" ? 429 : 400, headers: noStoreHeaders },
        );
      }
      return NextResponse.json({ message: "PIN berhasil direset. Silakan masuk dengan PIN baru." }, { headers: noStoreHeaders });
    }

    return NextResponse.json({ error: "Aksi reset PIN tidak valid." }, { status: 400, headers: noStoreHeaders });
  } catch (error) {
    console.error("Gagal memproses reset PIN FlexiPay:", error);
    return NextResponse.json(
      { error: "Reset PIN belum berhasil. Coba lagi sebentar." },
      { status: 500, headers: noStoreHeaders },
    );
  }
}
