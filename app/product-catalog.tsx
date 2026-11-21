"use client";

import { useState } from "react";
import Link from "next/link";
import type { AuthUser } from "@/lib/auth-db";
import type { CatalogProduct, RentalListing } from "@/lib/commerce-db";
const money = (n: number) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);

function checkoutHref(user: AuthUser | null, id: string) {
  const next = `/checkout?product=${encodeURIComponent(id)}`;
  return user ? next : `/login?next=${encodeURIComponent(next)}`;
}

function catalogImageUrl(source: string) {
  if (!source.startsWith("https://images.unsplash.com/")) return source;

  const imageUrl = new URL(source);
  imageUrl.searchParams.set("w", "640");
  imageUrl.searchParams.set("q", "75");
  return imageUrl.toString();
}

export function ProductCatalog({ products, rentals, user, availableLimit }: { products: CatalogProduct[]; rentals: RentalListing[]; user: AuthUser | null; availableLimit: number }) {
  const [tab, setTab] = useState<"products" | "rentals">("products");

  return (
    <div className="catalog-experience">
      <div className="catalog-tabs" role="tablist">
        <button type="button" role="tab" aria-selected={tab === "products"} className={tab === "products" ? "active" : ""} onClick={() => setTab("products")}>Produk</button>
        <button type="button" role="tab" aria-selected={tab === "rentals"} className={tab === "rentals" ? "active" : ""} onClick={() => setTab("rentals")}>Rent Now, Pay Later <span className="catalog-new">BARU</span></button>
        <span className="catalog-available">Limit tersedia <b>{money(availableLimit)}</b></span>
      </div>
      {tab === "products" ? (
        <div className="catalog-grid">
          {products.map((product) => (
            <article className="catalog-card" key={product.id}>
              <div className="catalog-image">
                <img src={catalogImageUrl(product.imageUrl)} alt={product.name} loading="lazy" decoding="async" />
                <span>{product.category}</span>
              </div>
              <div className="catalog-card-copy">
                <h2>{product.name}</h2>
                <p>{product.description}</p>
                <strong>{money(product.price)}</strong>
                <small>{product.stock} tersedia</small>
                <Link className="catalog-buy" href={checkoutHref(user, product.id)}>Beli dengan limit <span>→</span></Link>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="catalog-grid">
          {rentals.map((rental) => (
            <article className="catalog-card rental-card" key={rental.id}>
              <Link className="catalog-image" href={`/sewa/${rental.id}`}>
                <img src={catalogImageUrl(rental.imageUrl)} alt={rental.title} loading="lazy" decoding="async" />
                <span>{rental.propertyType}</span>
              </Link>
              <div className="catalog-card-copy">
                <h2>{rental.title}</h2>
                <p>{rental.city} · {rental.addressLine}</p>
                <strong>{money(rental.monthlyPrice)} <small>/ bulan</small></strong>
                <Link className="catalog-rental-link" href={`/sewa/${rental.id}`}>Lihat detail &amp; pemilik <span>↗</span></Link>
              </div>
            </article>
          ))}
        </div>
      )}
      <p className="catalog-prototype-note">Katalog dan transaksi ini adalah simulasi prototipe FlexiPay. Pastikan limit cukup sebelum konfirmasi.</p>
    </div>
  );
}
