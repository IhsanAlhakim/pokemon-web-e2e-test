import { test, chromium, expect } from "@playwright/test";

test("main test", async ({}) => {
  /*
  to make playwright undetectable
  to avoid denied access
  */
  const browser = await chromium.launch({
    headless: false,
    args: ["--disable-blink-features=AutomationControlled"],
  });

  const context = await browser.newContext({
    userAgent:
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
    viewport: { width: 1280, height: 720 },
    deviceScaleFactor: 1,
  });

  const page = await context.newPage();

  // go to home page
  await page.goto("https://www.pokemon.com/us");

  // click Pokedex menu
  await page.getByRole("link", { name: "Pokédex" }).click();

  // fill text box with "Pikachu"
  await page.locator("#searchInput").fill("Pikachu");
  await page.waitForTimeout(2000);

  // search Pikachu
  await page.locator("#searchInput").press("Enter");
  await page.waitForTimeout(2000);

  // select pikachu
  await page.locator('a[href*="/us/pokedex/pikachu"]').click();

  // scroll down to show all pikachu detail
  for (let i = 0; i < 30; i++) {
    await page.waitForTimeout(100);
    await page.mouse.wheel(0, 100);
  }

  // click "Explore More Pokemon" button
  await page.getByRole("link", { name: "Explore More Pokémon" }).click();
  await page.waitForTimeout(2000);

  // scroll down to show all pokemon
  for (let i = 0; i < 30; i++) {
    await page.mouse.wheel(0, 100);
    await page.waitForTimeout(100);
  }

  await expect(
    page.getByRole("link", { name: "Load more Pokémon" }),
  ).toBeVisible();

  await browser.close();
});
