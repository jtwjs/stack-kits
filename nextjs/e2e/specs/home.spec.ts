import { expect, test } from "@playwright/test";

// 서버 컴포넌트가 불러온 목록은 e2e/stub-api.ts 의 고정 JSON 이다(playwright.config.ts 의 webServer)
test("홈에 기사 목록과 상태 뱃지가 보인다", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("첫 기사")).toBeVisible();
  await expect(page.getByText("초안")).toBeVisible();
});
