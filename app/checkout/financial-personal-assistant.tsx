"use client";

import Image from "next/image";
import { FormEvent, ReactNode, useEffect, useRef, useState } from "react";
import type { CatalogProduct, ProductPurchaseHistory } from "@/lib/commerce-db";

type Step = "opening" | "promo" | "replacement" | "gift" | "upgrade" | "usage" | "budget" | "unsure" | "complete";
type Message = { id: number; role: "assistant" | "user"; text: string };
type Choice = { label: string; value: string };
type WishlistEntry = { itemId: string; name: string; price: number; imageUrl: string; savedAt: string; remindAt: string };
type TurnResponse = { reply: string; nextStep: Step; saveWishlist?: boolean };

const money = (amount: number) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(amount);

function getOpening(product: CatalogProduct, history: ProductPurchaseHistory) {
  if (history.sameProductOrders > 0) {
    return `Bukannya kamu sudah pernah membeli ${product.name} sebelumnya? Kamu pernah memesannya ${history.sameProductOrders} kali. Apakah kamu benar-benar membutuhkan barang ini sekarang? Harganya ${money(product.price)}.`;
  }
  if (history.sameCategoryOrders > 0) {
    return `Aku melihat kamu pernah membeli produk lain dalam kategori ${product.category} sebanyak ${history.sameCategoryOrders} kali. Apakah kamu benar-benar membutuhkan ${product.name} sekarang? Harganya ${money(product.price)}.`;
  }
  return `Ini pertama kalinya kamu membeli ${product.name} (${money(product.price)}). Apa alasan utama yang membuatmu tertarik?`;
}

function getChoices(step: Step, isRepeatPurchase: boolean): Choice[] {
  if (step === "opening") {
    return isRepeatPurchase
      ? [
          { label: "Yang lama sudah rusak", value: "damaged" },
          { label: "Untuk kado/orang lain", value: "gift" },
          { label: "Sekadar ingin ganti model", value: "upgrade" },
          { label: "Saya belum yakin", value: "unsure" },
        ]
      : [
          { label: "Memang saya butuh", value: "need" },
          { label: "Mengganti barang lama", value: "replace" },
          { label: "Tertarik atau ada promo", value: "promo" },
          { label: "Saya belum yakin", value: "unsure" },
        ];
  }
  if (step === "promo") {
    return [
      { label: "Ya, tetap ingin beli", value: "normal-yes" },
      { label: "Tunda 24 Jam (Wishlist)", value: "wishlist" },
      { label: "Saya belum yakin", value: "unsure" },
    ];
  }
  if (step === "replacement") {
    return [
      { label: "Sudah rusak/tidak layak", value: "damaged" },
      { label: "Masih bisa digunakan", value: "still-usable" },
      { label: "Saya belum yakin", value: "unsure" },
    ];
  }
  if (step === "gift") {
    return [
      { label: "Penerima membutuhkannya", value: "recipient-needs" },
      { label: "Untuk momen khusus", value: "special-occasion" },
      { label: "Saya belum yakin", value: "unsure" },
    ];
  }
  if (step === "upgrade") {
    return [
      { label: "Fitur barunya memang dibutuhkan", value: "new-feature" },
      { label: "Sekadar ingin model berbeda", value: "model-only" },
      { label: "Saya belum yakin", value: "unsure" },
    ];
  }
  if (step === "usage") {
    return [
      { label: "Sering digunakan", value: "often" },
      { label: "Sesekali digunakan", value: "sometimes" },
      { label: "Belum tahu", value: "unknown" },
    ];
  }
  if (step === "budget") {
    return [
      { label: "Anggarannya aman", value: "safe" },
      { label: "Saya perlu cek dulu", value: "check" },
    ];
  }
  if (step === "unsure") {
    return [
      { label: "Tunda 24 Jam (Wishlist)", value: "wishlist" },
      { label: "Saya sudah yakin, lanjutkan", value: "continue" },
    ];
  }
  return [];
}

