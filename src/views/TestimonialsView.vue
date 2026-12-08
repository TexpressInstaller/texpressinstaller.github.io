<script setup lang="ts">
import reviews from "@/data/reviews.json";

interface Review {
  author: string;
  rating: number;
  text: string;
  date: string | null;
  task: string | null;
}

const items = reviews as Review[];

function stars(rating: number): string {
  return "★★★★★".slice(0, Math.round(rating)).padEnd(5, "☆");
}

function formatDate(iso: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}
</script>

<template>
  <section class="page">
    <div class="page-inner">
      <h1 class="page-title">Testimonials</h1>
      <p class="page-quip">
        Verified reviews from my
        <a
          class="quip-link"
          href="https://www.airtasker.com/users/0e0b158a33f0-p-34299773"
          target="_blank"
          rel="noopener noreferrer"
          >Airtasker profile</a
        >!
      </p>

      <p v-if="items.length === 0" class="page-body">
        Reviews from past clients are on the way. Check back soon to hear from
        customers who trusted Texpress Installs with their Springfree Trampoline.
      </p>

      <ul v-else class="review-grid">
        <li v-for="review in items" :key="review.author + review.text" class="review-card">
          <div class="review-head">
            <span class="review-author">{{ review.author }}</span>
            <span class="review-stars" :aria-label="`${review.rating} out of 5 stars`">
              {{ stars(review.rating) }}
            </span>
          </div>
          <p class="review-text">{{ review.text }}</p>
          <p class="review-date">
            {{ [formatDate(review.date), review.task].filter(Boolean).join(" · ") }}
          </p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.page {
  padding: 64px 24px;
}

.page-inner {
  max-width: 1200px;
  margin: 0 auto;
}

.page-title {
  font: var(--font-title);
  margin-bottom: 16px;
}

.page-quip {
  font: var(--font-body);
  margin-bottom: 32px;
}

.quip-link {
  color: var(--color-accent);
  transition: color 0.2s ease;
}

.quip-link:hover {
  color: #d4621a;
}

.page-body {
  font: var(--font-body);
  max-width: 720px;
}

.review-grid {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(320px, 100%), 1fr));
  gap: 24px;
}

.review-card {
  display: flex;
  flex-direction: column;
  padding: 28px;
  border-top: 4px solid var(--color-accent);
  border-radius: 8px;
  background-color: var(--color-bg);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
}

.review-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 12px;
}

.review-author {
  font: var(--font-subhead);
  color: var(--color-text);
}

.review-stars {
  font: var(--font-subhead);
  color: var(--color-accent);
  white-space: nowrap;
  letter-spacing: 2px;
}

.review-text {
  font: var(--font-body);
  color: var(--color-text);
}

.review-date {
  font: 500 16px/24px var(--font-family);
  color: var(--color-text);
  opacity: 0.6;
  margin-top: 16px;
}

@media (max-width: 600px) {
  .review-head {
    flex-direction: column;
    gap: 4px;
  }
}
</style>
