import {existsSync, readdirSync, readFileSync, statSync} from 'node:fs';
import path from 'node:path';

const docsFolder = path.resolve(__dirname, '../docs');
const buildFolder = path.resolve(__dirname, '../build');

if (!existsSync(buildFolder)) {
  throw new Error('找不到 build 資料夾。請先執行 npm run build，再執行 npm test。');
}

/** 網站在網址裡的位置，和 docusaurus.config.js 的 baseUrl 相同 */
export const basePath = '/aws-cert-learning/';

/**
 * 網站的每一頁，例如 'clf/clf-quiz' 和 'en/clf/clf-quiz'。
 * 名單來自建置時產生的網站地圖，所以新增的文章會自動納入測試。
 */
export const sitePages = ['sitemap.xml', 'en/sitemap.xml'].flatMap((file) => {
  const xml = readFileSync(path.join(buildFolder, file), 'utf8');
  return [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) =>
    new URL(url).pathname.slice(basePath.length),
  );
});

/** 網站裡有沒有這個網址。頁面的檔名是「網址.html」，圖片等檔案就是原本的檔名。 */
export function existsOnSite(urlPath: string) {
  const file = path.join(buildFolder, decodeURI(urlPath).slice(basePath.length));
  return [`${file}.html`, path.join(file, 'index.html'), file].some((candidate) =>
    statSync(candidate, {throwIfNoEntry: false})?.isFile(),
  );
}

const docs = readdirSync(docsFolder, {recursive: true, encoding: 'utf8'})
  .filter((file) => file.endsWith('.md'))
  .map((file) => ({
    id: file.replaceAll(path.sep, '/').replace(/\.md$/, ''),
    text: readFileSync(path.join(docsFolder, file), 'utf8'),
  }));

/** 模擬考頁面，例如 'clf/clf-mock-exam' */
export const examPages = docs.filter(({text}) => text.includes('<ExamMode')).map(({id}) => id);

/** 練習題頁面，例如 'clf/clf-quiz' */
export const quizPages = docs
  .filter(({id, text}) => text.includes('<Quiz') && !examPages.includes(id))
  .map(({id}) => id);
