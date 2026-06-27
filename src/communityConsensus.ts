import { consensusThreshold, reportCategories } from './data';
import { CommunityReport, CommunityReportInput, CommunityUpdate } from './types';

function normalizeLocationLabel(label: string) {
  return label.trim().toLowerCase().replace(/\s+/g, ' ');
}

export function getReportKey(report: CommunityReportInput) {
  return `${normalizeLocationLabel(report.locationLabel)}|${report.category}|${report.value}`;
}

export function buildCommunityUpdates(reports: CommunityReport[]): CommunityUpdate[] {
  const groupedReports = reports.reduce<Record<string, CommunityReport[]>>((groups, report) => {
    const key = getReportKey(report);
    groups[key] = groups[key] ?? [];
    groups[key].push(report);
    return groups;
  }, {});

  return Object.entries(groupedReports)
    .map(([key, group]) => {
      const latestReport = [...group].sort((a, b) => b.submittedAt.localeCompare(a.submittedAt))[0];
      const category = reportCategories.find((item) => item.id === latestReport.category);
      const count = group.length;

      return {
        key,
        locationLabel: latestReport.locationLabel,
        latitude: latestReport.latitude,
        longitude: latestReport.longitude,
        accuracy: latestReport.accuracy,
        category: latestReport.category,
        label: category?.label ?? latestReport.category,
        value: latestReport.value,
        count,
        needed: Math.max(0, consensusThreshold - count),
        verified: count >= consensusThreshold,
        lastReportedAt: latestReport.submittedAt,
      };
    })
    .sort((a, b) => {
      if (a.verified !== b.verified) {
        return a.verified ? -1 : 1;
      }

      return b.count - a.count || b.lastReportedAt.localeCompare(a.lastReportedAt);
    });
}

export function makeAnonymousReport(input: CommunityReportInput): CommunityReport {
  return {
    ...input,
    id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
    submittedAt: new Date().toISOString(),
  };
}

export function formatCommunityUpdate(update: CommunityUpdate) {
  return `${update.locationLabel}: ${update.value} (${update.count}/${consensusThreshold} matching reports)`;
}
