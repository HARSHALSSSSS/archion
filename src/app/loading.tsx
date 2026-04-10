export default function GlobalLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0a0a0a]">
      <div className="flex flex-col items-center gap-5 anim-scale-in">
        <div className="relative">
          <div className="h-9 w-9 border-2 border-white/[0.06] border-t-[#EBFA13] rounded-full animate-spin spinner-glow" />
          <div className="absolute inset-0 rounded-full bg-[#EBFA13]/[0.03] blur-xl" />
        </div>
        <div className="flex flex-col items-center gap-1.5">
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-white/25">ARCHION</span>
          <div className="flex items-center gap-1">
            <span className="accent-dot" style={{ animationDelay: '0ms' }} />
            <span className="accent-dot" style={{ opacity: 0.5, animationDelay: '200ms' }} />
            <span className="accent-dot" style={{ opacity: 0.25, animationDelay: '400ms' }} />
          </div>
        </div>
      </div>
    </div>
  );
}
