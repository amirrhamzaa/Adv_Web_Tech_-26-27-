type StrengthMeterProps = { password: string };

export default function StrengthMeter({ password }: StrengthMeterProps) {
  const hasLength = password.length >= 8;
  const hasUppercase = /[A-Z]/.test(password);
  const hasNumber = /\d/.test(password);
  const strength = !password ? 0 : !hasLength ? 1 : hasUppercase && hasNumber ? 3 : 2;
  const labels = ["", "Weak", "Medium", "Strong"];
  const segmentClasses = [
    "h-1.5 flex-1 rounded-full bg-slate-200",
    strength >= 1 ? "h-1.5 flex-1 rounded-full bg-red-500" : "h-1.5 flex-1 rounded-full bg-slate-200",
    strength >= 2 ? "h-1.5 flex-1 rounded-full bg-amber-400" : "h-1.5 flex-1 rounded-full bg-slate-200",
    strength >= 3 ? "h-1.5 flex-1 rounded-full bg-emerald-500" : "h-1.5 flex-1 rounded-full bg-slate-200",
  ];
  const labelClasses = {
    1: "text-xs font-semibold text-red-600",
    2: "text-xs font-semibold text-amber-600",
    3: "text-xs font-semibold text-emerald-600",
  } as const;

  return (
    <div className="space-y-2" aria-live="polite">
      <div className="flex gap-1.5">
        {segmentClasses.slice(1).map((className, index) => (
          <span key={index} className={className} />
        ))}
      </div>
      {password ? <p className={labelClasses[strength as 1 | 2 | 3]}>{labels[strength]} password</p> : null}
    </div>
  );
}
