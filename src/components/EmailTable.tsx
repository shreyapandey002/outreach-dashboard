import React, { useState } from 'react';
import {
  Mail,
  Check,
  X,
  Eye,
  MousePointerClick,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ArrowUpDown,
} from 'lucide-react';
import { EmailRecord } from '../types/email';
import { StatusBadge } from './StatusBadge';
import { formatDate, truncateText } from '../utils/formatters';
import { EmailDetailModal } from './EmailDetailModal';

interface EmailTableProps {
  emails: EmailRecord[];
  loading?: boolean;
}

export const EmailTable: React.FC<EmailTableProps> = ({ emails, loading = false }) => {
  const [selectedEmail, setSelectedEmail] = useState<EmailRecord | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const pageSize = 10;

  const totalPages = Math.max(1, Math.ceil(emails.length / pageSize));
  const startIndex = (currentPage - 1) * pageSize;
  const pageEmails = emails.slice(startIndex, startIndex + pageSize);

  return (
    <>
      <div className="rounded-2xl border border-slate-800/80 bg-slate-900/60 backdrop-blur-xl shadow-xl shadow-black/20 overflow-hidden mb-8">
        {/* Table Header Controls */}
        <div className="flex items-center justify-between border-b border-slate-800/80 px-5 py-4 bg-slate-950/40">
          <div>
            <h3 className="text-base font-bold text-white">Outreach Email Logs</h3>
            <p className="text-xs text-slate-400">Detailed list of sent email records and engagement status</p>
          </div>
          <span className="rounded-full bg-indigo-500/10 border border-indigo-500/20 px-3 py-1 text-xs font-semibold text-indigo-400">
            {emails.length} total records
          </span>
        </div>

        {/* Responsive Table Wrapper */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/60 text-slate-400 uppercase tracking-wider font-semibold text-[11px]">
                <th className="px-4 py-3.5 whitespace-nowrap">Recipient</th>
                <th className="px-4 py-3.5 whitespace-nowrap">Subject</th>
                <th className="px-4 py-3.5 whitespace-nowrap">Campaign ID</th>
                <th className="px-4 py-3.5 whitespace-nowrap">Prospect ID</th>
                <th className="px-4 py-3.5 whitespace-nowrap">Status</th>
                <th className="px-3 py-3.5 text-center whitespace-nowrap">Delivered</th>
                <th className="px-3 py-3.5 text-center whitespace-nowrap">Opened</th>
                <th className="px-3 py-3.5 text-center whitespace-nowrap">Clicked</th>
                <th className="px-3 py-3.5 text-center whitespace-nowrap">Bounce</th>
                <th className="px-3 py-3.5 text-center whitespace-nowrap">Opens</th>
                <th className="px-3 py-3.5 text-center whitespace-nowrap">Clicks</th>
                <th className="px-4 py-3.5 whitespace-nowrap">Sent At</th>
                <th className="px-4 py-3.5 whitespace-nowrap">Latest Event</th>
                <th className="px-3 py-3.5 text-right whitespace-nowrap">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-medium text-slate-200">
              {pageEmails.map((row, idx) => {
                const recipient = row.recipient || row.recipient_email || '—';
                const subject = row.subject || '(No Subject)';
                const campaign = row.campaign_id || '—';
                const prospect = row.prospect_id || '—';
                const isDelivered = Boolean(row.delivered);
                const isOpened = Boolean(row.opened) || (row.open_count ?? 0) > 0;
                const isClicked = Boolean(row.clicked) || (row.click_count ?? 0) > 0;
                const isBounced = Boolean(row.bounce || row.bounced);
                const sentAt = row.sent_at || row.created_at;
                const latestEvent = row.latest_event || row.status || '—';

                return (
                  <tr
                    key={row.id || row.email_id || idx}
                    onClick={() => setSelectedEmail(row)}
                    className="group hover:bg-slate-800/50 transition-colors cursor-pointer"
                  >
                    {/* Recipient */}
                    <td className="px-4 py-3.5 whitespace-nowrap font-medium text-slate-100">
                      <div className="flex items-center gap-2">
                        <Mail className="h-3.5 w-3.5 text-indigo-400 shrink-0" />
                        <span className="truncate max-w-[180px]">{recipient}</span>
                      </div>
                    </td>

                    {/* Subject */}
                    <td className="px-4 py-3.5 whitespace-nowrap font-normal text-slate-200" title={subject}>
                      {truncateText(subject, 28)}
                    </td>

                    {/* Campaign ID */}
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <span className="rounded border border-slate-800 bg-slate-950 px-2 py-0.5 font-mono text-[11px] text-slate-400">
                        {truncateText(campaign, 12)}
                      </span>
                    </td>

                    {/* Prospect ID */}
                    <td className="px-4 py-3.5 whitespace-nowrap font-mono text-slate-400 text-[11px]">
                      {truncateText(prospect, 12)}
                    </td>

                    {/* Status */}
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <StatusBadge status={row.status} />
                    </td>

                    {/* Delivered */}
                    <td className="px-3 py-3.5 text-center whitespace-nowrap">
                      {isDelivered ? (
                        <span className="inline-flex items-center justify-center h-5 w-5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          <Check className="h-3 w-3" />
                        </span>
                      ) : (
                        <span className="text-slate-600">—</span>
                      )}
                    </td>

                    {/* Opened */}
                    <td className="px-3 py-3.5 text-center whitespace-nowrap">
                      {isOpened ? (
                        <span className="inline-flex items-center justify-center h-5 w-5 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20">
                          <Eye className="h-3 w-3" />
                        </span>
                      ) : (
                        <span className="text-slate-600">—</span>
                      )}
                    </td>

                    {/* Clicked */}
                    <td className="px-3 py-3.5 text-center whitespace-nowrap">
                      {isClicked ? (
                        <span className="inline-flex items-center justify-center h-5 w-5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                          <MousePointerClick className="h-3 w-3" />
                        </span>
                      ) : (
                        <span className="text-slate-600">—</span>
                      )}
                    </td>

                    {/* Bounce */}
                    <td className="px-3 py-3.5 text-center whitespace-nowrap">
                      {isBounced ? (
                        <span className="inline-flex items-center justify-center h-5 w-5 rounded-full bg-red-500/10 text-red-400 border border-red-500/20">
                          <AlertTriangle className="h-3 w-3" />
                        </span>
                      ) : (
                        <span className="text-slate-600">—</span>
                      )}
                    </td>

                    {/* Open Count */}
                    <td className="px-3 py-3.5 text-center whitespace-nowrap font-mono text-slate-300">
                      {row.open_count ?? (isOpened ? 1 : 0)}
                    </td>

                    {/* Click Count */}
                    <td className="px-3 py-3.5 text-center whitespace-nowrap font-mono text-slate-300">
                      {row.click_count ?? (isClicked ? 1 : 0)}
                    </td>

                    {/* Sent At */}
                    <td className="px-4 py-3.5 whitespace-nowrap text-slate-400 font-normal">
                      {formatDate(sentAt)}
                    </td>

                    {/* Latest Event */}
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <span className="rounded bg-slate-800/80 px-2 py-0.5 text-[11px] font-medium text-slate-300 capitalize">
                        {latestEvent}
                      </span>
                    </td>

                    {/* Action */}
                    <td className="px-3 py-3.5 text-right whitespace-nowrap">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedEmail(row);
                        }}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-400 hover:text-indigo-300 hover:underline"
                      >
                        Inspect <ExternalLink className="h-3 w-3" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-slate-800/80 px-5 py-3 bg-slate-950/40">
            <span className="text-xs text-slate-400">
              Page <strong className="text-white">{currentPage}</strong> of{' '}
              <strong className="text-white">{totalPages}</strong>
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1 text-xs font-semibold text-slate-300 hover:bg-slate-800 disabled:opacity-40 transition-colors"
              >
                <ChevronLeft className="h-3.5 w-3.5" /> Prev
              </button>
              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1 text-xs font-semibold text-slate-300 hover:bg-slate-800 disabled:opacity-40 transition-colors"
              >
                Next <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Modal Inspector */}
      <EmailDetailModal
        email={selectedEmail}
        onClose={() => setSelectedEmail(null)}
      />
    </>
  );
};
