import { NextResponse } from "next/server";
import { resendUserRegistrationOtp } from "@/lib/auth-db";

const privateNoStore = { "Cache-Control": "private, no-store, max-age=0" };

export async function POST(request: Request) {
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Data pendaftaran tidak valid." }, { status: 400, headers: privateNoStore }); }
  if (!body || typeof body !== "object" || Array.isArray(body)) return NextResponse.json({ error: "Data pendaftaran tidak valid." }, { status: 400, headers: privateNoStore });
  const input = body as Record<string, unknown>;
  const email = typeof input.email === "string" ? input.email : "";
  const phone = typeof input.phone === "string" ? input.phone : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^\+?[0-9\s()-]{9,18}$/.test(phone)) {
    return NextResponse.json({ error: "Data pendaftaran tidak valid." }, { status: 400, headers: privateNoStore });
  }
  try {
    const result = await resendUserRegistrationOtp(email, phone.replace(/[\s()-]/g, ""));
    if (!result.success) {
      const message = result.reason === "cooldown"
        ? `Tunggu ${result.retryAfterSeconds} detik sebelum meminta kode lagi.`
        : "Pendaftaran tidak tersedia. Mulai kembali proses pembuatan akun.";
      return NextResponse.json({ error: message }, { status: result.reason === "cooldown" ? 429 : 400, headers: privateNoStore });
    }
    return NextResponse.json({
      notification: { title: "Kode verifikasi FlexiPay", code: result.notificationCode, expiresAt: result.expiresAt },
    }, { headers: privateNoStore });
  } catch (error) {
    console.error("Gagal membuat ulang kode verifikasi:", error);
    return NextResponse.json({ error: "Kode belum dapat dibuat ulang. Coba lagi." }, { status: 500, headers: privateNoStore });
  }
}
