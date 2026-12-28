import React, {useState, useContext, useEffect, useId} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import ExamContext from '../ExamMode/context';
import ReviewContext from '../WrongBook/context';
import {
  forgetAnswer,
  getPage,
  saveAnswer,
  saveDone,
  saveReview,
  useOnCleared,
  usePageId,
} from './progress';

/**
 * 練習題。先自己點選答案，再按「顯示答案與解析」。
 * 解析寫在元件的 children（支援 Markdown）。
 *
 * 單選用法（answer 傳數字索引，A=0、B=1、C=2…）：
 *   <Quiz qnum={1} total={3}
 *     question="EC2 要讀取 S3，最佳做法是？"
 *     options={['把金鑰寫在程式裡', '存在環境變數', '建立 IAM Role 指派給 EC2', '用 Root 金鑰']}
 *     answer={2}>
 *   **正解：C** — 說明...
 *   </Quiz>
 *
 * 複選用法（answer 傳索引陣列，對應官方 Choose TWO/THREE 題型）：
 *   <Quiz qnum={2} total={3}
 *     question="下列哪兩項能達成高可用？（選兩項）"
 *     options={['跨多 AZ', 'RDS Multi-AZ', '集中單一 AZ', '換大機型', '關閉健康檢查']}
 *     answer={[0, 1]}>
 *   **正解：A、B** — 說明...
 *   </Quiz>
 *
 * 介面文字（題號、按鈕、正解/你選的徽章）會依網站語系自動切換中／英。
 *
 * 作答會自動存在使用者的瀏覽器，重新整理後還在；答錯的題目會收進錯題本。
 * 同一頁的 qnum 不能重複，否則兩題會共用同一筆紀錄。
 */
const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

export default function Quiz({qnum, total, question, options = [], answer, children}) {
  const {i18n} = useDocusaurusContext();
  const en = i18n && i18n.currentLocale === 'en';

  const exam = useContext(ExamContext);
  const inExam = !!(exam && exam.inExam);
  const review = useContext(ReviewContext); // 在錯題本裡重做時才有值
  const page = usePageId();
  const id = useId();

  const multi = Array.isArray(answer);
  const answers = multi ? answer : [answer];
  const blank = multi ? [] : null;
  const [selected, setSelected] = useState(blank);
  const [localRevealed, setLocalRevealed] = useState(false);
  // 考試模式：答案由母層 ExamMode 的「交卷」統一揭曉；一般模式：自己按鈕揭曉。
  const revealed = inExam ? exam.submitted : localRevealed;

  // 判斷這題是否答對 / 已作答
  const answered = multi ? selected.length > 0 : selected != null;
  const correct = multi
    ? selected.length === answers.length && answers.every((a) => selected.includes(a))
    : selected === answer;

  // 考試模式下把作答狀態回報給母層
  useEffect(() => {
    if (inExam) exam.report(qnum, {answered, correct});
  }, [inExam, qnum, answered, correct, exam]);

  // 打開頁面時，把上次的作答放回來。錯題本一律從空白開始重做。
  useEffect(() => {
    if (review) return;
    const saved = getPage(page);
    const before = saved.answers?.[qnum];
    // 題目後來可能改過（例如單選變複選），格式對不上的舊紀錄就不用
    const fits = (i) => Number.isInteger(i) && i < options.length;
    if (multi ? Array.isArray(before) && before.every(fits) : fits(before)) setSelected(before);
    if (saved.done && qnum in saved.done) setLocalRevealed(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const reset = () => {
    setSelected(blank);
    setLocalRevealed(false);
  };
  useOnCleared(page, reset); // 「重新作答」或「清除這一頁的作答」

  const isSelected = (i) => (multi ? selected.includes(i) : selected === i);

  const toggle = (i) => {
    let next = i;
    if (multi) next = isSelected(i) ? selected.filter((x) => x !== i) : [...selected, i];
    setSelected(next);
    if (!review) saveAnswer(page, qnum, next);
  };

  const reveal = () => {
    setLocalRevealed(true);
    if (!review) saveDone(page, qnum, {answered, correct});
    else if (answered) saveReview(review.page, qnum, correct);
  };

  const again = () => {
    reset();
    if (!review) forgetAnswer(page, qnum);
  };

  let numLabel;
  if (qnum != null) {
    if (en) {
      numLabel = `Question ${qnum}${total != null ? ` of ${total}` : ''}`;
      if (multi) numLabel += ` · Choose ${answers.length}`;
    } else {
      numLabel = `第 ${qnum} 題${total != null ? ` / 共 ${total} 題` : ''}`;
      if (multi) numLabel += `（複選，請選 ${answers.length} 項）`;
    }
  }

  // 錯題本只顯示答錯過的題目
  if (review && !review.only.includes(qnum)) return null;

  // 考試模式 + 「只看答錯」：答對的題先收起來
  if (inExam && exam.submitted && exam.reviewWrongOnly && correct) {
    return null;
  }

  return (
    <div className={`quiz${revealed ? ' revealed' : ''}${inExam ? ' in-exam' : ''}`}>
      {qnum != null && <div className="quiz-num">{numLabel}</div>}
      <div className="quiz-q" id={id}>
        {question}
      </div>
      <div role={multi ? 'group' : 'radiogroup'} aria-labelledby={id}>
        {options.map((opt, i) => {
          let cls = 'quiz-opt';
          if (isSelected(i)) cls += ' selected';
          if (revealed) {
            if (answers.includes(i)) cls += ' correct';
            else if (isSelected(i)) cls += ' wrong';
          }
          return (
            <label key={i} className={cls}>
              <input
                type={multi ? 'checkbox' : 'radio'}
                name={id}
                checked={isSelected(i)}
                disabled={revealed}
                onChange={() => toggle(i)}
              />
              {LETTERS[i]}. {opt}
            </label>
          );
        })}
      </div>
      {!revealed ? (
        !inExam && (
          <button className="quiz-btn" type="button" onClick={reveal}>
            {en ? 'Show answer & explanation' : '顯示答案與解析'}
          </button>
        )
      ) : (
        <>
          <div className="quiz-explain">{children}</div>
          {!inExam && (
            <div className="quiz-after">
              {review && correct && (
                <span>{en ? 'Correct. Removed from your wrong answers.' : '答對了，已從錯題本移除。'}</span>
              )}
              <button className="quiz-link-btn" type="button" onClick={again}>
                {en ? 'Try again' : '再做一次'}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
