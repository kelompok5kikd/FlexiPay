import { NextResponse } from "next/server";
import { verifyUserPhoneOtp } from "@/lib/auth-db";

const privateNoStore = { "Cache-Control": "private, no-store, max-age=0" };

export async function POST(request: Request) {
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Kode verifikasi tidak valid." }, { status: 400, headers: privateNoStore }); }
  if (!body || typeof body !== "object" || Array.isArray(body)) return NextResponse.json({ error: "Kode verifikasi tidak valid." }, { status: 400, headers: privateNoStore });
  const input = body as Record<string, unknown>;
  const userId = typeof input.userId === "string" ? input.userId : "";
  const code = typeof input.code === "string" ? input.code : "";
  if (!userId || !/^\d{6}$/.test(code)) {
    return NextResponse.json({ error: "Masukkan kode verifikasi 6 angka." }, { status: 400, headers: privateNoStore });
  }
  try {
    const result = await verifyUserPhoneOtp(userId, code);
    if (!result.success) {
      const error = result.reason === "expired"
        ? "Kode sudah kedaluwarsa. Minta kode baru."
        : result.reason === "locked"
          ? "Batas percobaan kode tercapai. Minta kode baru."
          : "Kode verifikasi tidak sesuai.";
      return NextResponse.json({ error }, { status: result.reason === "locked" ? 429 : 400, headers: privateNoStore });
    }
    return NextResponse.json({ message: "Nomor HP terverifikasi. Akun berhasil dibuat." }, { headers: privateNoStore });
  } catch (error) {
    console.error("Gagal memverifikasi nomor HP FlexiPay:", error);
    return NextResponse.json({ error: "Verifikasi belum dapat diproses. Coba lagi." }, { status: 500, headers: privateNoStore });
  }
}
