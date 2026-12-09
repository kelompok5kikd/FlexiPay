import { NextResponse } from "next/server";
import { resetUserPin } from "@/lib/auth-db";
import { isPinResetDemoEnabled } from "@/lib/pin-reset-demo";

const privateNoStore = { "Cache-Control": "private, no-store, max-age=0" };

export async function POST(request: Request) {
  if (!isPinResetDemoEnabled()) {
    return NextResponse.json(
      { error: "Reset PIN demo hanya tersedia di development dan preview." },
      { status: 503, headers: privateNoStore },
    );
  }

  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Data pemulihan tidak valid." }, { status: 400, headers: privateNoStore }); }
  if (!body || typeof body !== "object" || Array.isArray(body)) return NextResponse.json({ error: "Data pemulihan tidak valid." }, { status: 400, headers: privateNoStore });
  const input = body as Record<string, unknown>;
  const email = typeof input.email === "string" ? input.email.trim() : "";
  const code = typeof input.code === "string" ? input.code : "";
  const newPin = typeof input.newPin === "string" ? input.newPin : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^\d{6}$/.test(code) || !/^\d{6}$/.test(newPin)) {
    return NextResponse.json({ error: "Email, kode, dan PIN baru harus diisi dengan format yang valid." }, { status: 400, headers: privateNoStore });
  }
  try {
    const result = await resetUserPin(email, code, newPin);
    if (!result.success) {
      const error = result.reason === "expired"
        ? "Kode pemulihan sudah kedaluwarsa. Minta kode baru."
        : result.reason === "locked"
          ? "Batas percobaan kode tercapai. Minta kode baru."
          : "Kode pemulihan tidak valid.";
      return NextResponse.json({ error }, { status: result.reason === "locked" ? 429 : 400, headers: privateNoStore });
    }
    return NextResponse.json({ message: "PIN berhasil diperbarui. Silakan masuk kembali." }, { headers: privateNoStore });
  } catch (error) {
    console.error("Gagal mengatur ulang PIN FlexiPay:", error);
    return NextResponse.json({ error: "PIN belum dapat diperbarui. Coba lagi." }, { status: 500, headers: privateNoStore });
  }
}
