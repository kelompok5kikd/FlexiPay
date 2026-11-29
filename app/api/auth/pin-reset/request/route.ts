import { NextResponse } from "next/server";
import { requestPinReset } from "@/lib/auth-db";

const privateNoStore = { "Cache-Control": "private, no-store, max-age=0" };

export async function POST(request: Request) {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json(
      { error: "Pemulihan PIN belum tersedia karena kanal verifikasi belum dikonfigurasi." },
      { status: 503, headers: privateNoStore },
    );
  }

  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Permintaan tidak valid." }, { status: 400, headers: privateNoStore }); }
  if (!body || typeof body !== "object" || Array.isArray(body)) return NextResponse.json({ error: "Permintaan tidak valid." }, { status: 400, headers: privateNoStore });
  const input = body as Record<string, unknown>;
  const email = typeof input.email === "string" ? input.email.trim() : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return NextResponse.json({ error: "Masukkan alamat email yang valid." }, { status: 400, headers: privateNoStore });
  }
  try {
    const result = await requestPinReset(email);
    return NextResponse.json({
      message: "Jika email terdaftar, kode pemulihan dapat digunakan untuk mengatur ulang PIN.",
      notification: { title: "Kode pemulihan FlexiPay", code: result.notificationCode, expiresAt: result.expiresAt },
    }, { headers: privateNoStore });
  } catch (error) {
    console.error("Gagal memulai pemulihan PIN FlexiPay:", error);
    return NextResponse.json({ error: "Pemulihan PIN belum dapat diproses. Coba lagi." }, { status: 500, headers: privateNoStore });
  }
}
