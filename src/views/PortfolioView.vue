<script setup lang="ts">
import { ref, computed, watch, onUnmounted } from "vue";

const images = Object.values(
  import.meta.glob("@/assets/portfolio/*.webp", {
    eager: true,
    import: "default",
  }) as Record<string, string>
).sort();

const activeIndex = ref<number | null>(null);
const activeImage = computed(() =>
  activeIndex.value === null ? null : images[activeIndex.value]
);

function open(i: number) {
  activeIndex.value = i;
}
function close() {
  activeIndex.value = null;
}
function prev() {
  if (activeIndex.value !== null) {
    activeIndex.value =
      (activeIndex.value - 1 + images.length) % images.length;
  }
}
function next() {
  if (activeIndex.value !== null) {
    activeIndex.value = (activeIndex.value + 1) % images.length;
  }
}

function onKeydown(e: KeyboardEvent) {
  if (activeIndex.value === null) return;
  if (e.key === "Escape") close();
  else if (e.key === "ArrowLeft") prev();
  else if (e.key === "ArrowRight") next();
}

watch(activeIndex, (open) => {
  if (open !== null) {
    document.addEventListener("keydown", onKeydown);
    document.body.style.overflow = "hidden";
  } else {
    document.removeEventListener("keydown", onKeydown);
    document.body.style.overflow = "";
  }
});

onUnmounted(() => {
  document.removeEventListener("keydown", onKeydown);
  document.body.style.overflow = "";
});
</script>

<template>
  <section class="page">
    <div class="page-inner">
      <h1 class="page-title">Portfolio</h1>
      <p class="page-body">
        Have a look at some of the Springfree Trampolines I have installed,
        moved, and serviced!
      </p>

      <ul class="portfolio-grid">
        <li v-for="(src, i) in images" :key="src" class="portfolio-item">
          <button
            class="portfolio-button"
            :aria-label="`View installation photo ${i + 1} full size`"
            @click="open(i)"
          >
            <img
              :src="src"
              :alt="`Springfree Trampoline installation ${i + 1}`"
              loading="lazy"
              class="portfolio-image"
            />
          </button>
        </li>
      </ul>
    </div>

    <Teleport to="body">
      <div
        v-if="activeImage"
        class="lightbox"
        role="dialog"
        aria-modal="true"
        aria-label="Photo viewer"
        @click.self="close"
      >
        <button class="lightbox-close" aria-label="Close" @click="close">
          &times;
        </button>
        <button
          class="lightbox-nav lightbox-prev"
          aria-label="Previous photo"
          @click="prev"
        >
          &#8249;
        </button>
        <img
          :src="activeImage"
          :alt="`Springfree Trampoline installation ${(activeIndex ?? 0) + 1}`"
          class="lightbox-image"
          @click.stop
        />
        <button
          class="lightbox-nav lightbox-next"
          aria-label="Next photo"
          @click="next"
        >
          &#8250;
        </button>
        <p class="lightbox-counter">
          {{ (activeIndex ?? 0) + 1 }} / {{ images.length }}
        </p>
      </div>
    </Teleport>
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

.page-body {
  font: var(--font-body);
  max-width: 720px;
  margin-bottom: 40px;
}

.portfolio-grid {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(280px, 100%), 1fr));
  gap: 24px;
}

.portfolio-item {
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
  transition: box-shadow 0.2s ease, transform 0.2s ease;
}

.portfolio-item:hover {
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.18);
  transform: translateY(-4px);
}

.portfolio-button {
  display: block;
  width: 100%;
  padding: 0;
  background: none;
}

.portfolio-image {
  width: 100%;
  height: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}

.lightbox {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(0, 0, 0, 0.85);
}

.lightbox-image {
  max-width: 90vw;
  max-height: 85vh;
  object-fit: contain;
  border-radius: 8px;
}

.lightbox-close {
  position: absolute;
  top: 16px;
  right: 24px;
  background: none;
  color: #ffffff;
  font: var(--font-title);
  font-size: 40px;
  line-height: 1;
}

.lightbox-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  color: #ffffff;
  font: var(--font-title);
  font-size: 56px;
  line-height: 1;
  padding: 16px;
  transition: color 0.2s ease;
}

.lightbox-nav:hover,
.lightbox-close:hover {
  color: var(--color-accent);
}

.lightbox-prev {
  left: 16px;
}

.lightbox-next {
  right: 16px;
}

.lightbox-counter {
  position: absolute;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
  font: var(--font-body);
  color: #ffffff;
}

@media (max-width: 600px) {
  .lightbox-nav {
    font-size: 40px;
    padding: 8px;
  }

  .lightbox-prev {
    left: 4px;
  }

  .lightbox-next {
    right: 4px;
  }

  .lightbox-close {
    font-size: 32px;
    top: 8px;
    right: 12px;
  }
}
</style>