function classifyTypedAnswer(step: Step, text: string, isRepeatPurchase: boolean) {
  const answer = text.toLocaleLowerCase("id-ID");
  const has = (...words: string[]) => words.some((word) => answer.includes(word));
  if (step === "opening") {
    if (has("belum yakin", "ragu", "tidak yakin", "gak yakin")) return "unsure";
    if (has("promo", "diskon", "sale", "impuls", "tertarik")) return "promo";
    if (has("kado", "hadiah", "orang lain", "untuk teman")) return isRepeatPurchase ? "gift" : "need";
    if (has("rusak", "ganti", "pengganti")) return isRepeatPurchase ? "damaged" : "replace";
    if (isRepeatPurchase && has("model", "gaya", "variasi")) return "upgrade";
    return isRepeatPurchase ? "upgrade" : "need";
  }
  if (step === "promo") {
    if (has("wishlist", "tunda", "nanti")) return "wishlist";
    if (has("belum yakin", "ragu", "tidak yakin", "gak yakin")) return "unsure";
    if (has("tidak ingin", "tidak mau", "tidak tertarik", "tidak jadi", "tidak perlu", "gak mau", "nggak mau", "enggak mau", "batal")) return "unsure";
    return has("tetap", "beli", "butuh", "ingin") || answer.split(/\s+/).includes("ya") ? "normal-yes" : "unsure";
  }
  if (step === "unsure") return has("lanjut", "sudah yakin", "tetap beli") ? "continue" : "wishlist";
  if (step === "replacement") {
    if (has("rusak", "tidak layak", "gak layak")) return "damaged";
    return has("masih", "bisa dipakai", "bisa digunakan") ? "still-usable" : "unsure";
  }
  if (step === "gift") {
    if (has("belum yakin", "tidak yakin", "ragu", "tidak tahu")) return "unsure";
    return has("butuh", "perlu", "memerlukan") ? "recipient-needs" : "special-occasion";
  }
  if (step === "upgrade") {
    if (has("belum yakin", "ragu", "tidak tahu")) return "unsure";
    return has("fitur", "fungsi", "butuh", "perlu") ? "new-feature" : "model-only";
  }
  if (step === "usage") {
    if (has("belum", "tidak tahu", "gak tahu", "nggak tahu", "jarang")) return "unknown";
    return has("sering", "setiap hari", "tiap hari") ? "often" : "sometimes";
  }
  if (step === "budget") {
    if (has("tidak", "belum", "gak", "nggak", "enggak", "perlu cek", "cek dulu", "ragu")) return "check";
    return has("aman", "cukup", "sudah hitung") || answer.split(/\s+/).includes("ya") ? "safe" : "check";
  }
  return "continue";
}

function getTurnResponse(step: Step, value: string, product: CatalogProduct): TurnResponse {
  if (step === "opening") {
    if (value === "promo") {
      return { reply: "Promo memang menarik. Kalau harganya kembali normal, apakah kamu tetap ingin membeli produk ini hari ini?", nextStep: "promo" };
    }
    if (value === "unsure") {
      return { reply: "Tidak perlu buru-buru. Kamu bisa menyimpan produk ini ke wishlist selama 24 jam atau melanjutkan jika sudah yakin.", nextStep: "unsure" };
    }
    if (value === "replace") {
      return { reply: "Kalau untuk mengganti barang lama, mari lihat kondisinya dulu. Apakah barang yang sekarang masih layak digunakan?", nextStep: "replacement" };
    }
    if (value === "damaged") {
      return { reply: "Kalau barang yang lama sudah rusak, penggantinya bisa jadi memang diperlukan. Mari cek apakah pembelian ini aman untuk anggaranmu.", nextStep: "budget" };
    }
    if (value === "gift") {
      return { reply: "Untuk kado atau orang lain, apakah kamu tahu penerimanya membutuhkan produk seperti ini?", nextStep: "gift" };
    }
    if (value === "upgrade") {
      return { reply: "Model baru memang menarik. Apakah produk ini punya fitur yang benar-benar kamu butuhkan?", nextStep: "upgrade" };
    }
    return { reply: `Kedengarannya kamu sudah mempertimbangkan kebutuhannya. Seberapa sering ${product.name} akan digunakan?`, nextStep: "usage" };
  }
  if (step === "promo") {
    if (value === "wishlist") {
      return { reply: "Baik, mari beri waktu 24 jam untuk mempertimbangkannya. Aku simpan produk ini ke wishlist.", nextStep: "complete", saveWishlist: true };
    }
    if (value === "unsure") {
      return { reply: "Wajar kalau masih ragu. Kamu tidak perlu memutuskan sekarang—mau menyimpannya ke wishlist selama 24 jam?", nextStep: "unsure" };
    }
    return { reply: "Kalau kamu tetap ingin membelinya dengan harga normal, mari cek apakah produk ini akan sering digunakan.", nextStep: "usage" };
  }
  if (step === "replacement") {
    if (value === "damaged") {
      return { reply: "Mengganti barang yang sudah tidak layak bisa masuk akal. Pastikan total pembelian tetap sesuai anggaranmu.", nextStep: "budget" };
    }
    if (value === "still-usable") {
      return { reply: "Kalau barang lama masih bisa dipakai, apa fungsi baru yang kamu harapkan dari produk ini?", nextStep: "upgrade" };
    }
    return { reply: "Kalau belum yakin, kamu boleh menunda dan menyimpan produk ini ke wishlist selama 24 jam.", nextStep: "unsure" };
  }
  if (step === "gift") {
    if (value === "unsure") return { reply: "Tidak apa-apa untuk memastikan dulu. Mau simpan produk ini ke wishlist selama 24 jam?", nextStep: "unsure" };
    return { reply: "Baik, mari pastikan pembelian untuk penerima atau momen tersebut tetap sesuai anggaranmu.", nextStep: "budget" };
  }
  if (step === "upgrade") {
    if (value === "new-feature") return { reply: "Jika fitur barunya memang berguna, pertimbangkan juga dampaknya pada anggaranmu.", nextStep: "budget" };
    if (value === "model-only") return { reply: "Kalau hanya ingin mengganti model, coba cek apakah kamu tetap menginginkannya tanpa promo. Mau menundanya 24 jam?", nextStep: "promo" };
    return { reply: "Kamu bisa memberi waktu untuk memikirkannya dan menyimpan produk ini ke wishlist.", nextStep: "unsure" };
  }
  if (step === "usage") {
    if (value === "unknown") return { reply: "Kalau belum tahu seberapa sering akan dipakai, kamu bisa menundanya dan menyimpan ke wishlist.", nextStep: "unsure" };
    return { reply: `Terima kasih sudah mempertimbangkannya. Total satu produk ${money(product.price)}—apakah anggaran kebutuhan penting dan cicilanmu tetap aman?`, nextStep: "budget" };
  }
  if (step === "budget") {
    if (value === "safe") return { reply: "Bagus, kamu sudah mengecek anggaran. Jika detailnya sesuai, kamu bisa lanjut ke pembayaran.", nextStep: "complete" };
    return { reply: "Tidak masalah untuk mengecek anggaran dulu. Kamu bisa menunda 24 jam dan menyimpan produk ke wishlist.", nextStep: "unsure" };
  }
  if (step === "unsure") {
    if (value === "wishlist") return { reply: "Baik, aku simpan produk ini ke wishlist selama 24 jam agar kamu bisa mempertimbangkannya lagi.", nextStep: "complete", saveWishlist: true };
    return { reply: "Baik, kalau kamu sudah yakin, tombol pembayaran siap digunakan. Keputusan tetap di tanganmu.", nextStep: "complete" };
  }
  return { reply: "Kalau sudah siap, kamu bisa lanjut ke pembayaran atau mengecek kembali jawabanmu.", nextStep: "complete" };
}

