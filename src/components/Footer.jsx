import { useState } from 'react'
import { AlertCircle, CheckCircle2, ExternalLink, Phone, ShieldCheck } from 'lucide-react'
import { BrandMark } from './BrandMark'
import { i18n } from '../data/i18n'
import statutes from '../data/statutes.json'

const CURRENT_YEAR = new Date().getFullYear()
const FEEDBACK_ENDPOINT = 'https://formsubmit.co/ajax/himank.1423@gmail.com'

export function Footer({ lang }) {
  const t = i18n[lang]
  const [feedbackStatus, setFeedbackStatus] = useState('idle') // 'idle' | 'sending' | 'sent' | 'error'
  const [feedbackError, setFeedbackError] = useState('')

  const handleFeedbackSubmit = async (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const kind = String(formData.get('feedbackType') || 'Suggestion')
    const message = String(formData.get('feedbackMessage') || '').trim()
    if (!message) return

    setFeedbackStatus('sending')
    setFeedbackError('')

    try {
      const response = await fetch(FEEDBACK_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `NyayaPath Feedback: ${kind}`,
          _template: 'table',
          _captcha: 'false',
          feedbackType: kind,
          message,
          language: lang === 'hi' ? 'Hindi' : 'English',
        }),
      })

      const data = await response.json().catch(() => ({}))
      if (!response.ok || data.success === 'false' || data.success === false) {
        throw new Error(data.message || 'Submission failed')
      }

      form.reset()
      setFeedbackStatus('sent')
    } catch {
      setFeedbackStatus('error')
      setFeedbackError(t.footer.feedbackError)
    }
  }

  return (
    <footer className="no-print bg-canvas-alt border-t border-line mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-line">
          <div className="md:col-span-4 space-y-3">
            <BrandMark wordmark={t.brand} />
            <p className="text-[0.9rem] text-ink-muted leading-relaxed max-w-xs">
              {t.home.heroLead}
            </p>
            <p className="text-[0.78rem] text-ink-subtle font-medium">
              {t.footer.eventLabel}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-sans text-[0.76rem] font-semibold uppercase tracking-[0.08em] text-ink-subtle">
              {t.footer.colPortals}
            </h3>
            <ul className="space-y-2.5 text-[0.9rem]">
              <li>
                <a
                  href="https://nalsa.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink hover:text-accent transition-colors"
                >
                  <span>nalsa.gov.in</span>
                  <ExternalLink className="w-3.5 h-3.5 text-ink-subtle" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://madhyapradesh.nalsa.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink hover:text-accent transition-colors"
                >
                  <span>madhyapradesh.nalsa.gov.in</span>
                  <ExternalLink className="w-3.5 h-3.5 text-ink-subtle" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="tel:15100"
                  className="inline-flex items-center gap-1.5 text-accent font-semibold tabular-nums hover:text-accent-hover transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.footer.helplineLabel}</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-sans text-[0.76rem] font-semibold uppercase tracking-[0.08em] text-ink-subtle">
              {t.footer.colLegal}
            </h3>
            <ul className="space-y-2 text-[0.86rem] text-ink-muted">
              <li>{t.footer.actLabel}</li>
              <li>{t.footer.articleLabel}</li>
              <li>{t.footer.researchAnchor}</li>
              <li>
                <a
                  href={statutes.source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-ink-muted hover:text-accent underline underline-offset-4 decoration-line-strong"
                >
                  <span>{t.footer.corpusCredit}</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="font-sans text-[0.76rem] font-semibold uppercase tracking-[0.08em] text-ink-subtle">
              {t.footer.colTeam}
            </h3>
            <p className="text-[0.88rem] font-semibold text-ink">
              {t.footer.teamName}
            </p>
            <p className="text-[0.84rem] text-ink-muted leading-relaxed">
              {t.footer.teamMembers}
            </p>
          </div>
        </div>

        <section aria-labelledby="feedback-title" className="py-7 border-b border-line">
          <div className="max-w-3xl space-y-2">
            <h3 id="feedback-title" className="font-serif text-[1.35rem] font-medium text-ink">
              {t.footer.feedbackTitle}
            </h3>
            <p className="text-[0.88rem] text-ink-muted leading-relaxed">
              {t.footer.feedbackIntro}
            </p>
            {feedbackStatus === 'sent' ? (
              <div
                role="status"
                className="mt-3 rounded-xl bg-accent-soft border border-accent-line p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="inline-flex items-center gap-2.5 text-[0.92rem] font-medium text-accent">
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>{t.footer.feedbackSuccess}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setFeedbackStatus('idle')}
                  className="text-[0.84rem] font-semibold text-accent underline underline-offset-4 hover:text-accent-hover cursor-pointer self-start sm:self-auto"
                >
                  {t.footer.feedbackSendAnother}
                </button>
              </div>
            ) : (
              <form className="pt-2 space-y-3" onSubmit={handleFeedbackSubmit}>
                <label htmlFor="feedback-type" className="block text-[0.85rem] font-semibold text-ink">
                  {t.footer.feedbackTypeLabel}
                </label>
                <select
                  id="feedback-type"
                  name="feedbackType"
                  disabled={feedbackStatus === 'sending'}
                  className="w-full sm:max-w-sm min-h-[44px] px-3 rounded-xl bg-canvas border border-line text-ink disabled:opacity-60"
                >
                  <option value="Suggestion">{t.footer.feedbackSuggestion}</option>
                  <option value="Problem">{t.footer.feedbackProblem}</option>
                  <option value="Correction">{t.footer.feedbackCorrection}</option>
                  <option value="Other">{t.footer.feedbackOther}</option>
                </select>
                <label htmlFor="feedback-message" className="block text-[0.85rem] font-semibold text-ink">
                  {t.footer.feedbackMessageLabel}
                </label>
                <textarea
                  id="feedback-message"
                  name="feedbackMessage"
                  required
                  disabled={feedbackStatus === 'sending'}
                  maxLength={5000}
                  rows={4}
                  placeholder={t.footer.feedbackPlaceholder}
                  className="w-full rounded-xl px-3.5 py-3 bg-canvas border border-line text-ink placeholder:text-ink-subtle disabled:opacity-60"
                />
                <p className="text-[0.8rem] text-ink-subtle leading-relaxed">
                  {t.footer.feedbackPrivacy}
                </p>
                {feedbackStatus === 'error' && feedbackError && (
                  <p role="alert" className="inline-flex items-center gap-2 text-[0.85rem] text-caution font-medium">
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{feedbackError}</span>
                  </p>
                )}
                <div>
                  <button
                    type="submit"
                    disabled={feedbackStatus === 'sending'}
                    className="min-h-[44px] px-5 rounded-xl bg-accent hover:bg-accent-hover disabled:opacity-60 disabled:cursor-not-allowed text-on-accent text-[0.9rem] font-semibold transition-colors cursor-pointer"
                  >
                    {feedbackStatus === 'sending' ? t.footer.feedbackSending : t.footer.feedbackSubmit}
                  </button>
                </div>
              </form>
            )}
          </div>
        </section>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[0.82rem] text-ink-subtle">
          <div className="inline-flex items-center gap-2 font-medium text-ink-muted">
            <ShieldCheck className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
            <span>{t.footer.privacyLine}</span>
          </div>
          <p>{t.noticeRibbon.split('—')[0].trim()} · {CURRENT_YEAR}</p>
        </div>
      </div>
    </footer>
  )
}
