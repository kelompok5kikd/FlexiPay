import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/current-user";
import { listUserNotifications } from "@/lib/notifications";

const privateNoStore = { "Cache-Control": "private, no-store, max-age=0" };

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Silakan login untuk melihat notifikasi." }, { status: 401, headers: privateNoStore });
  try {
    return NextResponse.json({ notifications: await listUserNotifications(user.id) }, { headers: privateNoStore });
  } catch (error) {
    console.error("Gagal memuat notifikasi nasabah:", error);
    return NextResponse.json({ error: "Notifikasi belum dapat dimuat. Coba lagi." }, { status: 500, headers: privateNoStore });
  }
}
