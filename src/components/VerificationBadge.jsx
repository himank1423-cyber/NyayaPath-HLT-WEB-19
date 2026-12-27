import { CheckCircle2, AlertCircle } from 'lucide-react';

export function VerificationBadge({ status, lang }) {
  const s = (status || '').toLowerCase();
  const isVerified = s.startsWith('verified');
  const label = isVerified
    ? lang === 'hi'
      ? 'जांचा गया'
      : 'Checked'
    : lang === 'hi'
      ? status.includes('Partial')
        ? 'अधूरा — फ़ोन करके पक्का करें'
        : 'दफ़्तर में पक्का करें'
      : status.includes('Partial')
        ? 'Partial — please confirm'
        : 'Needs checking';

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${
        isVerified
          ? 'bg-[var(--np-teal-soft)] text-[var(--np-teal)] border-[var(--np-border)]'
          : 'bg-[var(--np-accent-soft)] text-[var(--np-accent-ink)] border-[var(--np-border)]'
      }`}
    >
      {isVerified ? (
        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      ) : (
        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      )}
      <span>{label}</span>
    </span>
  );
}
