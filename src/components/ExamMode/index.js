import React, {useState, useContext, useEffect, useRef, useCallback, useMemo} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import ConfirmButton from '../ConfirmButton';
import ReviewContext from '../WrongBook/context';
import {clearPage, getPage, saveExam, submitExam, usePageId} from '../Quiz/progress';
import ExamContext from './context';

/**
 * 模擬考模式：把一串 <Quiz> 包起來，變成「計時 → 一次交卷 → 計分 → 各領域答對率 → 只看答錯」。
 *
 * 用法（放在模擬考題目區塊的最外層，中英各自寫自己的檔）：
 *   <ExamMode time={130} pass={72} domains={[
 *     {name: '領域一 安全', from: 1, to: 20},
 *     {name: '領域二 彈性', from: 21, to: 37},
 *   ]}>
 *
 *   ## Domain 1 ...
 *   <Quiz qnum={1} ... />
 *   ...
 *
 *   </ExamMode>
 *
 * - time：建議作答時間（分鐘），用來倒數。
 * - pass：及格的答對百分比（如 72 代表 72%）。
 * - domains：各領域名稱與題號區間（用 qnum 對應），用來算各領域答對率；可省略。
 * 介面文字依網站語系自動中／英。沒被包的 <Quiz> 行為完全不變。
 * 作答和剩餘時間會存在使用者的瀏覽器，關掉頁面後可以接著做，離開的時間不計時。
 */
