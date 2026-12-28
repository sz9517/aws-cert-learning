import {useEffect, useState} from 'react';
import {useLocation} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

/**
 * 作答進度。只存在使用者自己的瀏覽器（localStorage），不會傳到任何地方。
 *
 * 存的資料長這樣（中英文共用同一份）：
 * {
 *   pages: {
 *     'clf/clf-quiz': {answers: {3: 1, 7: [0, 2]}, done: {3: true, 7: false}},
 *     'clf/clf-mock-exam': {answers: {1: 2}, exam: {left: 4200, submitted: false}},
 *   },
 *   wrong: {'clf/clf-quiz': [7]},
 * }
 * - answers：每一題選了什麼，和 <Quiz answer> 一樣是從 0 開始的索引
 * - done：一般練習題看過解析的題目，true 代表答對
 * - exam：模擬考剩下的秒數，以及是否已經交卷
 * - wrong：錯題本裡的題號
 *
 * ⚠️ 題目如果大量改寫或調換順序，請把 KEY 最後的版本號加一。
 *    舊紀錄會直接失效，才不會對到不同的題目。
 */
const KEY = 'aws-cert-learning:progress:v1';
const CHANGED = 'aws-cert-progress-changed';
const CLEARED = 'aws-cert-page-cleared';

function load() {
  let data = null;
  try {
    data = JSON.parse(window.localStorage.getItem(KEY));
  } catch {
    // 瀏覽器不給讀（例如封鎖了網站資料），當成沒有紀錄
  }
  return {pages: {}, wrong: {}, ...data};
}

function change(edit) {
  const data = load();
  edit(data);
  try {
    window.localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    // 存不進去就不存，作答照常進行
  }
  window.dispatchEvent(new Event(CHANGED));
}

function editPage(data, page) {
  data.pages[page] = data.pages[page] || {};
  return data.pages[page];
}

function markWrong(data, page, qnum, isWrong) {
  const rest = (data.wrong[page] || []).filter((n) => n !== qnum);
  data.wrong[page] = isWrong ? [...rest, qnum].sort((a, b) => a - b) : rest;
}

export function getPage(page) {
  return load().pages[page] || {};
}

export function getWrong() {
  return load().wrong;
}

export function saveAnswer(page, qnum, selected) {
  change((data) => {
    const p = editPage(data, page);
    p.answers = {...p.answers, [qnum]: selected};
  });
}

// 一般練習題看解析時呼叫。沒作答就直接看解析，不會收進錯題本。
export function saveDone(page, qnum, {answered, correct}) {
  change((data) => {
    const p = editPage(data, page);
    p.done = {...p.done, [qnum]: answered && correct};
    if (answered) markWrong(data, page, qnum, !correct);
  });
}

// 「再做一次」：忘掉這一題的作答，錯題本不變。
export function forgetAnswer(page, qnum) {
  change((data) => {
    const p = editPage(data, page);
    delete p.answers?.[qnum];
    delete p.done?.[qnum];
  });
}

export function saveExam(page, exam) {
  change((data) => {
    editPage(data, page).exam = exam;
  });
}

// 模擬考交卷。results 是 {題號: {answered, correct}}；沒作答的題目不收進錯題本。
export function submitExam(page, results) {
  change((data) => {
    editPage(data, page).exam = {left: 0, submitted: true};
    Object.entries(results).forEach(([qnum, r]) => {
      if (r.answered) markWrong(data, page, Number(qnum), !r.correct);
    });
  });
}

// 在錯題本裡重做：答對就移出，答錯就留著。
export function saveReview(page, qnum, correct) {
  change((data) => markWrong(data, page, qnum, !correct));
}

export function clearWrong() {
  change((data) => {
    data.wrong = {};
  });
}

// 清掉一整頁的作答，並通知頁面上的題目變回空白。
export function clearPage(page) {
  change((data) => {
    delete data.pages[page];
  });
  window.dispatchEvent(new CustomEvent(CLEARED, {detail: page}));
}

export function useOnCleared(page, reset) {
  useEffect(() => {
    const onCleared = (e) => {
      if (e.detail === page) reset();
    };
    window.addEventListener(CLEARED, onCleared);
    return () => window.removeEventListener(CLEARED, onCleared);
  });
}

// 這一頁的代號，例如 'clf/clf-quiz'。中英文同一頁的代號相同，切換語言後進度還在。
export function usePageId() {
  const {siteConfig} = useDocusaurusContext();
  const {pathname} = useLocation();
  return pathname.slice(siteConfig.baseUrl.length).replace(/(\.html|\/)$/, '');
}

// 讀取進度，資料一有變動就重新整理畫面。剛載入時是 null，因為伺服器產生的頁面沒有進度。
export function useProgress() {
  const [data, setData] = useState(null);
  useEffect(() => {
    const refresh = () => setData(load());
    refresh();
    window.addEventListener(CHANGED, refresh);
    window.addEventListener('storage', refresh); // 其他分頁的變動
    return () => {
      window.removeEventListener(CHANGED, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);
  return data;
}

export function countWrong(data) {
  return Object.values(data?.wrong || {}).reduce((sum, list) => sum + list.length, 0);
}
