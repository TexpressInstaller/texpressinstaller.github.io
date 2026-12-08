<script setup lang="ts">
import { RouterLink } from "vue-router";
</script>

<template>
  <section class="hero">
    <div class="hero-inner">
      <div class="hero-content">
        <h1 class="hero-title">
          Trusted Experience
        </h1>
        <p class="page-body">
          Finding someone who can properly service your Springfree Trampoline can
          be a challenge, especially when it comes to finding third party
          contractors.
        </p>
        <br />
        <p class="page-body">
          At Texpress Installs I guarantee professional experience
          and peace of mind, as I have worked personally for Springfree Trampoline
          as their Lead Installer and have handled hundreds of Springfree
          Trampolines.
        </p>
        <br />
        <p class="page-body">
          From the 6ft x 6ft Mini Round Trampoline to the 12ft x 19ft
          Jumbo Oval Trampoline, I have the necessary experience to properly
          service your Springfree Trampoline.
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
  flex: 1;
  display: flex;
  background-color: var(--color-bg);
}

.hero-inner {
  flex: 1;
  display: flex;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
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

.page-body {
  font: var(--font-body);
  color: var(--color-text);
  max-width: 520px;
}

.hero-cta {
  display: inline-block;
  margin-top: 16px;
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