function fmt(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export default function ExamMode({time = 130, pass = 72, domains = [], children}) {
  const {i18n} = useDocusaurusContext();
  const en = i18n && i18n.currentLocale === 'en';

  const [started, setStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [reviewWrongOnly, setReviewWrongOnly] = useState(false);
  const [canResume, setCanResume] = useState(false); // 上次做到一半
  const review = useContext(ReviewContext); // 被錯題本載入時才有值
  const page = usePageId();
  const [timeLeft, setTimeLeft] = useState(time * 60);
  const [, tick] = useState(0); // 逼 ExamMode 重算「已作答」計數

  // 各題作答狀態：qnum -> {answered, correct}。放 ref 避免每次回報都造成重算成績。
  const dataRef = useRef({});
  const report = useCallback((qnum, d) => {
    if (qnum == null) return;
    dataRef.current[qnum] = d;
    tick((x) => x + 1);
  }, []);

  // 打開頁面時，接續上次的進度；已經交卷的話，直接顯示上次的成績
  useEffect(() => {
    if (review) return;
    const {exam} = getPage(page);
    if (!exam) return;
    if (exam.submitted) {
      setSubmitted(true);
    } else {
      setTimeLeft(exam.left);
      setCanResume(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const doSubmit = useCallback(() => {
    submitExam(page, dataRef.current);
    setSubmitted(true);
    setStarted(false);
    if (typeof window !== 'undefined') {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  }, [page]);

  // 倒數計時
  useEffect(() => {
    if (!started || submitted) return undefined;
    const id = setInterval(() => {
      setTimeLeft((t) => (t <= 1 ? 0 : t - 1));
    }, 1000);
    return () => clearInterval(id);
  }, [started, submitted]);

  // 每一秒記下剩餘時間，下次才能接著做
  useEffect(() => {
    if (started && !submitted) saveExam(page, {left: timeLeft, submitted: false});
  }, [page, started, submitted, timeLeft]);

  // 時間到自動交卷
  useEffect(() => {
    if (started && !submitted && timeLeft === 0) doSubmit();
  }, [timeLeft, started, submitted, doSubmit]);

  const start = () => {
    setStarted(true);
    setSubmitted(false);
    if (!canResume) setTimeLeft(time * 60);
  };

  const reset = () => {
    setSubmitted(false);
    setStarted(false);
    setCanResume(false);
    setReviewWrongOnly(false);
    setTimeLeft(time * 60);
    clearPage(page); // 清掉紀錄，每個 Quiz 也會變回空白
    if (typeof window !== 'undefined') window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const entries = Object.values(dataRef.current);
  const answeredCount = entries.filter((e) => e && e.answered).length;
  const totalQ = entries.length;

  const ctx = useMemo(
    () => ({inExam: true, submitted, reviewWrongOnly, report}),
    [submitted, reviewWrongOnly, report],
  );

  // 計分（交卷後才算）
  let correctCount = 0;
  let scorePct = 0;
  let domainStats = [];
  if (submitted) {
    const map = dataRef.current;
    correctCount = Object.values(map).filter((e) => e && e.correct).length;
    scorePct = totalQ ? Math.round((correctCount / totalQ) * 100) : 0;
    domainStats = domains.map((d) => {
      let c = 0;
      let t = 0;
      for (let q = d.from; q <= d.to; q += 1) {
        if (map[q]) {
          t += 1;
          if (map[q].correct) c += 1;
        }
      }
      return {...d, correct: c, total: t, pct: t ? Math.round((c / t) * 100) : 0};
    });
  }
  const passed = scorePct >= pass;

  // 在錯題本裡只借用題目，不需要計時和計分
  if (review) return children;

  return (
    <ExamContext.Provider value={ctx}>
      {!started && !submitted && (
        <div className="exam-start">
          <div className="exam-start-title">
            {en ? 'Mock Exam Mode' : '模擬考模式'}
          </div>
          {canResume ? (
            <>
              <p className="exam-start-desc">
                {en
                  ? `Last time you answered ${answeredCount} of ${totalQ} questions, with ${fmt(timeLeft)} left. The timer continues when you click Continue.`
                  : `上次做到 ${answeredCount} / ${totalQ} 題，還剩 ${fmt(timeLeft)}。按「繼續作答」才會接著計時。`}
              </p>
              <button className="exam-btn exam-btn-primary" onClick={start}>
                {en ? '▶ Continue' : '▶ 繼續作答'}
              </button>{' '}
              <ConfirmButton
                className="exam-btn"
                label={en ? 'Start over' : '從頭開始'}
                question={en ? 'Clear your answers and start over?' : '要清掉作答，從頭開始嗎？'}
                onConfirm={reset}
              />
            </>
          ) : (
            <>
              <p className="exam-start-desc">
                {en
                  ? `${time} minutes · submit once at the end · get your score and per-domain breakdown. The timer starts when you click Start.`
                  : `限時 ${time} 分鐘、全部做完一次交卷，交卷後顯示分數與各領域答對率。按「開始」才開始計時。`}
              </p>
              <button className="exam-btn exam-btn-primary" onClick={start}>
                {en ? `▶ Start (${time} min)` : `▶ 開始作答（${time} 分鐘）`}
              </button>
            </>
          )}
        </div>
      )}

      {started && !submitted && (
        <div className="exam-bar">
          <span className={`exam-timer${timeLeft <= 300 ? ' low' : ''}`}>
            ⏱ {fmt(timeLeft)}
          </span>
          <span className="exam-progress">
            {en
              ? `Answered ${answeredCount}/${totalQ}`
              : `已作答 ${answeredCount} / ${totalQ}`}
          </span>
          <button className="exam-btn exam-btn-primary" onClick={doSubmit}>
            {en ? 'Submit' : '交卷'}
          </button>
        </div>
      )}

      {submitted && (
        <div className={`exam-result${passed ? ' passed' : ' failed'}`}>
          <div className="exam-score">
            <span className="exam-score-pct">{scorePct}%</span>
            <span className="exam-score-sub">
              {en
                ? `${correctCount} / ${totalQ} correct`
                : `答對 ${correctCount} / ${totalQ} 題`}
            </span>
            <span className={`exam-verdict${passed ? ' pass' : ' fail'}`}>
              {passed
                ? en
                  ? `PASS (threshold ${pass}%)`
                  : `通過（門檻 ${pass}%）`
                : en
                ? `NOT YET (threshold ${pass}%)`
                : `尚未通過（門檻 ${pass}%）`}
            </span>
          </div>

          {domainStats.length > 0 && (
            <div className="exam-domains">
              {domainStats.map((d) => (
                <div className="exam-domain" key={d.name}>
                  <div className="exam-domain-head">
                    <span>{d.name}</span>
                    <span>
                      {d.correct}/{d.total}（{d.pct}%）
                    </span>
                  </div>
                  <div className="exam-domain-track">
                    <div
                      className={`exam-domain-fill${d.pct >= pass ? ' ok' : ' weak'}`}
                      style={{width: `${d.pct}%`}}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="exam-actions">
            <button
              className="exam-btn"
              onClick={() => setReviewWrongOnly((v) => !v)}>
              {reviewWrongOnly
                ? en
                  ? 'Show all questions'
                  : '顯示全部題目'
                : en
                ? 'Review wrong answers only'
                : '只看答錯的題'}
            </button>
            <button className="exam-btn" onClick={reset}>
              {en ? 'Retake' : '重新作答'}
            </button>
            <Link to="/wrong-answers">
              {en ? 'Practise wrong answers' : '到錯題本重做'}
            </Link>
          </div>
        </div>
      )}

      {children}
    </ExamContext.Provider>
  );
}
