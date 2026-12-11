import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Inicia sesión | Atención Ciudadana",
  description:
    "Una plataforma para el manejo de bitácora del equipo de Atención Ciudadana.",
};

export default function SignInLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
