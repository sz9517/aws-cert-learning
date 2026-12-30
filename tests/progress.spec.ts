import {expect, test} from './fixtures';
import {wrongLetter} from './page-objects/Questions';

// 用 SAA Domain 1 的練習題來測作答紀錄和錯題本
const quizPage = 'saa/domain-1/quiz';

test.beforeEach(({open}) => open(quizPage));

test('重新打開或切換成英文，作答都還在', async ({page, open, answerKey, questions}) => {
  const key = await answerKey(quizPage);
  await questions.choose({1: key[1], 2: wrongLetter(key[2]), 3: key[3]});
  await questions.showAnswers(1, 2);

  for (const [path, progress] of [
    [quizPage, '完成 2 題，答對 1 題'],
    [`en/${quizPage}`, '2 done, 1 correct'],
  ]) {
    await open(path);
    await expect(page.getByText(progress)).toBeVisible();
    expect(await questions.marked('correct')).toMatchObject({1: key[1], 2: key[2], 3: ''});
    expect(await questions.marked('wrong')).toMatchObject({1: '', 2: wrongLetter(key[2]), 3: ''});
    // 第 3 題選了答案，還沒看解析
    await expect(questions.number(3).locator('input:checked')).toHaveCount(1);
  }
});

test('清除這一頁的作答，題目變回空白，錯題本不變', async ({page, open, answerKey, questions}) => {
  const key = await answerKey(quizPage);
  await questions.choose({1: wrongLetter(key[1])});
  await questions.showAnswers(1);

  await page.getByRole('button', {name: '清除這一頁的作答'}).click();
  await page.getByRole('button', {name: '確定'}).click();
  await expect(questions.all.locator('input:checked')).toHaveCount(0);
  await expect(questions.all.getByRole('button', {name: '顯示答案與解析'})).toHaveCount(
    Object.keys(key).length,
  );

  await open('wrong-answers');
  await expect(questions.labels).toHaveText([/^第 1 題/]);
});

test('沒作答就看解析，不算答錯', async ({page, open, questions}) => {
  await questions.showAnswers(1);
  await open('wrong-answers');
  await expect(page.getByText('目前沒有錯題')).toBeVisible();
});

test('複選題少選一項，算答錯', async ({page, answerKey, questions}) => {
  const key = await answerKey(quizPage);
  const [n, letters] = Object.entries(key).find(([, answer]) => answer.length > 1)!;
  await questions.choose({[n]: letters.slice(1)});
  await questions.showAnswers(Number(n));

  await expect(page.getByText('完成 1 題，答對 0 題')).toBeVisible();
  await expect(page.getByRole('link', {name: '錯題本（1 題）'})).toBeVisible();
});

test('在錯題本重做，答對就移出，答錯就留著', async ({page, open, answerKey, questions}) => {
  const key = await answerKey(quizPage);
  await questions.choose({1: wrongLetter(key[1]), 2: wrongLetter(key[2])});
  await questions.showAnswers(1, 2);

  await open('wrong-answers');
  await expect(page.getByText('還有 2 題要練')).toBeVisible();
  await questions.choose({1: key[1], 2: wrongLetter(key[2])});
  await questions.showAnswers(1, 2);
  await expect(questions.number(1)).toContainText('答對了，已從錯題本移除');
  await expect(page.getByText('還有 1 題要練')).toBeVisible();

  await open('wrong-answers');
  await expect(questions.labels).toHaveText([/^第 2 題/]);
});

test('清空錯題本之前會先確認', async ({page, open, answerKey, questions}) => {
  const key = await answerKey(quizPage);
  await questions.choose({1: wrongLetter(key[1])});
  await questions.showAnswers(1);
  await open('wrong-answers');

  await page.getByRole('button', {name: '清空錯題本'}).click();
  await page.getByRole('button', {name: '取消'}).click();
  await expect(questions.all).toHaveCount(1);

  await page.getByRole('button', {name: '清空錯題本'}).click();
  await page.getByRole('button', {name: '確定'}).click();
  await expect(page.getByText('目前沒有錯題')).toBeVisible();
});
