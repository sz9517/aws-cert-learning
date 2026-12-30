import {rawMarkdown} from './checks';
import {expect, test} from './fixtures';
import {wrongLetter, type Answers, type Questions} from './page-objects/Questions';
import {examPages, quizPages} from './site';

for (const language of ['', 'en/']) {
  for (const id of quizPages) {
    test(`練習題 /${language}${id}`, async ({open, answerKey, questions}) => {
      const key = await answerKey(language + id);
      await open(language + id);
      await checkNumbers(questions);

      await test.step('照解析寫的正解作答，每一題都算答對', async () => {
        await questions.choose(key);
        await questions.showAnswers();
        await checkAllCorrect(questions, key);
      });

      await test.step('第 1 題改成答錯，會收進錯題本', async () => {
        const question = await questions.texts.first().innerText();
        await questions.tryAgain(1);
        await questions.choose({1: wrongLetter(key[1])});
        await questions.showAnswers(1);

        await open(`${language}wrong-answers`);
        await expect(questions.texts, '錯題本裡的題目').toHaveText([question]);
      });
    });
  }

  for (const id of examPages) {
    test(`模擬考 /${language}${id}`, async ({open, answerKey, questions, exam}) => {
      const key = await answerKey(language + id);
      await open(language + id);
      await checkNumbers(questions);

      await test.step('照解析寫的正解作答，每一題都算答對，拿到 100%', async () => {
        await exam.start();
        await questions.choose(key);
        await exam.handIn();
        await checkAllCorrect(questions, key);
        await expect(exam.score).toHaveText('100%');
      });

      await test.step('每一題都算進一個領域，沒有漏掉', async () => {
        const total = (await exam.domainSizes()).reduce((sum, size) => sum + size);
        expect(total, '各領域題數的總和').toBe(Object.keys(key).length);
      });

      await test.step('重考時只作答第 1 題而且答錯，會收進錯題本', async () => {
        const question = await questions.texts.first().innerText();
        await exam.retake();
        await questions.choose({1: wrongLetter(key[1])});
        await exam.handIn();

        await open(`${language}wrong-answers`);
        await expect(questions.texts, '錯題本裡的題目').toHaveText([question]);
      });
    });
  }
}

/** 題號從 1 開始連續不重複，標示的總題數也正確。題號重複的話，兩題會共用同一筆作答紀錄。 */
async function checkNumbers(questions: Questions) {
  const labels = await questions.labels.allInnerTexts(); // 例如「第 1 題 / 共 20 題」
  const numbers = labels.map((label) => label.match(/\d+/g)!.slice(0, 2).join(' / '));
  expect(numbers, '題號 / 總題數').toEqual(labels.map((_, i) => `${i + 1} / ${labels.length}`));
}

/** 標成「正解」的選項和解析寫的一樣，沒有一題標成答錯，解析也正常顯示。 */
async function checkAllCorrect(questions: Questions, key: Answers) {
  expect(await questions.marked('correct'), '標成正解的選項').toEqual(key);
  expect(Object.values(await questions.marked('wrong')).join(''), '標成答錯的選項').toBe('');
  expect(await rawMarkdown(questions.page), '直接露出來的 Markdown 符號').toEqual([]);
}
