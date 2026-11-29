import { NextResponse } from "next/server";
import { beginUserRegistration } from "@/lib/auth-db";

const privateNoStore = { "Cache-Control": "private, no-store, max-age=0" };

export async function POST(request: Request) {
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Data pendaftaran tidak valid." }, { status: 400 }); }
  if (!body || typeof body !== "object" || Array.isArray(body)) return NextResponse.json({ error: "Data pendaftaran tidak valid." }, { status: 400 });
  const input = body as Record<string, unknown>;
  const fullName = typeof input.fullName === "string" ? input.fullName.trim() : "";
  const email = typeof input.email === "string" ? input.email.trim() : "";
  const phone = typeof input.phone === "string" ? input.phone.trim() : "";
  const pin = typeof input.pin === "string" ? input.pin : "";
  if (fullName.length < 2 || fullName.length > 100) return NextResponse.json({ error: "Masukkan nama lengkap (2–100 karakter)." }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) return NextResponse.json({ field: "email", error: "Masukkan format email yang valid." }, { status: 400 });
  if (!/^\+?[0-9\s()-]{9,18}$/.test(phone)) return NextResponse.json({ field: "phone", error: "Masukkan nomor HP yang valid." }, { status: 400 });
  if (!/^\d{6}$/.test(pin)) return NextResponse.json({ field: "pin", error: "PIN harus terdiri dari 6 angka." }, { status: 400 });
  if (input.acceptTerms !== true) return NextResponse.json({ field: "acceptTerms", error: "Setujui syarat dan ketentuan untuk melanjutkan." }, { status: 400 });
  try {
    const result = await beginUserRegistration({ fullName, email, phone: phone.replace(/[\s()-]/g, ""), pin });
    if (!result.success) return NextResponse.json({ field: result.reason, error: result.reason === "email" ? "Email sudah digunakan." : "Nomor HP sudah terdaftar." }, { status: 409, headers: privateNoStore });
    return NextResponse.json({
      userId: result.userId,
      notification: { title: "Kode verifikasi FlexiPay", code: result.notificationCode, expiresAt: result.expiresAt },
    }, { status: 201, headers: privateNoStore });
  } catch (error) {
    console.error("Gagal membuat akun FlexiPay:", error);
    return NextResponse.json({ error: "Akun belum dapat dibuat. Coba lagi sebentar." }, { status: 500, headers: privateNoStore });
  }
}