function isWishlistEntry(value: unknown): value is WishlistEntry {
  if (!value || typeof value !== "object") return false;
  const entry = value as Partial<WishlistEntry>;
  return typeof entry.itemId === "string"
    && typeof entry.name === "string"
    && typeof entry.price === "number"
    && typeof entry.imageUrl === "string"
    && typeof entry.savedAt === "string"
    && typeof entry.remindAt === "string";
}

function saveWishlistItem(product: CatalogProduct, userId: string) {
  const key = `flexipay:shopping-wishlist:${userId}`;
  const stored = localStorage.getItem(key);
  const parsedEntries: unknown = stored ? JSON.parse(stored) : [];
  if (!Array.isArray(parsedEntries)) {
    throw new Error("Wishlist tidak dapat dibaca.");
  }
  const entries = parsedEntries.filter(isWishlistEntry);
  if (entries.length !== parsedEntries.length) throw new Error("Wishlist tidak dapat dibaca.");
  const savedAt = new Date();
  const remindAt = new Date(savedAt.getTime() + 24 * 60 * 60 * 1000);
  const entry: WishlistEntry = {
    itemId: product.id,
    name: product.name,
    price: product.price,
    imageUrl: product.imageUrl,
    savedAt: savedAt.toISOString(),
    remindAt: remindAt.toISOString(),
  };
  localStorage.setItem(key, JSON.stringify([...entries.filter((item) => item.itemId !== product.id), entry]));
  return remindAt;
}

