import type {Locator, Page} from '@playwright/test';

/** 模擬考的開始、計時、交卷和成績單。題目請用 Questions。 */
export class MockExam {
  readonly timer: Locator;
  readonly score: Locator;
  readonly verdict: Locator;
  readonly domains: Locator;

  constructor(private readonly page: Page) {
    this.timer = page.locator('.exam-timer');
    this.score = page.locator('.exam-score-pct');
    this.verdict = page.locator('.exam-verdict');
    this.domains = page.locator('.exam-domain-head');
  }

  async start() {
    await this.page.getByRole('button', {name: /開始作答|Start \(/}).click();
  }

  async handIn() {
    await this.page.getByRole('button', {name: /^(交卷|Submit)$/}).click();
  }

  /** 看完成績後，清掉作答再考一次 */
  async retake() {
    await this.page.getByRole('button', {name: /^(重新作答|Retake)$/}).click();
    await this.start();
  }

  /** 成績單上每個領域的題數，例如「雲端概念 16/16（100%）」是 16 題 */
  async domainSizes() {
    const rows = await this.domains.allInnerTexts();
    return rows.map((row) => Number(row.match(/\/(\d+)/)![1]));
  }
}
