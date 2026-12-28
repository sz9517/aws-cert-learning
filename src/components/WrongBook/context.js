import {createContext} from 'react';

// 由 <WrongBook> 提供：{page: 題目所在的頁面, only: 要顯示的題號}。
// 不在錯題本裡時為 null，<Quiz> 和 <ExamMode> 維持原本的行為。
const ReviewContext = createContext(null);

export default ReviewContext;
