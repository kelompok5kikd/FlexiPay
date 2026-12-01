"use client";

import { useState } from "react";
import styles from "./journey.module.css";

const steps = [
  {
    title: "Daftar & ajukan limit",
    description: "Buat akun, lengkapi data diri dan pekerjaan, tentukan limit serta tenor yang diajukan, lalu unggah dokumen pendukung.",
    label: "Mulai dari akunmu",
    illustration: "account",
  },
  {
    title: "Tunggu peninjauan",
    description: "Tim admin meninjau pengajuan. Limit dan tenor baru tersedia setelah disetujui, dan jumlahnya bisa berbeda dari permintaan.",
    label: "Pengajuan ditinjau",
    illustration: "review",
  },
  {
    title: "Pilih merchant & belanja",
    description: "Pilih merchant rekanan dan barang yang ingin dibeli menggunakan limit FlexiPay.",
    label: "Pilih kebutuhanmu",
    illustration: "shopping",
  },
  {
    title: "Pindai QRIS & konfirmasi",
    description: "Pindai QRIS merchant di kasir, periksa nominal transaksi, lalu konfirmasi dengan PIN FlexiPay. Pantau tagihan di dashboard dan bayar melalui Midtrans.",
    label: "Transaksi terkonfirmasi",
    illustration: "payment",
  },
] as const;

type IllustrationKind = (typeof steps)[number]["illustration"];

