"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, ReactNode, useState } from "react";
import type { CatalogProduct, ProductPurchaseHistory } from "@/lib/commerce-db";

type Step = "motivation" | "follow-up" | "budget" | "complete";
type Message = { role: "assistant" | "user"; text: string };
type Choice = { label: string; value: string };

const money = (amount: number) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(amount);

function getOpening(product: CatalogProduct, history: ProductPurchaseHistory) {
  if (history.sameProductOrders > 0) {
    return `Aku melihat kamu pernah memesan ${product.name} yang sama sebanyak ${history.sameProductOrders} kali. Apakah kebutuhanmu kali ini berbeda, barang lama perlu diganti, atau kamu masih mempertimbangkannya?`;
  }
  if (history.sameCategoryOrders > 0) {
    return `Kamu pernah membeli produk lain dalam kategori ${product.category} sebanyak ${history.sameCategoryOrders} kali. Apakah produk ini memenuhi kebutuhan yang belum tercukupi?`;
  }
  return `Ini pertama kalinya kamu membeli ${product.name}. Apa alasan utama yang membuatmu tertarik dengan produk ini?`;
}

function getPrompt(step: Step, motivation: string, product: CatalogProduct) {
  if (step === "motivation") return "Pilih jawaban yang paling sesuai, atau ceritakan dengan bahasamu sendiri.";
  if (step === "follow-up") {
    if (motivation === "replace") return "Barang yang sudah kamu punya, apakah masih layak digunakan?";
    if (motivation === "impulse") return "Kalau menunggu 24 jam sebelum membeli, apakah barang ini masih terasa perlu?";
    if (motivation === "custom") return "Apa hal utama yang perlu kamu pertimbangkan sebelum memutuskan?";
    if (motivation === "unsure") return "Apakah kebutuhan ini perlu dipenuhi dalam waktu dekat?";
    return `Seberapa sering kamu akan menggunakan ${product.name}?`;
  }
  if (step === "budget") {
    return `Total sementara untuk satu produk ini ${money(product.price)}. Setelah pembelian, apakah anggaran kebutuhan penting dan cicilanmu tetap aman?`;
  }
  return "";
}

function getChoices(step: Step, motivation: string): Choice[] {
  if (step === "motivation") {
    return [
      { label: "Memang saya butuh", value: "need" },
      { label: "Mengganti barang lama", value: "replace" },
      { label: "Tertarik atau ada promo", value: "impulse" },
      { label: "Saya belum yakin", value: "unsure" },
    ];
  }
  if (step === "follow-up") {
    if (motivation === "replace") {
      return [
        { label: "Sudah rusak atau tidak layak", value: "old-unusable" },
        { label: "Masih bisa digunakan", value: "old-usable" },
        { label: "Bukan untuk mengganti", value: "not-replacement" },
      ];
    }
    if (motivation === "impulse") {
      return [
        { label: "Ya, tetap terasa perlu", value: "still-needed" },
        { label: "Saya akan pikirkan lagi", value: "wait" },
      ];
    }
    if (motivation === "custom") {
      return [
        { label: "Saya sudah mempertimbangkannya", value: "considered" },
        { label: "Saya masih ragu", value: "unsure" },
      ];
    }
    if (motivation === "unsure") {
      return [
        { label: "Ya, ada kebutuhan dekat", value: "needed-soon" },
        { label: "Tidak, masih bisa menunggu", value: "can-wait" },
      ];
    }
    return [
      { label: "Sering digunakan", value: "often" },
      { label: "Sesekali digunakan", value: "sometimes" },
      { label: "Belum tahu", value: "unknown" },
    ];
  }
  if (step === "budget") {
    return [
      { label: "Ya, anggarannya aman", value: "safe" },
      { label: "Saya perlu cek dulu", value: "check" },
    ];
  }
  return [];
}

function getResponse(step: Step, motivation: string, value: string) {
  if (step === "motivation") {
    if (value === "need") return "Baik, kamu merasa produk ini memang dibutuhkan. Mari pikirkan seberapa sering produk ini akan terpakai.";
    if (value === "replace") return "Mengganti barang lama bisa jadi alasan yang masuk akal. Mari cek kondisi barang yang sekarang.";
    if (value === "impulse") return "Wajar tertarik pada produk atau promo. Coba bayangkan apakah kamu tetap menginginkannya setelah jeda sejenak.";
    if (value === "custom") return "Terima kasih sudah berbagi. Mari cek satu pertimbangan lagi sebelum memutuskan.";
    return "Tidak apa-apa kalau belum yakin. Kita cek apakah kebutuhan ini mendesak atau masih bisa ditunda.";
  }
  if (step === "follow-up") {
    if (value === "wait" || value === "can-wait" || value === "unknown" || value === "old-usable" || value === "unsure") {
      return "Terima kasih sudah mempertimbangkannya. Tidak harus memutuskan sekarang; mari pastikan dulu anggaranmu.";
    }
    if (motivation === "replace") return "Memahami kondisi barang lama membantu menilai kebutuhan penggantinya. Sekarang, mari cek anggaranmu.";
    if (motivation === "impulse") return "Catatan yang bagus. Sebelum melanjutkan, pastikan pembelian ini tidak mengganggu kebutuhan penting.";
    return "Baik, sepertinya kamu sudah punya gambaran pemakaiannya. Mari cek anggaranmu juga.";
  }
  return value === "safe"
    ? "Terima kasih sudah mengecek. Keputusan tetap milikmu; pastikan detail pembelian sesuai sebelum konfirmasi."
    : "Tidak masalah untuk berhenti dan mengecek anggaran lebih dulu. Kamu tetap bisa memilih untuk melanjutkan jika sudah yakin.";
}

