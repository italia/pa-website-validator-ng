import { MunicipalitySecurityAudit } from "../index.js";
import path from "path";
import { browser, testAudit } from "../../../../jest.setup.js";
import { Page } from "puppeteer";
import { Audit } from "../../Audit.js";

let page: Page | null;
let audit: Audit | null;

describe("municipality_security", () => {
  beforeEach(async () => {
    audit = new MunicipalitySecurityAudit();
    page = browser ? await browser.newPage() : null;
  });

  afterEach(async () => {
    if (page) {
      await page.close();
    }
  });

  test("pass", async () => {
    await testAudit(page, audit, "https://comuni.designers.italia.it/", 1);
  }, 30000);

  test("pass with the URL typed in uppercase", async () => {
    const url = "HTTPS://COMUNI.DESIGNERS.ITALIA.IT/";

    await page?.goto(url);
    await audit?.auditPage(page as Page, url, "homepage");
    const result: Record<string, unknown> | undefined =
      await audit?.returnGlobal();

    expect(result?.score).toEqual(1);
  }, 30000);

  test("fail", async () => {
    await testAudit(page, audit, path.join(__dirname, "fail.html"), 0);
  }, 30000);
});
