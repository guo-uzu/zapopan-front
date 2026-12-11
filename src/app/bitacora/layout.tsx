import type { Metadata } from "next";
import { Toaster } from "@/components/ui/sonner";
import { AppShell } from "@/components/app-shell";

export const metadata: Metadata = {
  title: "Bitacora de reportes | Atención Ciudadana",
  description:
    "Una plataforma para el manejo de bitácora del equipo de Atención Ciudadana.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AppShell>
      <div className="page-frame py-8">{children}</div>
      <Toaster />
    </AppShell>
  );
}
