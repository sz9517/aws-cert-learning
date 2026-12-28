import React, {Suspense, lazy, useEffect, useMemo, useState} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import ConfirmButton from '../ConfirmButton';
import {clearWrong, countWrong, getWrong, useProgress} from '../Quiz/progress';
import ReviewContext from './context';

/**
 * 錯題本：把各頁答錯的題目集中在一起重做。答對就移出，答錯就留著。
 *
 * sources 列出有題目的頁面。新增練習題頁面時，記得在 src/pages/wrong-answers.mdx
 * 和英文版各加一行：
 *   {id: 'clf/clf-quiz', title: 'CLF 練習題', load: () => import('@site/docs/clf/clf-quiz.md')}
 *
 * 做法是把原頁面整頁載入，但只顯示答錯的題目，所以題目改了，這裡也會跟著改。
 */
export default function WrongBook({sources}) {
  const {i18n} = useDocusaurusContext();
  const en = i18n.currentLocale === 'en';
  const left = countWrong(useProgress());

  // 記住打開頁面時有哪些錯題。答對的題目先留在畫面上，才看得到解析。
  const [list, setList] = useState(null);
  useEffect(() => setList(getWrong()), []);

  const pages = useMemo(() => sources.map((s) => ({...s, Body: lazy(s.load)})), [sources]);

  if (!list) return null;
  const shown = pages.filter((p) => list[p.id]?.length > 0);

  if (shown.length === 0) {
    return (
      <p>
        {en
          ? 'No wrong answers yet. Questions you get wrong in the practice questions and mock exams will appear here.'
          : '目前沒有錯題。練習題和模擬考答錯的題目，會自動收到這裡。'}
      </p>
    );
  }

  const clear = () => {
    clearWrong();
    setList({});
  };

  return (
    <>
      <div className="quiz-progress">
        <span>{en ? `${left} left to master` : `還有 ${left} 題要練`}</span>
        <ConfirmButton
          label={en ? 'Remove all' : '清空錯題本'}
          question={en ? 'Remove every question?' : '要清空錯題本嗎？'}
          onConfirm={clear}
        />
      </div>
      {shown.map(({id, title, Body}) => (
        <section key={id}>
          <h2>
            <Link to={`/${id}`}>{title}</Link>
          </h2>
          <Suspense fallback={<p>{en ? 'Loading…' : '載入中…'}</p>}>
            <ReviewContext.Provider value={{page: id, only: list[id]}}>
              <div className="wrongbook-page">
                <Body />
              </div>
            </ReviewContext.Provider>
          </Suspense>
        </section>
      ))}
    </>
  );
}
