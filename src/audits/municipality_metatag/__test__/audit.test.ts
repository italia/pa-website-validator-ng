import { MetatagAudit } from "../index.js";
import path from "path";
import { browser, testAudit } from "../../../../jest.setup.js";
import { Page } from "puppeteer";
import { Audit } from "../../Audit.js";

let page: Page | null;
let audit: Audit | null;

describe("municipality_metatag", () => {
  beforeEach(async () => {
    audit = new MetatagAudit();
    page = browser ? await browser.newPage() : null;
  });

  afterEach(async () => {
    if (page) {
      await page.close();
    }
  });

  test("pass", async () => {
    await testAudit(page, audit, path.join(__dirname, "pass.html"), 1);
  }, 30000);

  test("fail", async () => {
    await testAudit(page, audit, path.join(__dirname, "fail.html"), 0);
  }, 30000);

  test("fail:0.5", async () => {
    await testAudit(page, audit, path.join(__dirname, "fail_05.html"), 0.5);
  }, 30000);

  test("fail:0.5 with exactly half of the metatags missing", async () => {
    await testAudit(
      page,
      audit,
      path.join(__dirname, "fail_05_half_missing.html"),
      0.5,
    );
  }, 30000);
});
