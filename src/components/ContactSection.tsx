import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import { InquiryRecord, PROFILE_INFO } from '../data/portfolioData';
import {
  createInquiryRecord,
  InquiryValidationErrors,
  validateInquiryForm,
} from '../utils/portfolioLogic';

interface ContactSectionProps {
  prefillTopic: string | null;
  onInquirySubmitted: (record: InquiryRecord) => void;
}

export function ContactSection({
  prefillTopic,
  onInquirySubmitted,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [channelOrStoreUrl, setChannelOrStoreUrl] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<InquiryRecord | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (prefillTopic) {
      setSubmittedRecord(null);
      setMessage(
        `Hi Umer, I'd like to discuss ${prefillTopic}. Here is a quick overview of my goals:`
      );
    }
  }, [prefillTopic]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateInquiryForm({
      name,
      email,
      channelOrStoreUrl,
      message,
    });
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      return;
    }

    const record = createInquiryRecord({
      name,
      email,
      channelOrStoreUrl,
      scope: prefillTopic || 'Discovery Audit',
      message,
    });
    onInquirySubmitted(record);
    setSubmittedRecord(record);
    setName('');
    setEmail('');
    setChannelOrStoreUrl('');
    setMessage('');
    setErrors({});
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative w-full max-w-[1120px] mx-auto px-6 md:px-8 py-16 md:py-24 border-t border-white/[0.06]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Direct Contact Details */}
        <div className="lg:col-span-5 space-y-7">
          <div className="space-y-3">
            <p className="text-xs sm:text-sm font-medium text-[#A362FF]">Contact</p>
            <h2
              id="contact-heading"
              className="font-display text-3xl sm:text-[36px] font-medium tracking-[-0.02em] text-white"
            >
              Let&apos;s Work Together
            </h2>
            <p className="text-sm sm:text-[15px] text-[#D4CBE7] leading-[1.75]">
              Ready to automate your success or scale your Shopify store? Fill out the form
              or reach out directly.
            </p>
          </div>

          <div className="space-y-4 text-sm border-y border-white/[0.08] py-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <a
                href={`mailto:${PROFILE_INFO.email}`}
                className="inline-flex items-center gap-2.5 text-white hover:text-[#C59BFF] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#A362FF] shrink-0" aria-hidden="true" />
                <span>{PROFILE_INFO.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="text-xs text-[#B8AED0] hover:text-white underline underline-offset-4 cursor-pointer"
              >
                {copiedEmail ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div>
              <a
                href={PROFILE_INFO.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 text-[#E6E0F3] hover:text-[#C59BFF] transition-colors font-mono tabular-nums"
              >
                <MessageCircle className="w-4 h-4 text-[#A362FF] shrink-0" aria-hidden="true" />
                <span>{PROFILE_INFO.phone}</span>
              </a>
            </div>

            <p className="flex items-start gap-2.5 text-[#CFC7E3]">
              <MapPin className="w-4 h-4 text-[#A362FF] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{PROFILE_INFO.location}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PROFILE_INFO.email}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-[#1A0B2E] hover:bg-[#2C1250] border border-white/[0.12] hover:border-[#A362FF]/50 text-sm font-medium text-white transition-colors whitespace-nowrap shrink-0"
            >
              <Send className="w-4 h-4 text-[#C59BFF]" aria-hidden="true" />
              <span>Email</span>
            </a>

            <a
              href={PROFILE_INFO.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-[#1A0B2E] hover:bg-[#2C1250] border border-white/[0.12] hover:border-[#A362FF]/50 text-sm font-medium text-white transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 text-[#C59BFF]" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Right Column: Discovery Audit Form */}
        <div className="lg:col-span-7 rounded-2xl border border-white/[0.1] bg-[#1A0B2E] p-6 sm:p-8 shadow-[0_18px_50px_rgba(7,2,18,0.5)]">
          {submittedRecord ? (
            <div
              data-testid="inquiry-confirmation"
              className="py-6 space-y-5"
              role="status"
              aria-live="polite"
            >
              <div className="inline-flex items-center gap-2 text-[#C59BFF] text-sm font-medium">
                <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                <span>Discovery Audit Received</span>
              </div>

              <h3 className="font-display text-2xl font-medium text-white">
                Thank you, {submittedRecord.name}. Your request is logged.
              </h3>

              <p className="text-sm text-[#CFC7E3] leading-relaxed max-w-xl">
                I have recorded your inquiry under{' '}
                <span className="font-mono text-white">{submittedRecord.email}</span>
                {submittedRecord.channelOrStoreUrl ? (
                  <>
                    {' '}
                    for{' '}
                    <span className="font-mono text-[#C59BFF]">
                      {submittedRecord.channelOrStoreUrl}
                    </span>
                  </>
                ) : null}
                . Expect a personal reply with next steps within 24–48 hours.
              </p>

              <button
                type="button"
                onClick={() => setSubmittedRecord(null)}
                className="inline-flex items-center justify-center px-5 py-2.5 min-h-[44px] text-sm font-medium text-white bg-[#2C1250] hover:bg-[#3F1B72] border border-[#693B93] rounded-lg transition-colors cursor-pointer"
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="inquiry-name"
                    className="block text-sm font-medium text-[#E6E0F3]"
                  >
                    Full Name
                  </label>
                  <input
                    id="inquiry-name"
                    name="name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Full Name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'inquiry-name-error' : undefined}
                    className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg bg-[#11071F] border border-white/[0.12] text-sm text-white placeholder:text-[#9E92B8]/70 focus:border-[#A362FF] focus:outline-none"
                  />
                  {errors.name && (
                    <p id="inquiry-name-error" className="text-xs text-[#FCA5A5]" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="inquiry-email"
                    className="block text-sm font-medium text-[#E6E0F3]"
                  >
                    Email Address
                  </label>
                  <input
                    id="inquiry-email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="Email Address"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'inquiry-email-error' : undefined}
                    className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg bg-[#11071F] border border-white/[0.12] text-sm text-white placeholder:text-[#9E92B8]/70 focus:border-[#A362FF] focus:outline-none"
                  />
                  {errors.email && (
                    <p id="inquiry-email-error" className="text-xs text-[#FCA5A5]" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="inquiry-url"
                  className="block text-sm font-medium text-[#E6E0F3]"
                >
                  Channel / Store URL (optional)
                </label>
                <input
                  id="inquiry-url"
                  name="channelOrStoreUrl"
                  type="text"
                  value={channelOrStoreUrl}
                  onChange={(e) => {
                    setChannelOrStoreUrl(e.target.value);
                    if (errors.channelOrStoreUrl) {
                      setErrors((prev) => ({ ...prev, channelOrStoreUrl: undefined }));
                    }
                  }}
                  placeholder="https://yourstore.com or @YourChannel"
                  aria-invalid={Boolean(errors.channelOrStoreUrl)}
                  aria-describedby={errors.channelOrStoreUrl ? 'inquiry-url-error' : undefined}
                  className="w-full px-3.5 py-2.5 min-h-[44px] rounded-lg bg-[#11071F] border border-white/[0.12] text-sm text-white placeholder:text-[#9E92B8]/70 focus:border-[#A362FF] focus:outline-none"
                />
                {errors.channelOrStoreUrl && (
                  <p id="inquiry-url-error" className="text-xs text-[#FCA5A5]" role="alert">
                    {errors.channelOrStoreUrl}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="inquiry-message"
                  className="block text-sm font-medium text-[#E6E0F3]"
                >
                  Tell me about your project
                </label>
                <textarea
                  id="inquiry-message"
                  name="message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Tell me about your project..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'inquiry-message-error' : undefined}
                  className="w-full px-3.5 py-3 rounded-lg bg-[#11071F] border border-white/[0.12] text-sm text-white placeholder:text-[#9E92B8]/70 focus:border-[#A362FF] focus:outline-none resize-y"
                />
                {errors.message && (
                  <p id="inquiry-message-error" className="text-xs text-[#FCA5A5]" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <p className="text-xs text-[#A89EC2]">
                  Direct response via email or WhatsApp.
                </p>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-sm font-semibold text-white bg-[#763CAC] hover:bg-[#8949C6] border border-[#A362FF]/60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Launch Discovery Audit</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
