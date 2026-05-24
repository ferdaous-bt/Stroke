export default function GlobalStyles() {
  return (
    <style>{`
      @keyframes fadeUp { from { opacity:0; transform:translateY(12px);} to {opacity:1; transform:translateY(0);} }
      @keyframes pulse-soft { 0%,100% {opacity:1;} 50%{opacity:.4;} }
      @keyframes shimmer { 0% { background-position: -200% 0;} 100% { background-position: 200% 0;}}
      .fade-up { opacity:0; animation: fadeUp 0.6s cubic-bezier(0.16,1,0.3,1) forwards;}
      .serif { font-family: 'Fraunces', serif; font-optical-sizing: auto;}
      .mono { font-family: 'JetBrains Mono', monospace;}
      .loaded .d1 { animation-delay: .05s;} .loaded .d2 { animation-delay: .15s;}
      .loaded .d3 { animation-delay: .25s;} .loaded .d4 { animation-delay: .35s;}
      .loaded .d5 { animation-delay: .45s;} .loaded .d6 { animation-delay: .55s;}
      .hover-lift { transition: all 0.3s cubic-bezier(0.16,1,0.3,1);}
      .hover-lift:hover { transform: translateY(-1px);}
      .grain::before { content:''; position:absolute; inset:0; opacity:0.025; pointer-events:none; z-index:1;
        background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");}
      .shimmer { background: linear-gradient(90deg, #1a233215 0%, #1a233230 40%, #1a233215 60%, #1a233215 100%);
        background-size: 200% 100%; animation: shimmer 2s linear infinite;}
      .btn-primary { background:#1a2332; color:#f4f1ea; transition: all .25s;}
      .btn-primary:hover:not(:disabled) { background:#c84b31;}
      .btn-primary:disabled { opacity:.55; cursor:not-allowed;}
      .btn-ghost { color:#1a2332; transition: all .25s; border: 2px solid #1a2332;}
      .btn-ghost:hover { background:#1a2332; color:#f4f1ea;}
      .btn-danger { color:#7f1d1d; border: 2px solid #7f1d1d; transition: all .25s;}
      .btn-danger:hover { background:#7f1d1d; color:#f4f1ea;}
      .bracket-frame { position:relative;}
      .bracket-frame::before, .bracket-frame::after {
        content:''; position:absolute; width:14px; height:14px; border:2px solid #1a2332; z-index:2;}
      .bracket-frame::before { top:-1px; left:-1px; border-right:none; border-bottom:none;}
      .bracket-frame::after { bottom:-1px; right:-1px; border-left:none; border-top:none;}
      input, select, textarea { font-family: inherit;}
      select { appearance: none; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%231a2332' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E");
        background-repeat: no-repeat; background-position: right 12px center; padding-right: 32px;}
      .chip { display:inline-flex; align-items:center; gap:4px; padding:2px 8px; font-size:10px; font-family:'JetBrains Mono', monospace; letter-spacing:0.08em; text-transform:uppercase; font-weight:600; border:1.5px solid;}
      @media print {
        body * { visibility: hidden;}
        .print-area, .print-area * { visibility: visible;}
        .print-area { position: absolute; left:0; top:0; width: 100%; padding: 20px;}
        .no-print { display: none !important;}
      }
    `}</style>
  );
}
