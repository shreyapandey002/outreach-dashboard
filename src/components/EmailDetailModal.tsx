import React from 'react';
import {
  X,
  Mail,
  CheckCircle2,
  AlertTriangle,
  MousePointerClick,
  MailOpen,
  Calendar,
  Hash,
  Send,
  User,
  ShieldCheck,
  Code2,
} from 'lucide-react';
import { EmailRecord } from '../types/email';
import { StatusBadge } from './StatusBadge';
import { formatDate } from '../utils/formatters';

interface EmailDetailModalProps {
  email: EmailRecord | null;
  onClose: () => void;
}

export const EmailDetailModal: React.FC<EmailDetailModalProps> = ({ email, onClose }) => {
  if (!email) return null;

  const recipient = email.recipient || email.recipient_email || '—';
  const subject = email.subject || '(No Subject)';
  const campaign = email.campaign_id || '—';
  const prospect = email.prospect_id || '—';
  const sgId = email.sg_message_id || email.sendgrid_message_id || '—';
  const sentAt = email.sent_at || email.created_at;

  const isDelivered = Boolean(email.delivered);
  const isOpened = Boolean(email.opened) || (email.open_count ?? 0) > 0;
  const isClicked = Boolean(email.clicked) || (email.click_count ?? 0) > 0;
  const isBounced = Boolean(email.bounce || email.bounced);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-2xl shadow-black/80">
        {/* Header Bar */}
        <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4 bg-slate-950/50">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
              <Mail className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white">Email Details</h2>
              <p className="text-[11px] text-slate-400">Record inspector and engagement timeline</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="max-h-[80vh] overflow-y-auto p-6 space-y-6">
          {/* Main Card */}
          <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4 space-y-3">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                  Recipient
                </span>
                <p className="text-base font-bold text-white flex items-center gap-1.5">
                  <User className="h-4 w-4 text-indigo-400" />
                  {recipient}
                </p>
              </div>
              <StatusBadge status={email.status} />
            </div>

            <div className="pt-2 border-t border-slate-800/80">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Subject
              </span>
              <p className="text-sm font-medium text-slate-200 mt-0.5">{subject}</p>
            </div>
          </div>

          {/* Key Indicators Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-xl border border-slate-800/80 bg-slate-950/40 p-3">
              <span className="text-[10px] font-medium text-slate-400 flex items-center gap-1">
                <CheckCircle2 className={`h-3.5 w-3.5 ${isDelivered ? 'text-emerald-400' : 'text-slate-600'}`} />
                Delivered
              </span>
              <span className={`text-xs font-bold block mt-1 ${isDelivered ? 'text-emerald-400' : 'text-slate-500'}`}>
                {isDelivered ? 'Yes' : 'No'}
              </span>
            </div>

            <div className="rounded-xl border border-slate-800/80 bg-slate-950/40 p-3">
              <span className="text-[10px] font-medium text-slate-400 flex items-center gap-1">
                <MailOpen className={`h-3.5 w-3.5 ${isOpened ? 'text-purple-400' : 'text-slate-600'}`} />
                Opened
              </span>
              <span className={`text-xs font-bold block mt-1 ${isOpened ? 'text-purple-400' : 'text-slate-500'}`}>
                {email.open_count ? `${email.open_count} Opens` : isOpened ? 'Yes' : 'No'}
              </span>
            </div>

            <div className="rounded-xl border border-slate-800/80 bg-slate-950/40 p-3">
              <span className="text-[10px] font-medium text-slate-400 flex items-center gap-1">
                <MousePointerClick className={`h-3.5 w-3.5 ${isClicked ? 'text-indigo-400' : 'text-slate-600'}`} />
                Clicked
              </span>
              <span className={`text-xs font-bold block mt-1 ${isClicked ? 'text-indigo-400' : 'text-slate-500'}`}>
                {email.click_count ? `${email.click_count} Clicks` : isClicked ? 'Yes' : 'No'}
              </span>
            </div>

            <div className="rounded-xl border border-slate-800/80 bg-slate-950/40 p-3">
              <span className="text-[10px] font-medium text-slate-400 flex items-center gap-1">
                <AlertTriangle className={`h-3.5 w-3.5 ${isBounced ? 'text-red-400' : 'text-slate-600'}`} />
                Bounced
              </span>
              <span className={`text-xs font-bold block mt-1 ${isBounced ? 'text-red-400' : 'text-slate-500'}`}>
                {isBounced ? 'Yes' : 'No'}
              </span>
            </div>
          </div>

          {/* Details Table Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl border border-slate-800/80 bg-slate-950/40 p-4">
            <div className="space-y-1">
              <span className="text-[10px] font-semibold text-slate-500 flex items-center gap-1">
                <Hash className="h-3 w-3 text-slate-400" /> Campaign ID
              </span>
              <p className="text-xs font-mono text-slate-300 bg-slate-900 rounded-md p-1.5 border border-slate-800 truncate">
                {campaign}
              </p>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] font-semibold text-slate-500 flex items-center gap-1">
                <User className="h-3 w-3 text-slate-400" /> Prospect ID
              </span>
              <p className="text-xs font-mono text-slate-300 bg-slate-900 rounded-md p-1.5 border border-slate-800 truncate">
                {prospect}
              </p>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] font-semibold text-slate-500 flex items-center gap-1">
                <Calendar className="h-3 w-3 text-slate-400" /> Sent At
              </span>
              <p className="text-xs font-medium text-slate-300 bg-slate-900 rounded-md p-1.5 border border-slate-800">
                {formatDate(sentAt)}
              </p>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] font-semibold text-slate-500 flex items-center gap-1">
                <ShieldCheck className="h-3 w-3 text-slate-400" /> SendGrid Message ID
              </span>
              <p className="text-xs font-mono text-slate-300 bg-slate-900 rounded-md p-1.5 border border-slate-800 truncate">
                {sgId}
              </p>
            </div>
          </div>

          {/* JSON Payload Inspector */}
          <div className="rounded-2xl border border-slate-800 bg-slate-950 p-4">
            <div className="flex items-center gap-2 mb-2 text-xs font-bold text-slate-300">
              <Code2 className="h-4 w-4 text-indigo-400" /> Raw Metadata Record
            </div>
            <pre className="text-[11px] font-mono text-indigo-300/90 bg-slate-900 p-3 rounded-xl border border-slate-800/80 overflow-x-auto max-h-40 leading-relaxed">
              {JSON.stringify(email, null, 2)}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
