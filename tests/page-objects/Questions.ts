import type {Locator, Page} from '@playwright/test';

/** 每一題的選項代號：{1: 'C', 2: 'AB'} 代表第 1 題是 C，第 2 題是 A 和 B */
export type Answers = Record<number, string>;

/** 選一個不是正解的選項 */
export function wrongLetter(right: string) {
  return [...'ABCDEF'].find((letter) => !right.includes(letter))!;
}

/** 頁面上的題目。練習題、模擬考和錯題本用的是同一個元件，所以共用這個類別。 */
export class Questions {
  readonly all: Locator;
  readonly labels: Locator; // 第 1 題 / 共 20 題
  readonly texts: Locator; // 題目的文字

  constructor(readonly page: Page) {
    this.all = page.locator('.quiz');
    this.labels = page.locator('.quiz-num');
    this.texts = page.locator('.quiz-q');
  }

  /** 第 n 題 */
  number(n: number): Locator {
    const label = this.page.locator('.quiz-num', {hasText: new RegExp(`^(第|Question) ${n} `)});
    return this.all.filter({has: label});
  }

  /** 選答案，可以一次選很多題 */
  async choose(answers: Answers) {
    for (const [n, letters] of Object.entries(answers)) {
      for (const letter of letters) {
        await this.number(Number(n))
          .locator('label', {hasText: new RegExp(`^${letter}\\. `)})
          .click();
      }
    }
  }

  /** 按「顯示答案與解析」。沒有指定題號，就是每一題都按。 */
  async showAnswers(...numbers: number[]) {
    const questions =
      numbers.length > 0 ? numbers.map((n) => this.number(n)) : await this.all.all();
    for (const question of questions) {
      await question.getByRole('button', {name: /顯示答案與解析|Show answer/}).click();
    }
  }

  /** 按第 n 題的「再做一次」 */
  async tryAgain(n: number) {
    await this.number(n)
      .getByRole('button', {name: /再做一次|Try again/})
      .click();
  }

  /** 標成「正解」或「你選的」的選項 */
  marked(mark: 'correct' | 'wrong'): Promise<Answers> {
    return this.read(`.quiz-opt.${mark}`, (options) => options.map((option) => option[0]).join(''));
  }

  /** 解析第一行寫的正解，例如「正解：A、B」 */
  explained(): Promise<Answers> {
    return this.read('.quiz-explain > :first-child', ([firstLine = '']) => {
      const [, letters = ''] =
        firstLine.match(/^(?:正解：|Correct: )([A-F](?:(?:、|, )[A-F])*)\b/) ?? [];
      return letters.replace(/[^A-F]/g, '');
    });
  }

  private async read(selector: string, toLetters: (texts: string[]) => string): Promise<Answers> {
    const rows = await this.all.evaluateAll(
      (questions, css) =>
        questions.map((question) => ({
          number: question.querySelector('.quiz-num')!.textContent!.match(/\d+/)![0],
          texts: [...question.querySelectorAll(css)].map((element) => element.textContent!.trim()),
        })),
      selector,
    );
    return Object.fromEntries(rows.map(({number, texts}) => [number, toLetters(texts)]));
  }
}
