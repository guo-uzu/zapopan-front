export function Loader() {
  return (
    <div role="status" aria-live="polite" className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-white text-black font-bold text-sm">
      <svg className="cargando-u w-14 h-auto" viewBox="0 0 877.88 851.94" aria-hidden="true">
        <path fill="currentColor" d="M877.88,413c0,242.03-196.91,438.94-438.94,438.94S0,655.03,0,413V0h287.3v413c0,83.61,68.03,151.64,151.64,151.64s151.63-68.03,151.63-151.64V0h287.31V413Z" />
      </svg>
      <span>Cargando…</span>
    </div>
  );
}
