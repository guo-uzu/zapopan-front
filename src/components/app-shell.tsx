import { AppTopbar } from "@/components/app-topbar"

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-svh bg-uzu-fondo">
      <AppTopbar />
      {children}
    </div>
  )
}
