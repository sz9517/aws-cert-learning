import {expect, test} from './fixtures';
import {wrongLetter, type Answers} from './page-objects/Questions';

// 用 CLF 模擬考來測：65 題、限時 90 分鐘、答對 70% 及格
const examPage = 'clf/clf-mock-exam';

test.describe('計時', () => {
  // 讓網頁的時鐘停住，由測試決定時間過了多久，不用真的等 90 分鐘
  test.beforeEach(async ({page, open}) => {
    await page.clock.install({time: '2027-01-01T09:00:00'});
    await open(examPage);
    await page.clock.pauseAt('2027-01-01T10:00:00');
  });

  test('按「開始作答」之後才倒數', async ({page, exam}) => {
    await page.clock.runFor('05:00');
    await exam.start();
    await expect(exam.timer).toHaveText('⏱ 90:00');

    await page.clock.runFor('01:01');
    await expect(exam.timer).toHaveText('⏱ 88:59');
  });

  test('剩 5 分鐘時，時間變成紅色', async ({page, exam}) => {
    await exam.start();
    await page.clock.runFor('01:24:59');
    await expect(exam.timer).toHaveText('⏱ 5:01');
    await expect(exam.timer).not.toHaveClass(/low/);

    await page.clock.runFor('00:01');
    await expect(exam.timer).toHaveText('⏱ 5:00');
    await expect(exam.timer).toHaveClass(/low/);
  });

  test('時間到會自動交卷，作答過的題目照樣計分', async ({page, answerKey, questions, exam}) => {
    const key = await answerKey(examPage);
    await exam.start();
    await questions.choose(firstQuestions(key, 13));

    await page.clock.runFor('01:29:59');
    await expect(exam.timer).toHaveText('⏱ 0:01');
    await page.clock.runFor('00:01');
    await expect(exam.score).toHaveText('20%');
  });

  test('做到一半離開再回來，可以接著做，離開的時間不計時', async ({
    page,
    open,
    questions,
    exam,
  }) => {
    await exam.start();
    await questions.choose({1: 'A', 2: 'B'});
    await page.clock.runFor('10:00');
    await expect(exam.timer).toHaveText('⏱ 80:00');

    await page.goto('about:blank');
    await page.clock.fastForward('30:00');
    await page.clock.resume(); // 時鐘停著的時候，新的頁面沒辦法載入完成
    await open(examPage);
    await expect(page.locator('.exam-start')).toContainText('上次做到 2 / 65 題，還剩 80:00');

    await page.clock.pauseAt('2027-01-01T12:00:00');
    await page.getByRole('button', {name: '繼續作答'}).click();
    await expect(exam.timer).toHaveText('⏱ 80:00');
    await expect(questions.all.locator('input:checked')).toHaveCount(2);
  });
});

test.describe('成績', () => {
  test.beforeEach(({open}) => open(examPage));

  // 65 題的及格線落在 45 題和 46 題之間，兩邊都測
  for (const {right, score, verdict} of [
    {right: 45, score: '69%', verdict: '尚未通過（門檻 70%）'},
    {right: 46, score: '71%', verdict: '通過（門檻 70%）'},
  ]) {
    test(`答對 ${right} 題是 ${score}，${verdict}`, async ({answerKey, questions, exam}) => {
      const key = await answerKey(examPage);
      await exam.start();
      await questions.choose(firstQuestions(key, right));
      await exam.handIn();
      await expect(exam.score).toHaveText(score);
      await expect(exam.verdict).toHaveText(verdict);
    });
  }

  test('列出各領域的答對率，可以只看答錯的題', async ({page, answerKey, questions, exam}) => {
    const key = await answerKey(examPage);
    await exam.start();
    await questions.choose(firstQuestions(key, 16)); // 第一個領域是第 1～16 題
    await exam.handIn();

    await expect(exam.domains).toHaveText([
      /雲端概念.*16\/16（100%）/,
      /安全與合規.*0\/19（0%）/,
      /技術與服務.*0\/22（0%）/,
      /帳務、定價與支援.*0\/8（0%）/,
    ]);

    await page.getByRole('button', {name: '只看答錯的題'}).click();
    await expect(questions.all).toHaveCount(49);
    await page.getByRole('button', {name: '顯示全部題目'}).click();
    await expect(questions.all).toHaveCount(65);
  });

  test('答錯的題收進錯題本，沒作答的不收', async ({open, answerKey, questions, exam}) => {
    const key = await answerKey(examPage);
    await exam.start();
    await questions.choose({1: key[1], 2: wrongLetter(key[2])});
    await exam.handIn();

    await open('wrong-answers');
    await expect(questions.labels).toHaveText([/^第 2 題/]);
  });
});

/** 前 n 題的答案 */
function firstQuestions(key: Answers, n: number): Answers {
  return Object.fromEntries(Object.entries(key).slice(0, n));
}
