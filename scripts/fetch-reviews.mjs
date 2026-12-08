// Fetches public reviews from an Airtasker profile and writes them to
// src/data/reviews.json. Runs nightly via .github/workflows/fetch-reviews.yml.
//
// Airtasker is a JS-rendered app behind Cloudflare, so we use headless
// Chromium. The DOM isn't a stable API — extraction uses several strategies
// and dumps the rendered HTML to reviews-debug.html when it finds nothing,
// so selectors can be fixed from the uploaded artifact.

import { chromium } from "playwright";
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const PROFILE_URL =
  process.env.AIRTASKER_PROFILE_URL ??
  "https://www.airtasker.com/users/0e0b158a33f0-p-34299773";

const OUT_FILE = resolve(
  dirname(fileURLToPath(import.meta.url)),
  "../src/data/reviews.json"
);
const DEBUG_FILE = resolve(
  dirname(fileURLToPath(import.meta.url)),
  "../reviews-debug.html"
);

const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    userAgent:
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 " +
      "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  });

  await page.goto(PROFILE_URL, { waitUntil: "networkidle", timeout: 60_000 });

  // Reviews may be lazy-loaded — scroll to bottom, then click any
  // "show more reviews" style button to expand the list.
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(2000);
  const moreButton = page.getByRole("button", {
    name: /show more|see more|view more|load more/i,
  });
  if (await moreButton.count()) {
    await moreButton.first().click();
    await page.waitForTimeout(2000);
  }

  const collectReviews = () =>
    page.evaluate(() => {
      const text = (el) => el?.textContent?.trim() ?? "";

      return [...document.querySelectorAll('div[id^="review_"]')].map((card) => {
        const author =
          card.querySelector("button[aria-label]")?.getAttribute("aria-label") ??
          "Airtasker customer";

        const ratingLabel =
          card
            .querySelector('[role="img"][aria-label*="Rated" i]')
            ?.getAttribute("aria-label") ?? "";
        const rating = Number(ratingLabel.match(/(\d+(?:\.\d+)?)/)?.[1] ?? 5);

        const body = text(card.querySelector("p"));

        // The date is a relative label like "1 week ago"; fall back to any
        // span that looks like a date.
        const spans = [...card.querySelectorAll("span")].map(text).filter(Boolean);
        const date =
          spans.find((s) => /ago$/i.test(s)) ??
          spans.find((s) => /\b\d{4}\b/.test(s)) ??
          null;

        // The last span in a card is the task title (e.g. "Disassemble
        // trampoline") — exclude it if it collides with author/date.
        const last = spans[spans.length - 1];
        const task = last && last !== author && last !== date ? last : null;

        return { author, rating, text: body, date, task };
      });
    });

  let reviews = await collectReviews();

  // The profile collapses long lists behind "See all N reviews" (inside an
  // inert container, so it can't be clicked). If it advertises more than we
  // collected, load the dedicated reviews page and merge.
  const seeAllText =
    (await page.getByText(/see all \d+ reviews/i).first().textContent().catch(() => null)) ?? "";
  const advertised = Number(seeAllText.match(/\d+/)?.[0] ?? 0);
  if (advertised > reviews.length) {
    await page.goto(`${PROFILE_URL}/reviews?showProfileAsRole=TASKER`, {
      waitUntil: "networkidle",
      timeout: 60_000,
    });
    await page.waitForTimeout(2000);
    const more = await collectReviews();
    const seen = new Set(reviews.map((r) => r.text));
    reviews.push(...more.filter((r) => r.text && !seen.has(r.text)));
  }

  reviews = reviews.filter((r) => r.text);

  if (reviews.length === 0) {
    writeFileSync(DEBUG_FILE, await page.content());
    console.warn(
      `No reviews extracted — wrote rendered HTML to ${DEBUG_FILE} for selector debugging.`
    );
  }

  mkdirSync(dirname(OUT_FILE), { recursive: true });
  writeFileSync(OUT_FILE, JSON.stringify(reviews, null, 2) + "\n");
  console.log(`Wrote ${reviews.length} reviews to ${OUT_FILE}`);
} finally {
  await browser.close();
}
