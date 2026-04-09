// src/lib/leadStorage.js
const STORAGE_KEY = 'dl_travel_leads_v1';

/**
 * @typedef {Record<string, unknown> & {
 *   id?: string;
 *   submitted_at?: string;
 * }} LeadSubmission
 */

/** @returns {LeadSubmission[]} */
function getStoredLeads() {
  if (typeof window === 'undefined') return [];

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * @param {LeadSubmission} payload
 * @returns {LeadSubmission | null}
 */
export function saveLeadSubmission(payload) {
  if (typeof window === 'undefined') return null;

  const entry = {
    id:
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `lead_${Date.now()}`,
    submitted_at: new Date().toISOString(),
    ...payload,
  };

  const leads = getStoredLeads();
  leads.unshift(entry);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
  return entry;
}

/** @returns {LeadSubmission[]} */
export function getLeadSubmissions() {
  return getStoredLeads();
}