import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/current-user";
import { createUserComplaint, listUserComplaints, type ComplaintCategory } from "@/lib/complaints";

const privateNoStore = { "Cache-Control": "private, no-store, max-age=0" };
const categories = new Set(["transaksi", "akun", "tagihan", "teknis", "lainnya"]);

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Silakan login untuk melihat pengaduan." }, { status: 401, headers: privateNoStore });
  try {
    return NextResponse.json({ complaints: await listUserComplaints(user.id) }, { headers: privateNoStore });
  } catch (error) {
    console.error("Gagal memuat pengaduan nasabah:", error);
    return NextResponse.json({ error: "Pengaduan belum dapat dimuat. Coba lagi." }, { status: 500, headers: privateNoStore });
  }
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Silakan login untuk mengirim pengaduan." }, { status: 401, headers: privateNoStore });
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ error: "Data pengaduan tidak valid." }, { status: 400, headers: privateNoStore }); }
  if (!body || typeof body !== "object" || Array.isArray(body)) return NextResponse.json({ error: "Data pengaduan tidak valid." }, { status: 400, headers: privateNoStore });
  const input = body as Record<string, unknown>;
  const category = typeof input.category === "string" ? input.category : "";
  const subject = typeof input.subject === "string" ? input.subject.trim() : "";
  const description = typeof input.description === "string" ? input.description.trim() : "";
  if (!categories.has(category) || subject.length < 3 || subject.length > 120 || description.length < 10 || description.length > 4000) {
    return NextResponse.json({ error: "Pilih kategori dan isi judul (3–120 karakter) serta uraian (10–4.000 karakter)." }, { status: 400, headers: privateNoStore });
  }
  try {
    const complaint = await createUserComplaint({ userId: user.id, category: category as ComplaintCategory, subject, description });
    return NextResponse.json({ complaint }, { status: 201, headers: privateNoStore });
  } catch (error) {
    console.error("Gagal menyimpan pengaduan nasabah:", error);
    return NextResponse.json({ error: "Pengaduan belum dapat dikirim. Coba lagi." }, { status: 500, headers: privateNoStore });
  }
}
