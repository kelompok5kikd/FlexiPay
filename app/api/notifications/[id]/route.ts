import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/current-user";
import { markUserNotificationRead } from "@/lib/notifications";

const privateNoStore = { "Cache-Control": "private, no-store, max-age=0" };

export async function PATCH(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Silakan login untuk mengubah notifikasi." }, { status: 401, headers: privateNoStore });
  try {
    const { id } = await params;
    const updated = await markUserNotificationRead(user.id, id);
    if (!updated) return NextResponse.json({ error: "Notifikasi tidak ditemukan." }, { status: 404, headers: privateNoStore });
    return NextResponse.json({ message: "Notifikasi ditandai telah dibaca." }, { headers: privateNoStore });
  } catch (error) {
    console.error("Gagal memperbarui notifikasi nasabah:", error);
    return NextResponse.json({ error: "Notifikasi belum dapat diperbarui." }, { status: 500, headers: privateNoStore });
  }
}
