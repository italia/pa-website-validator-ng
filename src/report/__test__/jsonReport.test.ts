import { buildJsonReport } from "../jsonReport";

describe("buildJsonReport", () => {
  const results = {
    audits: { "municipality-metatag": { score: 1, specificScore: 1 } },
  };

  const report = buildJsonReport(
    results,
    "https://www.comune.example.it/",
    "1.2.3",
    new Date("2024-10-09T11:40:56.711Z"),
  );

  it("reports version, scanned site and date", () => {
    expect(report).toMatchObject({
      validatorVersion: "1.2.3",
      requestedUrl: "https://www.comune.example.it/",
      fetchTime: "2024-10-09T11:40:56.711Z",
    });
  });

  it("puts the context before the audits", () => {
    expect(Object.keys(report)).toEqual([
      "validatorVersion",
      "requestedUrl",
      "fetchTime",
      "audits",
    ]);
  });

  it("leaves the audits as they are", () => {
    expect(report.audits).toBe(results.audits);
  });
});
