"use client";

import Link from "next/link";
import type { AuthUser } from "@/lib/auth-db";
import type { CatalogProduct } from "@/lib/commerce-db";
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

export function ProductCatalog({ products, user, availableLimit }: { products: CatalogProduct[]; user: AuthUser | null; availableLimit: number }) {
  return (
    <div className="catalog-experience">
      <div className="catalog-tabs">
        <button type="button" className="active">Produk</button>
        <span className="catalog-available">Limit tersedia <b>{money(availableLimit)}</b></span>
      </div>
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
      <p className="catalog-prototype-note">Katalog dan transaksi ini adalah simulasi prototipe FlexiPay. Pastikan limit cukup sebelum konfirmasi.</p>
    </div>
  );
}
