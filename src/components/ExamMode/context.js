import {createContext} from 'react';

// 由 <ExamMode> 提供、給被包在裡面的 <Quiz> 消費的 context。
// 不在考試模式時為 null，Quiz 就維持原本「逐題顯示答案」的行為。
const ExamContext = createContext(null);

export default ExamContext;
