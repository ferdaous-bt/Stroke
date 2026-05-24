export default function Footer() {
  return (
    <footer
      className="border-t-2 border-black grain no-print mt-16"
      style={{ background: "#f4f1ea" }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-6 flex flex-wrap items-center justify-between gap-3">
        <div className="mono text-[10px] tracking-widest uppercase opacity-60">
          NEUROpredict CDSS · Propulsé par Claude · IST Dataset
        </div>
        <div className="mono text-[10px] tracking-widest uppercase opacity-50">
          Outil de recherche — ne remplace pas un jugement médical
        </div>
      </div>
    </footer>
  );
}