export function FinancialPersonalAssistant({
  product,
  purchaseHistory,
  children,
}: {
  product: CatalogProduct;
  purchaseHistory: ProductPurchaseHistory;
  children: ReactNode;
}) {
  const [step, setStep] = useState<Step>("motivation");
  const [motivation, setMotivation] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [customAnswer, setCustomAnswer] = useState("");
  const [ready, setReady] = useState(false);
  const [budgetSafe, setBudgetSafe] = useState<boolean | null>(null);

  function answer(value: string, label: string) {
    const response = getResponse(step, motivation, value);
    setMessages((current) => [...current, { role: "user", text: label }, { role: "assistant", text: response }]);
    if (step === "motivation") {
      setMotivation(value);
      setStep("follow-up");
    } else if (step === "follow-up") {
      setStep("budget");
    } else if (step === "budget") {
      setBudgetSafe(value === "safe");
      setStep("complete");
    }
    setCustomAnswer("");
  }

  function submitCustomAnswer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const answerText = customAnswer.trim();
    if (answerText) answer("custom", answerText);
  }

  const choices = getChoices(step, motivation);
  const activeQuestion = step === "motivation"
    ? getOpening(product, purchaseHistory)
    : step === "complete"
      ? budgetSafe
        ? "Kamu sudah meninjau kebutuhan dan anggaran. Keputusan tetap di tanganmu."
        : "Kalau masih ragu, kamu boleh menunda dan mempertimbangkannya lagi."
      : getPrompt(step, motivation, product);

  return (
    <div className="financial-assistant">
      <header className="financial-assistant-header">
        <div className="assistant-mascot-stage">
          <span className="assistant-mascot-glow" aria-hidden="true" />
          <Image
            className="assistant-mascot-image"
            src="/images/financial-assistant-mascot.png"
            alt="Maskot teman belanja FlexiPay"
            width={128}
            height={160}
            priority
          />
        </div>
        <div className="assistant-question-cloud" aria-live="polite">
          <span><i aria-hidden="true" /> FINANCIAL PERSONAL ASSISTANT</span>
          <h2>Teman belanja yang mengingatkan</h2>
          <p key={step}>{activeQuestion}</p>
        </div>
      </header>
      <div className="financial-assistant-product">
        <Image src={product.imageUrl} alt="" width={58} height={58} unoptimized />
        <div><small>{product.category}</small><b>{product.name}</b></div>
        <strong>{money(product.price)}</strong>
      </div>
      <div className="financial-assistant-chat" aria-live="polite">
        {messages.map((message, index) => (
          <p className={`financial-assistant-message ${message.role}`} key={`${index}-${message.role}`}>{message.text}</p>
        ))}
        {step !== "complete" && (
          <>
            <div className="financial-assistant-choices">
              {choices.map((choice) => (
                <button key={choice.value} type="button" onClick={() => answer(choice.value, choice.label)}>{choice.label}</button>
              ))}
            </div>
            {step === "motivation" && (
              <form className="financial-assistant-custom" onSubmit={submitCustomAnswer}>
                <label htmlFor="assistant-custom-answer">Jawabanmu</label>
                <div>
                  <input id="assistant-custom-answer" value={customAnswer} onChange={(event) => setCustomAnswer(event.target.value)} maxLength={300} placeholder="Ceritakan alasanmu..." />
                  <button type="submit" disabled={!customAnswer.trim()}>Kirim</button>
                </div>
              </form>
            )}
          </>
        )}
        {step === "complete" && (
          <div className={`financial-assistant-outcome ${budgetSafe ? "considered" : "pause"}`}>
            <b>{budgetSafe ? "Kamu sudah meninjau keputusan ini." : "Mungkin perlu waktu untuk mempertimbangkan."}</b>
            <p>Pengingat ini bukan penilaian atau larangan. Pilihan untuk membeli tetap sepenuhnya di tanganmu.</p>
            <div>
              <button type="button" onClick={() => setReady(true)}>Lanjut ke data dan PIN checkout <span aria-hidden="true">→</span></button>
              <Link href="/produk">Pertimbangkan lagi</Link>
            </div>
          </div>
        )}
      </div>
      {ready && <div className="financial-assistant-checkout">{children}</div>}
      <p className="financial-assistant-note">Asisten ini menggunakan riwayat pembelian dan percakapan berbasis pilihan untuk memberi pengingat. Jawaban tidak digunakan untuk menolak transaksi.</p>
    </div>
  );
}
