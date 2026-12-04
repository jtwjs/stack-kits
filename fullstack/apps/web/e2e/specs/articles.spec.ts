import { expect, test } from "../fixtures";

test("기사 목록이 보인다", async ({ page, articlesPage }) => {
  await page.route(
    (url) => url.pathname === "/api/articles",
    (route) =>
      route.fulfill({
        json: [{ id: 1, title: "첫 기사", status: "DRAFT", publishedAt: null }],
      }),
  );
  await articlesPage.goto();
  await expect(articlesPage.item("첫 기사")).toBeVisible();
  await expect(articlesPage.item("초안")).toBeVisible();
});

test("목록을 못 불러오면 이유를 보여 주고, 다시 시도하면 불러온다", async ({
  page,
  articlesPage,
}) => {
  let fail = true;
  await page.route(
    (url) => url.pathname === "/api/articles",
    (route) =>
      fail
        ? route.fulfill({
            status: 503,
            contentType: "application/problem+json",
            json: { status: 503, title: "Error", detail: "점검 중" },
          })
        : route.fulfill({
            json: [
              { id: 1, title: "첫 기사", status: "DRAFT", publishedAt: null },
            ],
          }),
  );
  await articlesPage.goto();
  await expect(articlesPage.alert()).toContainText("점검 중");

  fail = false;
  await articlesPage.retry();
  await expect(articlesPage.item("첫 기사")).toBeVisible();
});
