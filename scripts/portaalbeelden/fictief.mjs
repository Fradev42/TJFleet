// Gegevens voor de portaalscreenshots op de website: bestaande klassieke modellen (beslissing Simon, 2 januari 2027),
// met verzonnen nummerplaten, datums en historiek. Gebruik nooit wagens uit de collectie van een klant.
const id = (p, n) => `${p}000000-0000-4000-8000-${String(n).padStart(12, '0')}`;
export const USER = id('0a', 1), C = id('0c', 1), V = n => id('0d', n), VISIT = id('0e', 1);
const dag = n => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);
const wagens = [
  ['Citroën DS 21 (1967)', 'O-VB-01'], ['Alpine A110 1600 S (1971)', 'O-VB-02'], ['Triumph TR6 (1972)', 'O-VB-03'],
  ['Austin-Healey 3000 Mk III (1965)', 'O-VB-04'], ['Peugeot 504 Coupé (1975)', 'O-VB-05'],
];
export const collections = [{ id: C, name: 'Collectie Voorbeeld', visit_interval: 'Elke twee weken' }];
export const vehicles = wagens.map(([name, plate], i) => ({ id: V(i + 1), collection_id: C, plate, name, road_status: 'unknown', status_updated_at: null }));
const controle = `${dag(-8)}T08:30:00Z`, klaar = `${dag(-8)}T11:10:00Z`;
const outcome = (n, choice, advice) => ({ vehicle_id: V(n), check: { visit_id: VISIT, round_revision: 1, started_at: controle, completed_at: klaar },
  conclusion: { visit_id: VISIT, choice, advice, recorded_at: klaar, corrected_at: null, sequence: 0 }, other: null, road: { state: 'unconfirmed', can_confirm: false } });
export const outcomes = [
  outcome(1, 'inOrder', 'In orde bij controle.'), outcome(2, 'inOrder', 'In orde bij controle.'), outcome(3, 'inOrder', 'In orde bij controle.'),
  outcome(4, 'attention', 'Eerst actie vóór vertrek:\nBandenspanning achteraan op peil brengen\n\nOpvolging bij volgend bezoek:\nSpanning opnieuw meten'),
  outcome(5, 'inOrder', 'In orde bij controle.'),
];
const alert = (n, kind, d) => ({ vehicle_id: V(n), collection_id: C, kind, severity: 'upcoming', reason: 'upcoming', due_on: dag(d), days_left: d, km_left: null, verified: true });
export const findings = { alerts: [alert(2, 'inspection', 19), alert(5, 'insurance', 24)], next_vehicle: null, road_blocks: [] };
export const dates = v => ({ vehicle_id: v, collection_id: C, inspection: { state: 'verified', valid_until: dag(410), days_left: 410 },
  insurance: { state: 'verified', valid_until: dag(163), days_left: 163 },
  maintenance: { next_date: dag(118), days_left: 118, next_km: '86000', date_reason: null, km_reason: null } });
export const sheet = v => ({ vehicle_id: v, collection_id: C, server_time: new Date().toISOString(),
  technical: { identification: { year: '1972' }, engine: { displacement_cc: '2498', fuel: 'Benzine' },
    tyres: { reference: { front_bar: '2,2', rear_bar: '2,4' } },
    fluids: { engine_oil: '20W-50', engine_oil_litres: '4,5' }, battery: { voltage_v: '12', capacity_ah: '55', installed_on: '2026-03-17' } },
  maintenance: { records: [
    { date: '2026-04-21', km: '81240', category: 'Onderhoud', periodic: true }, { date: '2026-03-17', km: '81110', category: 'Batterij' },
    { date: '2025-09-09', km: '79870', category: 'Remmen' }, { date: '2025-04-15', km: '78420', category: 'Onderhoud', periodic: true } ] } });
const afspraak = (n, ids, description, status, geleden, plan) => ({ id: id('0f', n), collection_id: C, vehicle_id: ids[0] ?? null, vehicle_ids: ids, created_by: USER,
  description, requested_for: null, status, revision: 1, created_at: `${dag(-geleden)}T09:00:00Z`, updated_at: null, plan });
export const appointments = [afspraak(1, [V(3)], 'Triumph rijklaar maken voor een toerrit.', 'planned', 5,
  { starts_at: `${dag(13)}T08:00:00Z`, duration_kind: null, duration_minutes: null, agenda_status: 'planned' })];
export const requests = [{ id: id('0f', 9), collection_id: C, vehicle_id: V(4), created_by: USER, kind: 'defect', description: 'De ruitenwisser links maakt strepen.',
  requested_for: null, status: 'completed', revision: 2, created_at: `${dag(-30)}T09:00:00Z`, updated_at: `${dag(-22)}T09:00:00Z` }];
