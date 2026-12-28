import React, {useState} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

/**
 * 會清掉紀錄的按鈕：按一下先問一次，再按「確定」才會執行。
 */
export default function ConfirmButton({label, question, onConfirm, className = 'quiz-link-btn'}) {
  const {i18n} = useDocusaurusContext();
  const en = i18n.currentLocale === 'en';
  const [asking, setAsking] = useState(false);

  if (!asking) {
    return (
      <button type="button" className={className} onClick={() => setAsking(true)}>
        {label}
      </button>
    );
  }

  const confirm = () => {
    setAsking(false);
    onConfirm();
  };

  return (
    <span className="confirm">
      <span>{question}</span>
      <button type="button" className={className} onClick={confirm}>
        {en ? 'Yes' : '確定'}
      </button>
      <button type="button" className={className} onClick={() => setAsking(false)}>
        {en ? 'Cancel' : '取消'}
      </button>
    </span>
  );
}