export function FinancialPersonalAssistant({
  product,
  purchaseHistory,
  userId,
  children,
}: {
  product: CatalogProduct;
  purchaseHistory: ProductPurchaseHistory;
  userId: string;
  children: ReactNode;
}) {
  const isRepeatPurchase = purchaseHistory.sameProductOrders > 0 || purchaseHistory.sameCategoryOrders > 0;
  const [step, setStep] = useState<Step>("opening");
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, role: "assistant", text: getOpening(product, purchaseHistory) },
  ]);
  const [draft, setDraft] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [ready, setReady] = useState(false);
  const [wishlistError, setWishlistError] = useState("");
  const chatRef = useRef<HTMLDivElement>(null);
  const typingTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const nextMessageId = useRef(1);
  const choices = getChoices(step, isRepeatPurchase);

  useEffect(() => {
    const chat = chatRef.current;
    if (chat) chat.scrollTo({ top: chat.scrollHeight, behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => () => {
    if (typingTimer.current) clearTimeout(typingTimer.current);
  }, []);

  function answer(selectedValue: string, visibleText: string) {
    if (isTyping || !visibleText.trim()) return;

    const value = selectedValue || classifyTypedAnswer(step, visibleText, isRepeatPurchase);
    const turn = getTurnResponse(step, value, product);
    let reply = turn.reply;
    let nextStep = turn.nextStep;
    setWishlistError("");

    if (turn.saveWishlist) {
      try {
        const remindAt = saveWishlistItem(product, userId);
        const reminderTime = new Intl.DateTimeFormat("id-ID", { dateStyle: "medium", timeStyle: "short" }).format(remindAt);
        reply = `Produk ini berhasil disimpan ke wishlist. Kamu bisa meninjaunya kembali setelah ${reminderTime}.`;
      } catch {
        reply = "Maaf, produk belum berhasil disimpan. Kamu bisa mencoba lagi atau langsung melanjutkan ke pembayaran.";
        nextStep = "unsure";
        setWishlistError("Wishlist gagal disimpan di perangkat ini. Coba lagi atau lanjutkan tanpa menyimpan.");
      }
    }

    const userMessage: Message = { id: nextMessageId.current++, role: "user", text: visibleText.trim() };
    setMessages((current) => [...current, userMessage]);
    setDraft("");
    setIsTyping(true);

    typingTimer.current = setTimeout(() => {
      const assistantMessage: Message = { id: nextMessageId.current++, role: "assistant", text: reply };
      setMessages((current) => [...current, assistantMessage]);
      setStep(nextStep);
      setIsTyping(false);
      typingTimer.current = null;
    }, 1000);
  }

  function submitAnswer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = draft.trim();
    if (text) answer("", text);
  }

  return (
    <div className={`financial-assistant${ready ? " financial-assistant-ready" : ""}`}>
      {!ready && (
        <>
          <header className="financial-assistant-header">
            <div className="financial-assistant-brand">
              <Image
                className="assistant-mascot-image"
                src="/images/financial-assistant-mascot.png"
                alt="Maskot teman belanja FlexiPay"
                width={58}
                height={58}
                priority
              />
              <div className="financial-assistant-title">
                <h2>FINANCIAL PERSONAL ASSISTANT</h2>
                <span className="financial-assistant-badge">Cek Cepat <i aria-hidden="true">•</i> 2 Pertanyaan</span>
              </div>
            </div>
            <div className="financial-assistant-product">
              <Image src={product.imageUrl} alt="" width={48} height={48} unoptimized />
              <div><b>{product.name}</b><strong>{money(product.price)}</strong></div>
            </div>
          </header>
          <div className="financial-assistant-chat" ref={chatRef} role="log" aria-live="polite" aria-relevant="additions text" aria-label="Percakapan dengan asisten belanja">
            {messages.map((message) => (
              <div className={`financial-chat-row ${message.role}`} key={message.id}>
                {message.role === "assistant" && <Image className="financial-chat-avatar" src="/images/financial-assistant-mascot.png" alt="" width={34} height={34} />}
                <p className="financial-chat-bubble">{message.text}</p>
              </div>
            ))}
            {isTyping && (
              <div className="financial-chat-row assistant" role="status">
                <Image className="financial-chat-avatar" src="/images/financial-assistant-mascot.png" alt="" width={34} height={34} />
                <div className="financial-chat-typing"><span>Asisten sedang mengetik...</span><i /><i /><i /></div>
              </div>
            )}
          </div>
          <section className="financial-assistant-composer" aria-label="Balas asisten">
            <div className="financial-assistant-choices">
              {choices.map((choice) => (
                <button key={choice.value} type="button" disabled={isTyping} onClick={() => answer(choice.value, choice.label)}>{choice.label}</button>
              ))}
            </div>
            <form className="financial-assistant-custom" onSubmit={submitAnswer}>
              <input
                aria-label="Ceritakan alasanmu"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                maxLength={300}
                placeholder="Ceritakan alasanmu..."
                disabled={isTyping}
              />
              <button type="submit" disabled={isTyping || !draft.trim()}>Kirim</button>
            </form>
            {wishlistError && <p className="financial-assistant-error" role="alert">{wishlistError}</p>}
          </section>
          <footer className="financial-assistant-footer">
            <div className="financial-assistant-actions">
              <button className="financial-assistant-pay" type="button" disabled={step !== "complete"} onClick={() => setReady(true)}>Lanjut ke Pembayaran <span aria-hidden="true">→</span></button>
              <button className="financial-assistant-skip" type="button" onClick={() => setReady(true)}>Lewati &amp; langsung bayar</button>
            </div>
            <p className="financial-assistant-note">Asisten membantu mengingatkan, bukan melarang. Jawabanmu tidak digunakan untuk menolak transaksi.</p>
          </footer>
        </>
      )}
      {ready && <div className="financial-assistant-checkout">{children}</div>}
    </div>
  );
}