function StepIllustration({ kind }: { kind: IllustrationKind }) {
  if (kind === "account") {
    return (
      <svg aria-hidden="true" viewBox="0 0 96 96">
        <rect x="17" y="13" width="62" height="70" rx="14" fill="#e9f1ff" />
        <circle cx="39" cy="38" r="10" fill="#8db5ff" />
        <path d="M25 62c2-9 8-14 14-14s12 5 14 14" fill="#8db5ff" />
        <path d="M58 34h12M58 44h12M32 70h38" stroke="#1763dc" strokeLinecap="round" strokeWidth="4" />
        <path d="m66 57 4 4 8-9" fill="none" stroke="#23b95d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
      </svg>
    );
  }
  if (kind === "review") {
    return (
      <svg aria-hidden="true" viewBox="0 0 96 96">
        <path d="M48 13 76 24v21c0 18-12 30-28 39C32 75 20 63 20 45V24l28-11Z" fill="#e9f1ff" />
        <path d="m34 47 10 10 20-22" fill="none" stroke="#1763dc" strokeLinecap="round" strokeLinejoin="round" strokeWidth="7" />
        <path d="m20 20 3-7M76 20l-3-7" stroke="#24bc5f" strokeLinecap="round" strokeWidth="4" />
      </svg>
    );
  }
  if (kind === "shopping") {
    return (
      <svg aria-hidden="true" viewBox="0 0 96 96">
        <path d="M22 34h52l-5 47H27l-5-47Z" fill="#e9f1ff" />
        <path d="M36 37v-7a12 12 0 0 1 24 0v7" fill="none" stroke="#1763dc" strokeLinecap="round" strokeWidth="5" />
        <path d="M37 53c3 7 7 10 11 10s8-3 11-10" fill="none" stroke="#24bc5f" strokeLinecap="round" strokeWidth="5" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 96 96">
      <rect x="25" y="11" width="46" height="74" rx="10" fill="#e9f1ff" stroke="#1763dc" strokeWidth="4" />
      <path d="M38 20h20M42 75h12" stroke="#8db5ff" strokeLinecap="round" strokeWidth="4" />
      <path d="M36 34h8v8h-8zM52 34h8v8h-8zM36 50h8v8h-8zM52 50h8v8h-8z" fill="#1763dc" />
      <path d="m60 61 4 4 8-9" fill="none" stroke="#24bc5f" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
    </svg>
  );
}

function FlexiCharacter() {
  return (
    <svg aria-hidden="true" className={styles.characterDrawing} viewBox="0 0 86 112">
      <ellipse cx="43" cy="105" rx="23" ry="5" fill="#18375e" opacity=".12" />
      <path d="m31 73-3 25M54 73l5 25" stroke="#193b67" strokeLinecap="round" strokeWidth="9" />
      <path d="m23 99-2 5h14l1-5M55 99l1 5h14l-2-5" fill="var(--character-shirt, #0959f8)" />
      <path d="M24 50c2-9 9-14 19-14s17 5 19 14l4 26H20l4-26Z" fill="var(--character-shirt, #0959f8)" />
      <path d="M25 51 15 68M61 51l10 14" stroke="#eeb394" strokeLinecap="round" strokeWidth="7" />
      <rect x="63" y="55" width="12" height="18" rx="3" fill="#fff" stroke="#1b477d" strokeWidth="2" />
      <circle cx="43" cy="24" r="17" fill="#f2bc9e" />
      <path d="M26 23c0-12 7-20 18-20 10 0 17 7 17 18-4-1-8-4-11-8-5 6-14 9-24 10Z" fill="#17375f" />
      <circle cx="37" cy="26" r="1.6" fill="#17375f" />
      <circle cx="49" cy="26" r="1.6" fill="#17375f" />
      <path d="M38 33c3 3 7 3 10 0" fill="none" stroke="#b65c51" strokeLinecap="round" strokeWidth="2" />
      <path d="M36 51h14" stroke="#39d273" strokeLinecap="round" strokeWidth="4" />
    </svg>
  );
}

export function CaraKerjaJourney() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = steps[activeIndex];
  const progress = (activeIndex / (steps.length - 1)) * 100;

  return (
    <section aria-label="Langkah menggunakan FlexiPay" className={styles.journey}>
      <div aria-label="Pilih langkah" className={styles.stepList} role="group">
        {steps.map((step, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              aria-current={isActive ? "step" : undefined}
              className={styles.stepButton}
              data-active={isActive}
              data-step={step.illustration}
              key={step.title}
              onClick={() => setActiveIndex(index)}
              type="button"
            >
              <span className={styles.stepNumber}>{String(index + 1).padStart(2, "0")}</span>
              <span className={styles.stepText}>
                <strong>{step.title}</strong>
                <small>{isActive ? "Sedang dilihat" : "Lihat langkah"}</small>
              </span>
              <span aria-hidden="true" className={styles.stepArrow}>{isActive ? "●" : "↗"}</span>
            </button>
          );
        })}
      </div>

      <div className={styles.scene}>
        <div className={styles.sceneHeader}>
          <span>LANGKAH {String(activeIndex + 1).padStart(2, "0")} / 04</span>
          <span className={styles.sceneLabel}>{activeStep.label}</span>
        </div>

        <div className={styles.illustration} data-scene={activeStep.illustration} key={activeStep.illustration}>
          <span className={styles.orbit} />
          <div className={styles.actionCard}>
            <StepIllustration kind={activeStep.illustration} />
            <span>{activeStep.label}</span>
          </div>
          <div className={styles.character} data-scene={activeStep.illustration}>
            <FlexiCharacter />
          </div>
          <div aria-hidden="true" className={styles.floor} />
          <div aria-label={`Progres langkah ${activeIndex + 1} dari 4`} className={styles.progressTrack} role="img">
            <span className={styles.progressBase} />
            <span className={styles.progressFill} style={{ width: `${progress}%` }} />
            {steps.map((step, index) => (
              <span
                aria-hidden="true"
                className={styles.progressDot}
                data-complete={index <= activeIndex}
                key={step.title}
                style={{ left: `${(index / (steps.length - 1)) * 100}%` }}
              />
            ))}
            <span aria-hidden="true" className={styles.movingCharacter} style={{ left: `${progress}%` }}>
              <FlexiCharacter />
            </span>
          </div>
        </div>

        <div aria-live="polite" className={styles.stepDetail} data-step={activeStep.illustration}>
          <span>{String(activeIndex + 1).padStart(2, "0")}</span>
          <div>
            <h2>{activeStep.title}</h2>
            <p>{activeStep.description}</p>
          </div>
        </div>

        <button
          className={styles.nextButton}
          disabled={activeIndex === steps.length - 1}
          onClick={() => setActiveIndex((index) => Math.min(index + 1, steps.length - 1))}
          type="button"
        >
          {activeIndex === steps.length - 1 ? "Langkah terakhir" : "Lanjut ke langkah berikutnya"}
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  );
}
