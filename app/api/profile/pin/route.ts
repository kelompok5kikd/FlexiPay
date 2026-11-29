import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/current-user";
import { changeUserTransactionPin } from "@/lib/auth-db";

type PinChangeInput = { currentPin: string; newPin: string; confirmPin: string };
const noStoreHeaders = { "Cache-Control": "no-store" };

function isPinChangeInput(value: unknown): value is PinChangeInput {
  if (typeof value !== "object" || value === null) return false;
  const input = value as Record<string, unknown>;
  return typeof input.currentPin === "string" && typeof input.newPin === "string" && typeof input.confirmPin === "string";
}

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Silakan login untuk mengubah PIN transaksi." }, { status: 401, headers: noStoreHeaders });

    let input: unknown;
    try {
      input = await request.json();
    } catch {
      return NextResponse.json({ error: "Permintaan tidak valid." }, { status: 400, headers: noStoreHeaders });
    }

    if (!isPinChangeInput(input)) {
      return NextResponse.json({ error: "Lengkapi semua kolom PIN." }, { status: 400, headers: noStoreHeaders });
    }
    if (!/^\d{6}$/.test(input.currentPin) || !/^\d{6}$/.test(input.newPin)) {
      return NextResponse.json({ error: "PIN harus terdiri dari 6 angka." }, { status: 400, headers: noStoreHeaders });
    }
    if (input.newPin !== input.confirmPin) {
      return NextResponse.json({ error: "Konfirmasi PIN baru tidak cocok." }, { status: 400, headers: noStoreHeaders });
    }

    const result = await changeUserTransactionPin(user.id, input.currentPin, input.newPin);
    if (result.success) {
      return NextResponse.json({ message: "PIN transaksi berhasil diubah." }, { headers: noStoreHeaders });
    }
    if (result.reason === "locked") {
      const retryMinutes = Math.max(1, Math.ceil(result.retryAfterSeconds / 60));
      return NextResponse.json(
        { error: `Terlalu banyak percobaan PIN. Coba lagi sekitar ${retryMinutes} menit lagi.` },
        { status: 429, headers: { ...noStoreHeaders, "Retry-After": String(result.retryAfterSeconds) } },
      );
    }
    if (result.reason === "invalid_current_pin") {
      return NextResponse.json({ error: "PIN saat ini tidak sesuai." }, { status: 400, headers: noStoreHeaders });
    }
    return NextResponse.json({ error: "Akun tidak dapat mengubah PIN saat ini." }, { status: 403, headers: noStoreHeaders });
  } catch (error) {
    console.error("Gagal mengubah PIN transaksi FlexiPay:", error);
    return NextResponse.json({ error: "PIN belum berhasil diubah. Coba lagi." }, { status: 500, headers: noStoreHeaders });
  }
}
