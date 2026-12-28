import React, {useLayoutEffect, useRef, useState} from 'react';

const GAP = 8; // 解釋框和名詞的距離（px）
const EDGE = 16; // 解釋框和畫面左右邊至少留多少（px）

/**
 * 名詞白話提示。滑鼠移上去（或手機點一下）會顯示說明。
 * 縮寫名詞請填 en（英文全名）：顯示為「英文全名 + 白話說明」。
 *
 * 用法：
 *   <Term en="Elastic Compute Cloud" desc="AWS 上租來的一台雲端伺服器。">EC2</Term>
 *   <Term desc="證明你是誰、有沒有權限的通行密碼。">憑證</Term>
 */
export default function Term({children, en, desc}) {
  const [open, setOpen] = useState(false);
  const term = useRef(null);
  const tip = useRef(null);

  // 解釋框對齊名詞的左邊；右邊放不下就往左移，讓整段文字都留在畫面裡。
  // 先把框放回原點再量位置，所以表格裡外都能用同一種算法。
  const place = () => {
    const box = tip.current;
    if (!box.offsetWidth) return; // 框還沒顯示
    box.style.left = '0px';
    box.style.top = '0px';
    const origin = box.getBoundingClientRect();
    const lines = term.current.getClientRects();
    const word = lines[lines.length - 1]; // 名詞換行時，放在最後一行下面
    const maxLeft = document.documentElement.clientWidth - EDGE - origin.width;
    const left = Math.max(EDGE, Math.min(word.left, maxLeft));
    box.style.left = `${left - origin.left}px`;
    box.style.top = `${word.bottom + GAP - origin.top}px`;
  };

  // 打開時，畫面轉向或表格左右捲動，解釋框要跟著名詞走；點別的地方就關掉。
  useLayoutEffect(() => {
    if (!open) return undefined;
    place();
    const closeOutside = (e) => {
      if (!term.current.contains(e.target)) setOpen(false);
    };
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true);
    document.addEventListener('pointerup', closeOutside);
    return () => {
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place, true);
      document.removeEventListener('pointerup', closeOutside);
    };
  }, [open]);

  return (
    <span
      ref={term}
      className={`term-gloss${open ? ' open' : ''}`}
      tabIndex={0}
      onMouseEnter={place}
      onClick={() => setOpen((o) => !o)}>
      {children}
      <span ref={tip} className="term-tip">
        {en && (
          <>
            <strong>{en}</strong>
            <br />
          </>
        )}
        {desc}
      </span>
    </span>
  );
}
