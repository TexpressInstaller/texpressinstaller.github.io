<script setup lang="ts">
import { RouterLink } from "vue-router";
</script>

<template>
  <section class="hero">
    <div class="hero-inner">
      <div class="hero-content">
        <h1 class="hero-title">
          Trusted Experience<br />Peace of Mind
        </h1>
        <p class="hero-subtitle">
          Placeholder text, placeholder text, placeholder text, placeholder text, placeholder text, placeholder text, placeholder text, placeholder text, placeholder text, placeholder text, placeholder text, placeholder text, placeholder text, placeholder text
        </p>
        <RouterLink to="/services" class="hero-cta">
          My Services
        </RouterLink>
      </div>
      <div class="hero-image-wrapper">
        <img
          class="hero-image"
          src="@/assets/sample.webp"
          alt="Professional Springfree Trampoline installation"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  background-color: var(--color-bg);
}

.hero-inner {
  display: flex;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  min-height: calc(100vh - 73px);
}

.hero-content {
  flex: 1;
  padding: 48px 24px 48px 48px;
}

.hero-title {
  font: var(--font-title);
  color: var(--color-text);
  margin-bottom: 24px;
}

.hero-subtitle {
  font: var(--font-body);
  color: var(--color-text);
  max-width: 520px;
  margin-bottom: 32px;
}

.hero-cta {
  display: inline-block;
  background-color: var(--color-accent);
  color: var(--color-bg);
  font: var(--font-button);
  padding: 12px 32px;
  transition: background-color 0.2s ease;
}

.hero-cta:hover {
  background-color: #d4621a;
}

.hero-image-wrapper {
  flex: 1;
  display: flex;
  padding: 48px 48px 48px 24px;
}

.hero-image {
  width: 100%;
  height: 70vh;
  max-height: 520px;
  object-fit: contain;
  object-position: center;
  border-radius: 8px;
}

@media (max-width: 768px) {
  .hero-inner {
    flex-direction: column;
    min-height: auto;
  }

  .hero-content {
    padding: 32px 24px;
  }

  .hero-image-wrapper {
    padding: 0 24px 32px;
    width: 100%;
  }

  .hero-image {
    height: 300px;
  }
}
</style>
