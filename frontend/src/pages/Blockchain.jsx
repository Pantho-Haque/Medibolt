import React, { useState, useEffect, useMemo } from 'react';
import { getAllBlocks } from '../services/BlockchainService';
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx'

const badgeColors = {
  patient: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  doctor: 'bg-indigo-100 text-indigo-800 border-indigo-300',
  hospital: 'bg-amber-100 text-amber-800 border-amber-300',
  default: 'bg-gray-100 text-gray-800 border-gray-300',
}

const actionColors = {
  create: 'bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-200',
  update: 'bg-purple-50 text-purple-700 ring-1 ring-inset ring-purple-200',
  delete: 'bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200',
  authorize: 'bg-green-50 text-green-700 ring-1 ring-inset ring-green-200',
  revoke: 'bg-yellow-50 text-yellow-700 ring-1 ring-inset ring-yellow-200',
  login: 'bg-slate-50 text-slate-700 ring-1 ring-inset ring-slate-200',
  logout: 'bg-slate-50 text-slate-700 ring-1 ring-inset ring-slate-200',
}

function shortHash(h) {
  if (!h) return '-';
  const s = String(h);
  return s.length > 16 ? `${s.slice(0, 10)}…${s.slice(-8)}` : s;
}

function toDate(ts) {
  if (!ts) return '-';
  // ts can be ISO string or epoch ms
  const d = new Date(ts);
  if (Number.isNaN(d.getTime())) return '-';
  return d.toLocaleString();
}

async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch (e) {
    // noop
  }
}

const EmptyState = ({ title, subtitle }) => (
  <div className="flex flex-col items-center justify-center rounded-xl p-10 bg-white shadow dark:bg-gray-800">
    <div className="text-5xl mb-3">🔗</div>
    <div className="text-lg font-semibold">{title}</div>
    <div className="text-gray-500 mt-1 text-center max-w-md">{subtitle}</div>
  </div>
);

const Stat = ({ label, value, hint }) => (
  <div className="rounded-xl bg-white shadow-md p-4 dark:bg-gray-800">
    <div className="text-xs uppercase tracking-wide text-gray-500">{label}</div>
    <div className="text-2xl font-bold mt-1">{value}</div>
    {hint && <div className="text-xs text-gray-400 mt-1">{hint}</div>}
  </div>
);

const BlockCard = ({ block, index }) => {
  const isGenesis = index === 0;
  const d = block?.data || {};
  const initiatorType = (d?.initiator_type || 'default');
  const badgeCls = badgeColors[initiatorType] || badgeColors.default;
  const action = d?.action;
  const actionCls = actionColors[action] || 'bg-gray-50 text-gray-700 ring-1 ring-inset ring-gray-200';

  return (
    <div className="relative">
      <div className="absolute left-[-12px] top-4 bottom-4 w-px bg-gradient-to-b from-primary-300 to-gray-200 hidden md:block" />
      <div className="group bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow dark:bg-gray-800">
        <details className="rounded-xl">
          <summary className="flex items-center justify-between gap-3 px-4 py-2 cursor-pointer list-none">
            <div className="flex items-center gap-3 min-w-0">
              <div className="h-7 w-7 rounded-md bg-gradient-to-br from-primary-500 to-primary-600 text-white grid place-items-center text-xs font-semibold shadow-sm">
                {isGenesis ? 'G' : index}
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold truncate">{isGenesis ? 'Genesis' : 'Block'}</div>
                <div className="text-[11px] text-gray-500">{toDate(block?.timestamp)}</div>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className={`text-[10px] px-2 py-0.5 rounded-full border ${badgeCls}`}>{(d?.initiator_type || 'system').toString()}</span>
              {action && (
                <span className={`text-[10px] px-2 py-0.5 rounded-full ${actionCls}`}>{action}</span>
              )}
              <span className="hidden sm:inline text-[10px] bg-primary-50 text-primary-700 px-2 py-0.5 rounded-full">
                {isGenesis ? 'Genesis' : `⛏️ ${block?.mining_time ?? '-'} ms`}
              </span>
              <span className="font-mono text-[11px] text-gray-600 dark:text-gray-300" title={block?.current_hash}>{shortHash(block?.current_hash)}</span>
              <svg className="h-4 w-4 text-gray-400 group-open:rotate-180 transition-transform" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.06l3.71-3.83a.75.75 0 111.08 1.04l-4.25 4.38a.75.75 0 01-1.08 0L5.25 8.27a.75.75 0 01-.02-1.06z" clipRule="evenodd" />
              </svg>
            </div>
          </summary>

          <div className="px-4 pt-2 pb-3 border-t border-gray-100 dark:border-gray-700">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <div className="text-xs text-gray-500">Block ID</div>
                <div className="font-mono break-all text-[11px] rounded p-2 flex items-center justify-between gap-2">
                  <span>{block?.id}</span>
                  <button className="text-xs text-primary-700 hover:text-primary-900" onClick={() => copy(block?.id)}>Copy</button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-xs text-gray-500">Nonce</div>
                  <div className="font-medium">{block?.nonce}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500">Difficulty</div>
                  <div className="font-medium">{block?.difficulty}</div>
                </div>
              </div>

              <div className="md:col-span-2">
                <div className="text-xs text-gray-500">Previous Hash</div>
                <div className="font-mono text-[11px] rounded p-2 flex items-center justify-between gap-2 break-all">
                  <span title={block?.prev_hash}>{shortHash(block?.prev_hash)}</span>
                  <button className="text-xs text-primary-700 hover:text-primary-900" onClick={() => copy(block?.prev_hash)}>Copy</button>
                </div>
              </div>
              <div className="md:col-span-2">
                <div className="text-xs text-gray-500">Current Hash</div>
                <div className="font-mono text-[11px] rounded p-2 flex items-center justify-between gap-2 break-all">
                  <span title={block?.current_hash}>{shortHash(block?.current_hash)}</span>
                  <button className="text-xs text-primary-700 hover:text-primary-900" onClick={() => copy(block?.current_hash)}>Copy</button>
                </div>
              </div>
            </div>

            {d && (Array.isArray(d) ? d.length > 0 : Object.keys(d).length > 0) && (
              <div className="mt-3">
                <details className="rounded-lg">
                  <summary className="cursor-pointer list-none px-3 py-1.5 text-sm font-medium text-gray-700 flex items-center justify-between">
                    <span>Transaction Data</span>
                    <span className="text-xs text-gray-500">click to expand</span>
                  </summary>
                  <div className="px-3 pb-3">
                    <pre className="text-[11px] overflow-auto leading-5">{JSON.stringify(d, null, 2)}</pre>
                  </div>
                </details>
              </div>
            )}
          </div>
        </details>
      </div>
    </div>
  );
};

