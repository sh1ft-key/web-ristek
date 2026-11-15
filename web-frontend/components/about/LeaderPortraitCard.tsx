import { Image as ImageIcon, ShieldCheck } from "lucide-react";

interface LeaderPortraitCardProps {
  role: string;
  name: string;
  isPrimary?: boolean;
}

function getInitials(fullName: string) {
  return fullName
    .split("&")[0]
    .trim()
    .split(" ")
    .slice(0, 2)
    .map((name) => name[0])
    .join("")
    .toUpperCase();
}

export default function LeaderPortraitCard({
  role,
  name,
  isPrimary = false,
}: LeaderPortraitCardProps) {
  const people = name.split("&").map((person) => person.trim());

  return (
    <article
      className={`group relative aspect-[4/5] rounded-2xl overflow-hidden bg-ristek-void border-2 transition-all duration-500 hover:-translate-y-2 flex flex-col justify-between p-6 sm:p-8 shadow-2xl ${
        isPrimary
          ? "border-ristek-gold ring-4 ring-ristek-gold/15"
          : "border-ristek-deep hover:border-ristek-gold"
      }`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-ristek-deep via-ristek-void to-ristek-void opacity-95" />
      <div className="absolute inset-x-7 top-12 bottom-28 mihrab-arch border border-ristek-gold/25 bg-ristek-teal/10 flex flex-col items-center justify-center overflow-hidden group-hover:scale-105 transition-transform duration-700">
        <ImageIcon className="w-12 h-12 text-surface/15 mb-2" />
        <span className="font-mono text-6xl sm:text-7xl font-extrabold text-surface/10 select-none tracking-tighter">
          {people.map((person) => getInitials(person)).join(" • ")}
        </span>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ristek-void via-ristek-void/45 to-transparent z-10" />

      <div className="relative z-20 flex items-center justify-between">
        <span
          className={`text-[10px] font-mono font-extrabold uppercase tracking-wider px-3 py-1 rounded-xs ${
            isPrimary
              ? "bg-ristek-gold text-ristek-void"
              : "bg-ristek-teal text-surface"
          }`}
        />
        <ShieldCheck className="w-5 h-5 text-ristek-gold/80" />
      </div>

      <div className="relative z-20 space-y-2 transform transition-transform duration-500 group-hover:-translate-y-1">
        <p className="text-xs font-mono font-bold uppercase tracking-widest text-ristek-gold">
          {role}
        </p>

        {people.length > 1 ? (
          <div className="space-y-1 pt-0.5">
            {people.map((person, index) => (
              <h3
                key={person}
                className="text-xl sm:text-2xl font-extrabold text-surface leading-snug flex items-center gap-2"
              >
                <span className="text-[11px] font-mono text-ristek-gold/80">
                  0{index + 1}.
                </span>
                <span>{person}</span>
              </h3>
            ))}
          </div>
        ) : (
          <h3 className="text-2xl sm:text-3xl font-extrabold text-surface leading-tight">
            {name}
          </h3>
        )}

        <div className="w-12 h-1 bg-ristek-gold group-hover:w-full transition-all duration-500 pt-0.5" />
      </div>
    </article>
  );
}
