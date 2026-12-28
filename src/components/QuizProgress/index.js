import React from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import ConfirmButton from '../ConfirmButton';
import {clearPage, countWrong, usePageId, useProgress} from '../Quiz/progress';

/**
 * 練習題頁面最上面的進度列：完成幾題、答對幾題、清除作答、前往錯題本。
 * 放在第一題前面就好，不用填任何東西：<QuizProgress />
 */
export default function QuizProgress() {
  const {i18n} = useDocusaurusContext();
  const en = i18n.currentLocale === 'en';
  const page = usePageId();
  const data = useProgress();

  const done = Object.values(data?.pages[page]?.done || {});
  const right = done.filter(Boolean).length;
  const wrong = countWrong(data);

  return (
    <div className="quiz-progress">
      {done.length === 0 ? (
        <span>
          {en
            ? 'Your answers are saved in this browser, so you can continue later.'
            : '作答會存在這個瀏覽器，下次打開可以接著做。'}
        </span>
      ) : (
        <>
          <span>
            {en ? `${done.length} done, ${right} correct` : `完成 ${done.length} 題，答對 ${right} 題`}
          </span>
          <ConfirmButton
            label={en ? 'Clear this page' : '清除這一頁的作答'}
            question={en ? 'Clear your answers on this page?' : '要清除這一頁的作答嗎？'}
            onConfirm={() => clearPage(page)}
          />
        </>
      )}
      {wrong > 0 && (
        <Link to="/wrong-answers">
          {en ? `Wrong answers (${wrong})` : `錯題本（${wrong} 題）`}
        </Link>
      )}
    </div>
  );
}
