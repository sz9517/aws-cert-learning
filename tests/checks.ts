import type {Page} from '@playwright/test';
import {basePath, existsOnSite} from './site';

// 每個檢查都會列出找到的問題，沒有問題就是空的清單。

/** 連不到的站內連結 */
export async function brokenLinks(page: Page) {
  const paths = await page
    .locator(`a[href^="${basePath}"]`)
    .evaluateAll((links) => links.map((link) => (link as HTMLAnchorElement).pathname));
  return [...new Set(paths)].filter((path) => !existsOnSite(path));
}

/** 把頁面撐得比畫面還寬的內容。表格和程式碼可以在自己的框裡左右滑，不算。 */
export function tooWide(page: Page) {
  return page.evaluate(() => {
    const {scrollWidth, clientWidth} = document.documentElement;
    if (scrollWidth <= clientWidth) return [];
    const widest = [...document.querySelectorAll('main *')]
      .filter((element) => Math.abs(element.getBoundingClientRect().right - scrollWidth) < 1)
      .map((element) => element.outerHTML.slice(0, 100));
    return [`畫面寬 ${clientWidth}px，內容寬 ${scrollWidth}px`, ...widest];
  });
}

/** 沒有轉成粗體、連結或提示框，直接露出來的 Markdown 符號 */
export function rawMarkdown(page: Page) {
  return page.locator('#__docusaurus').evaluate((site) => {
    const copy = site.cloneNode(true) as HTMLElement;
    copy.querySelectorAll('pre, code').forEach((code) => code.remove()); // 程式碼裡可以有這些符號
    // S3 的 ARN（arn:aws:s3:::名稱）本來就有三個冒號，前面接著字母或數字的不算
    return copy.textContent!.match(/.{0,20}(\*\*|`|\]\(|(?<!\w):::).{0,20}/g) ?? [];
  });
}
