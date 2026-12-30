import {expect, test as base, type Page} from '@playwright/test';
import {MockExam} from './page-objects/MockExam';
import {Questions, type Answers} from './page-objects/Questions';
import {examPages} from './site';

type Fixtures = {
  /** 打開網站的一頁，等到按鈕可以按才繼續 */
  open: (path: string) => Promise<void>;
  /** 讀出一頁裡每一題的正解 */
  answerKey: (path: string) => Promise<Answers>;
  questions: Questions;
  exam: MockExam;
  noBrowserErrors: void;
};

export const test = base.extend<Fixtures>({
  open: ({page}, use) => use((path) => openPage(page, path)),
  questions: ({page}, use) => use(new Questions(page)),
  exam: ({page}, use) => use(new MockExam(page)),

  // 正解是從解析的第一行（例如「正解：C」）讀來的，不是從程式裡的 answer。
  // 所以兩邊只要有一邊寫錯，測試就會失敗。
  answerKey: ({browser}, use) =>
    use(async (path) => {
      const context = await browser.newContext(); // 另外開一個視窗，不影響正在測的頁面
      const page = await context.newPage();
      const questions = new Questions(page);
      await openPage(page, path);
      if (examPages.includes(path.replace(/^en\//, ''))) {
        const exam = new MockExam(page);
        await exam.start();
        await exam.handIn(); // 交白卷，就會顯示全部的解析
      } else {
        await questions.showAnswers();
      }
      const key = await questions.explained();
      await context.close();
      return key;
    }),

  // 每個測試都會檢查：從頭到尾，自己的網站不能出現任何錯誤
  noBrowserErrors: [
    async ({page, baseURL}, use) => {
      const errors: string[] = [];
      page.on('pageerror', (error) => errors.push(error.message));
      page.on('console', (message) => {
        const {url} = message.location();
        if (message.type() === 'error' && url.startsWith(baseURL!))
          errors.push(`${message.text()} ${url}`);
      });
      await use();
      expect(errors, '瀏覽器出現的錯誤').toEqual([]);
    },
    {auto: true},
  ],
});

async function openPage(page: Page, path: string) {
  const response = await page.goto(path);
  expect(response?.status(), `打開 /${path} 的狀態碼`).toBe(200);
  // 文字會先出現，按鈕晚一點才有作用。太早按沒有反應，測試就會時好時壞。
  await page.locator('html[data-has-hydrated="true"]').waitFor();
}

export {expect};
