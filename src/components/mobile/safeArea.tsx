export function SafeArea({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-neutral-light pt-safe-top pb-[calc(64px+env(safe-area-inset-bottom))] md:pb-0">
      {children}
    </div>
  );
}