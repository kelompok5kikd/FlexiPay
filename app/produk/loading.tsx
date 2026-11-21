export default function Loading() {
  return (
    <main className="feature-page" aria-busy="true">
      <header className="feature-loading-header" aria-hidden="true">
        <div className="feature-loading-brand" />
        <div className="feature-loading-nav"><span /><span /><span /></div>
      </header>
      <section className="feature-hero">
        <div className="eyebrow dark-eyebrow"><span /> PILIHAN PRODUK</div>
        <h1>Memuat pilihan <em>produk…</em></h1>
        <p role="status" aria-live="polite">Sedang menyiapkan produk dan pilihan sewa.</p>
      </section>
      <section className="feature-body">
        <div className="feature-loading-grid" aria-hidden="true">
          {Array.from({ length: 4 }, (_, index) => (
            <div className="feature-loading-card" key={index}>
              <div className="feature-loading-image" />
              <div className="feature-loading-line" />
              <div className="feature-loading-line feature-loading-line-short" />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
