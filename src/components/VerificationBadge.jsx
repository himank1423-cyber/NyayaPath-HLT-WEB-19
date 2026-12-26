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
          ? 'bg-[#EBF4F3] text-[#1F6562] border-[#BDD9D6]'
          : 'bg-[#FBF4E7] text-[#8F5F10] border-[#EED29E]'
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
