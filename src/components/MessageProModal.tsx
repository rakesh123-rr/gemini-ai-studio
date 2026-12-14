import { Send, X } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { Pro, ProMessage } from '../types';

interface MessageProModalProps {
  pro: Pro | null;
  messages: ProMessage[];
  onClose: () => void;
  onSendMessage: (proId: string, text: string) => void;
}

export function MessageProModal({
  pro,
  messages,
  onClose,
  onSendMessage,
}: MessageProModalProps) {
  const [draft, setDraft] = useState('');

  if (!pro) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    onSendMessage(pro.id, trimmed);
    setDraft('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Message ${pro.name}`}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close message dialog"
        className="fixed inset-0 bg-black/40 cursor-default"
      />

      <div className="relative z-10 w-full max-w-lg rounded-[6px] bg-tw-surface border border-tw-outline-variant overflow-hidden flex flex-col max-h-[85vh]">
        <div className="px-5 py-4 border-b border-tw-outline-variant bg-tw-surface-low flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-full bg-tw-primary text-tw-on-primary font-display font-semibold flex items-center justify-center shrink-0">
              {pro.initials}
            </div>
            <div className="min-w-0">
              <h2 className="text-base font-semibold text-tw-on-surface truncate">{pro.name}</h2>
              <p className="text-xs text-tw-on-surface-variant truncate">
                {pro.role} · <span className="tabular-mono">{pro.licenseNumber}</span>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="w-8 h-8 rounded-[4px] border border-tw-outline-variant flex items-center justify-center text-tw-on-surface hover:border-tw-outline cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3 min-h-[240px]">
          {messages.length === 0 ? (
            <div className="p-4 rounded-[6px] bg-tw-surface-low border border-tw-outline-variant text-sm text-tw-on-surface-variant space-y-1">
              <p className="font-medium text-tw-on-surface">
                Direct line to {pro.name}
              </p>
              <p>
                Ask about site prep, fixture compatibility, or confirm whether your home needs a specific valve or circuit rating. Typical response in under 15 minutes.
              </p>
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'homeowner' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[85%] px-4 py-2.5 rounded-[6px] text-sm leading-5 border ${
                    msg.sender === 'homeowner'
                      ? 'bg-tw-primary text-tw-on-primary border-tw-primary'
                      : 'bg-tw-surface-lowest text-tw-on-surface border-tw-outline-variant'
                  }`}
                >
                  {msg.text}
                </div>
                <span className="mt-1 tabular-mono text-[11px] text-tw-outline">
                  {msg.sender === 'homeowner' ? 'You' : pro.name.split(' ')[0]} · {msg.timestamp}
                </span>
              </div>
            ))
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-4 border-t border-tw-outline-variant bg-tw-surface-low flex items-center gap-2"
        >
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={`Write to ${pro.name.split(' ')[0]}...`}
            aria-label="Message text"
            className="flex-1 h-10 px-3.5 text-sm rounded-[6px] bg-tw-surface-lowest border border-tw-outline-variant text-tw-on-surface placeholder:text-tw-outline focus:border-tw-primary focus:outline-none"
          />
          <button
            type="submit"
            className="h-10 px-4 rounded-[6px] bg-tw-primary text-tw-on-primary hover:bg-tw-primary-container text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Send</span>
          </button>
        </form>
      </div>
    </div>
  );
}
