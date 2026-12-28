import rawCsv from '../data/raw_campaigns.csv?raw';
import exportCsv from '../data/platform_totals.csv?raw';

type Row = Record<string, string>;
const parse = (csv: string): Row[] => {
  const [head, ...lines] = csv.trim().split(/\r?\n/).map((l) => l.split(','));
  return lines.map((l) => Object.fromEntries(head.map((h, i) => [h, l[i]])));
};
const key = (r: Row) => [r.report_date, r.platform, r.campaign_id].join('|');
const spend = (rows: Row[]) => rows.reduce((sum, r) => sum + Number(r.spend_cents), 0) / 100;

const raw = parse(rawCsv);
const groups = Map.groupBy(raw, key);
const latest = [...groups.values()].map((rows) => rows.toSorted((a, z) => (a.loaded_at + a.load_id.padStart(6, '0') < z.loaded_at + z.load_id.padStart(6, '0') ? 1 : -1))[0]);
const reference = parse(exportCsv);

export const days = [...new Set(raw.map((r) => r.report_date))].map((date) => ({
  date,
  raw: spend(raw.filter((r) => r.report_date === date)),
  clean: spend(latest.filter((r) => r.report_date === date)),
}));
export const totals = { raw: spend(raw), clean: spend(latest), reference: spend(reference), rawRows: raw.length, cleanRows: latest.length };
export const repeated = [...groups.values()].filter((g) => g.length > 1).map((g) => ({
  date: g[0].report_date, platform: g[0].platform, campaign: g[0].campaign_id,
  loads: g.map((r) => Number(r.spend_cents) / 100),
  revised: new Set(g.map((r) => r.spend_cents)).size > 1,
}));

if (totals.clean !== totals.reference) throw new Error('El gasto limpio no coincide con el reporte de la plataforma');
