export function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100">
      <div className="max-w-[1400px] mx-auto py-3 px-6 flex flex-col md:flex-row items-center justify-between text-[13px] font-bold text-slate-400 tracking-tight">
        <div className="opacity-70">© 2026 Nestangle Technologies Inc.</div>
        <div className="py-4 md:py-0 text-[#1A2E44]/40 font-bold uppercase tracking-[0.2em] text-[10px]">properties.nestangle.com</div>
        <div className="flex gap-10">
          <a href="#" className="hover:text-primary transition-colors">Support</a>
          <a href="#" className="hover:text-primary transition-colors">Terms</a>
          <a href="#" className="hover:text-primary transition-colors">Privacy</a>
        </div>
      </div>
    </footer>
  );
}
