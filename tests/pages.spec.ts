import {brokenLinks, rawMarkdown, tooWide} from './checks';
import {expect, test} from './fixtures';
import {sitePages} from './site';

for (const path of sitePages) {
  test(`/${path}`, async ({page, open}) => {
    await open(path);
    await expect(page.getByRole('heading').first()).toBeVisible();

    // 用 soft，同一頁的問題會一次全部列出來
    expect.soft(await brokenLinks(page), '連不到的站內連結').toEqual([]);
    expect.soft(await tooWide(page), '超出手機畫面的內容').toEqual([]);
    expect.soft(await rawMarkdown(page), '直接露出來的 Markdown 符號').toEqual([]);
  });
}
