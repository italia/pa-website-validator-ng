interface AuditResults {
  audits: Record<string, unknown>;
}

interface JsonReport extends AuditResults {
  validatorVersion: string;
  requestedUrl: string;
  fetchTime: string;
}

/** Puts the scan context before the audits, so that a saved report says which site it is about and when it was made */
export const buildJsonReport = (
  results: AuditResults,
  website: string,
  version: string,
  date: Date,
): JsonReport => ({
  validatorVersion: version,
  requestedUrl: website,
  fetchTime: date.toISOString(),
  ...results,
});
