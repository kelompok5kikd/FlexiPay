import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getAdminForSession } from "@/lib/admin-db";
import { updateAdminComplaint, type ComplaintStatus } from "@/lib/complaints";

const privateNoStore = { "Cache-Control": "private, no-store, max-age=0" };
const statuses = new Set(["in_review", "waiting_customer", "resolved", "closed"]);

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const cookieStore = await cookies();
  const admin = await getAdminForSession(cookieStore.get("flexipay_admin_session")?.value);
  if (!admin) return NextResponse.json({ error: "Akses admin diperlukan." }, { status: 401, headers: privateNoStore });
  if (admin.role === "admin_viewer") return NextResponse.json({ error: "Role ini tidak dapat membalas pengaduan." }, { status: 403, headers: privateNoStore });

  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Balasan tidak valid." }, { status: 400, headers: privateNoStore }); }
  if (!body || typeof body !== "object" || Array.isArray(body)) return NextResponse.json({ error: "Balasan tidak valid." }, { status: 400, headers: privateNoStore });
  const input = body as Record<string, unknown>;
  const status = typeof input.status === "string" ? input.status : "";
  const note = typeof input.note === "string" ? input.note.trim() : "";
  if (!statuses.has(status) || note.length < 3 || note.length > 2000) {
    return NextResponse.json({ error: "Pilih status dan tulis balasan (3–2.000 karakter)." }, { status: 400, headers: privateNoStore });
  }
  try {
    const { id } = await params;
    const updated = await updateAdminComplaint({ adminId: admin.id, complaintId: id, status: status as ComplaintStatus, note });
    if (!updated) return NextResponse.json({ error: "Pengaduan tidak ditemukan." }, { status: 404, headers: privateNoStore });
    return NextResponse.json({ message: "Pembaruan pengaduan tersimpan." }, { headers: privateNoStore });
  } catch (error) {
    console.error("Gagal memperbarui pengaduan:", error);
    return NextResponse.json({ error: "Pembaruan pengaduan belum dapat disimpan." }, { status: 500, headers: privateNoStore });
  }
}
