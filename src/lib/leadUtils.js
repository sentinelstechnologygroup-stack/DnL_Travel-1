/**
 * CRM-ready lead enrichment utilities.
 * Computes tags and lead score so every lead submission is ready for
 * external CRM mapping, email automation, and lead scoring workflows.
 */

const BUDGET_SCORES = {
  over_20000: 40,
  '10000_20000': 32,
  '5000_10000': 24,
  '2000_5000': 16,
  under_2000: 8,
  not_sure: 12,
};

const TRIP_TYPE_SCORES = {
  luxury: 20,
  honeymoon_romance: 18,
  european_tour: 16,
  cruise: 15,
  all_inclusive: 14,
  family_vacation: 13,
  group_travel: 12,
  adventure: 11,
  other: 8,
};

/**
 * Generates a comma-separated tag string for CRM/Airtable/Sheets mapping.
 * Tags encode: trip type, budget tier, special occasion, traveler count, destination region.
 */
export function computeTags(form) {
  const tags = [];

  // Trip type tag
  if (form.trip_type) tags.push(`trip:${form.trip_type}`);

  // Budget tier tag
  if (form.budget) tags.push(`budget:${form.budget}`);

  // Travel style
  if (form.travel_style && form.travel_style !== 'mix') tags.push(`style:${form.travel_style}`);

  // Special occasion
  if (form.special_occasion) tags.push(`occasion:${form.special_occasion}`);

  // Group size signals
  const totalTravelers = (form.num_adults || 0) + (form.num_children || 0);
  if (totalTravelers >= 6) tags.push('group:6+');
  else if (totalTravelers >= 3) tags.push('group:small');
  else tags.push('group:couple_or_solo');

  // Family signal
  if (form.num_children > 0) tags.push('has:children');

  // Destination region tagging (keyword-based)
  const dest = (form.destination || '').toLowerCase();
  if (/caribbean|bahamas|jamaica|cancun|punta cana|aruba|turks|st\.?\s*(thomas|maarten|lucia)/.test(dest)) tags.push('region:caribbean');
  else if (/europe|italy|france|spain|greece|portugal|germany|uk|london|paris|rome|santorini/.test(dest)) tags.push('region:europe');
  else if (/alaska|hawaii|national park|yellowstone/.test(dest)) tags.push('region:north_america');
  else if (/mexico|costa rica|belize|panama/.test(dest)) tags.push('region:central_america');
  else if (/asia|japan|thailand|bali|vietnam/.test(dest)) tags.push('region:asia');
  else if (dest) tags.push('region:other');

  // Needs passport help
  if (form.passport_status && form.passport_status !== 'valid') tags.push('needs:passport_help');

  // Source
  if (form.source_page) tags.push(`source:${form.source_page}`);

  return tags.join(', ');
}

/**
 * Computes a lead score 1–100 for prioritization.
 * Higher = more likely to convert / higher value trip.
 */
export function computeLeadScore(form) {
  let score = 0;

  // Budget (max 40 pts)
  score += BUDGET_SCORES[form.budget] || 10;

  // Trip type (max 20 pts)
  score += TRIP_TYPE_SCORES[form.trip_type] || 8;

  // Contact completeness (max 15 pts)
  if (form.phone) score += 8;
  if (form.preferred_contact === 'phone' || form.preferred_contact === 'text') score += 4;
  if (form.best_time_to_reach) score += 3;

  // Trip detail completeness (max 15 pts)
  if (form.travel_dates) score += 5;
  if (form.trip_length) score += 3;
  if (form.flexibility === 'exact') score += 4;
  else if (form.flexibility === 'flexible_1_week') score += 3;
  if (form.departure_city) score += 3;

  // High-value signals (max 10 pts)
  if (form.special_occasion) score += 5;
  if (form.travel_protection) score += 3;
  if (form.flights_needed) score += 2;

  return Math.min(100, Math.max(1, Math.round(score)));
}

/**
 * Returns a fully-enriched lead payload ready for CRM submission.
 */
export function enrichLead(form) {
  return {
    ...form,
    tags: computeTags(form),
    lead_score: computeLeadScore(form),
    status: 'new',
  };
}