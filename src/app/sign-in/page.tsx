import { LoginForm } from "@/components/login-form";

export default function LoginPage() {
  return (
    <div className="flex min-h-svh flex-wrap gap-5 bg-uzu-fondo p-5">
      <div className="flex flex-[1_1_520px] flex-col justify-between rounded-[40px] bg-uzu-cian p-13">
        <div className="flex items-center gap-3">
          <div className="size-9 rounded-full bg-black" />
          <div>
            <p className="font-display font-extrabold">Atención Ciudadana</p>
            <p className="text-xs text-uzu-gris">Gobierno de Zapopan</p>
          </div>
        </div>
        <div>
          <h1 className="font-display font-bold text-6xl">
            Cada reporte,{" "}
            <span className="rounded-full bg-black px-4 text-white">a tiempo</span>{" "}
            y con seguimiento.
          </h1>
          <p className="mt-6 max-w-[520px] text-lg text-uzu-tinta">
            Recibe, canaliza y da seguimiento a los reportes ciudadanos desde un solo lugar.
          </p>
        </div>
        <p className="text-sm text-uzu-tinta">Desarrollado por Uzu Digital</p>
      </div>
      <div className="grid flex-[1_1_420px] place-items-center rounded-[40px] bg-white p-13">
        <div className="w-full max-w-[400px]">
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