const Blockchain = () => {
  const [blocks, setBlocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState('');
  const [type, setType] = useState('all');

  useEffect(() => {
    const fetchBlocks = async () => {
      try {
        const data = await getAllBlocks();
        setBlocks(data?.chain || []);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch blockchain data');
        setLoading(false);
        console.error(err);
      }
    };

    fetchBlocks();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (blocks || []).filter((b) => {
      const d = b?.data || {};
      const t = (d?.initiator_type || '').toString().toLowerCase();
      if (type !== 'all' && t !== type) return false;
      if (!q) return true;
      const hay = [
        b?.id,
        b?.current_hash,
        b?.prev_hash,
        String(b?.difficulty),
        String(b?.nonce),
        d?.action,
        d?.action_on,
        d?.initiator_id,
        d?.initiator_type,
      ]
        .filter(Boolean)
        .join(' ') // to string
        .toLowerCase();
      return hay.includes(q);
    });
  }, [blocks, query, type]);

  const stats = useMemo(() => {
    if (!blocks?.length) return { len: 0, avgMs: 0, minDiff: 0, maxDiff: 0, head: '-' };
    const times = blocks.map((b) => Number(b?.mining_time || 0)).filter((n) => !Number.isNaN(n));
    const diffs = blocks.map((b) => Number(b?.difficulty || 0)).filter((n) => !Number.isNaN(n));
    const avgMs = times.length ? Math.round(times.reduce((a, c) => a + c, 0) / times.length) : 0;
    return {
      len: blocks.length,
      avgMs,
      minDiff: diffs.length ? Math.min(...diffs) : 0,
      maxDiff: diffs.length ? Math.max(...diffs) : 0,
      head: shortHash(blocks[blocks.length - 1]?.current_hash),
    };
  }, [blocks]);

  if (loading) {
    return (
      <div className="min-h-[50vh] flex justify-center items-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return <div className="p-4 bg-red-100 text-red-700 rounded-md">{error}</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">Blockchain Ledger</h1>
          <p className="mt-1 text-gray-600 dark:text-gray-300">A tamper-evident audit log tracking important system events.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <Stat label="Blocks" value={stats.len} />
          <Stat label="Avg. Mining Time" value={`${stats.avgMs} ms`} />
          <Stat label="Difficulty Range" value={`${stats.minDiff} – ${stats.maxDiff}`} />
          <Stat label="Head" value={stats.head} hint="Current chain tip hash" />
        </div>

        <div className="bg-white rounded-xl p-4 shadow-md mb-6 dark:bg-gray-800">
          <div className="flex flex-col md:flex-row gap-3 md:items-center">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Search by id, hash, action, initiator…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-sm dark:border-gray-700 dark:bg-gray-800 dark:text-white"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">⌘K</span>
            </div>
            <div className="flex items-center gap-2">
              <label className="text-sm text-gray-600">Type</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="rounded-lg border border-gray-200 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
              >
                <option value="all">All</option>
                <option value="patient">Patient</option>
                <option value="doctor">Doctor</option>
                <option value="hospital">Hospital</option>
              </select>
            </div>
          </div>
        </div>

        {!filtered.length ? (
          <EmptyState
            title="No blocks match your filters"
            subtitle="Try clearing the search or selecting a different initiator type."
          />
        ) : (
          <div className="space-y-5 relative">
            {filtered.map((block, index) => (
              <BlockCard key={`${block.id}-${index}`} block={block} index={index} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Blockchain;
