import type { ReactNode } from "react";

type Tone = "default" | "dark" | "tint";

const tones: Record<Tone, string> = {
  default: "bg-white",
  dark: "bg-black text-white",
  tint: "bg-uzu-cian-c",
};

type Props = {
  label: string;
  value: ReactNode;
  note?: ReactNode;
  tone?: Tone;
};

export function KpiCard({ label, value, note, tone = "default" }: Props) {
  return (
    <div className={`rounded-[32px] p-5.5 ${tones[tone]}`}>
      {/* inline color: .lbl's gray would otherwise win over the dark tone's label color */}
      <p className="lbl" style={tone === "dark" ? { color: "#adecf9" } : undefined}>
        {label}
      </p>
      <p className="font-num font-extrabold text-[44px] leading-none my-2">{value}</p>
      {note && <div className="text-sm opacity-75">{note}</div>}
    </div>
  );
}
