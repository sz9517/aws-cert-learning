// 把自訂元件註冊成全域，這樣所有 .md / .mdx 檔都能直接使用
// <Term>、<Quiz>、<Flashcard>、<Flashcards>，不需要在每個檔案 import。
import MDXComponents from '@theme-original/MDXComponents';
import Term from '@site/src/components/Term';
import Quiz from '@site/src/components/Quiz';
import {Flashcard, Flashcards} from '@site/src/components/Flashcard';
import {Analogy, Scenario, Cost, Vocab, Refs} from '@site/src/components/Boxes';
import ExamMode from '@site/src/components/ExamMode';
import QuizProgress from '@site/src/components/QuizProgress';

export default {
  ...MDXComponents,
  Term,
  Quiz,
  ExamMode,
  QuizProgress,
  Flashcard,
  Flashcards,
  Analogy,
  Scenario,
  Cost,
  Vocab,
  Refs,
};
