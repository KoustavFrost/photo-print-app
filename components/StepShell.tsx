"use client";

type Status = "locked" | "active" | "done";

export default function StepShell({
  number,
  title,
  description,
  status,
  editLabel,
  onEdit,
  children,
}: {
  number: number;
  title: string;
  description: string;
  status: Status;
  editLabel?: string;
  onEdit?: () => void;
  children: React.ReactNode;
}) {
  return (
    <section
      className={`relative rounded-2xl transition-all duration-300 ${
        status === "locked" ? "glass-well opacity-50" : "glass shadow-glass"
      }`}
    >
      <div className="flex items-start gap-4 px-5 pt-5 sm:px-7 sm:pt-6">
        <div
          className={`flex h-9 w-9 flex-none items-center justify-center rounded-full font-mono text-sm font-medium transition-all ${
            status === "done"
              ? "bg-gradient-to-br from-teal to-tealDark text-white shadow-[0_4px_14px_rgba(15,179,166,0.45)]"
              : status === "active"
              ? "glass-input text-tealDark ring-2 ring-teal/50"
              : "border-2 border-ink/10 text-inkFaint"
          }`}
          aria-hidden
        >
          {status === "done" ? "✓" : number}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-tealDark">
              Step {number}
            </p>
            {status === "done" && onEdit && (
              <button
                onClick={onEdit}
                className="focus-ring rounded-md px-2 py-1 font-mono text-xs uppercase tracking-wide text-inkSoft underline decoration-ink/20 decoration-2 underline-offset-4 hover:text-tealDark"
              >
                {editLabel ?? "Change"}
              </button>
            )}
          </div>
          <h2 className="font-display text-xl font-semibold text-ink sm:text-2xl">{title}</h2>
          <p className="mt-1 text-sm text-inkSoft">{description}</p>
        </div>
      </div>
      {status !== "locked" && <div className="px-5 pb-6 pt-5 sm:px-7">{children}</div>}
    </section>
  );
}
