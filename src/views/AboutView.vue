<template>
  <section class="about">
    <div class="about-inner">
      <div class="about-content">
        <h1 class="page-title">About</h1>
        <p class="page-body">
          Finding someone who can properly service your Springfree Trampoline can
          be a challenge, especially when it comes to finding third party
          contractors. At Texpress Installs I guarantee professional experience
          and peace of mind, as I have worked personally for Springfree Trampoline
          as their Lead Installer and have handled hundreds of Springfree
          Trampolines. From the 6ft x 6ft Mini Round Trampoline to the 12ft x 19ft
          Jumbo Oval Trampoline, I have the necessary experience to properly
          service your Springfree Trampoline.
        </p>
      </div>
      <div class="about-image-wrapper">
        <img
          class="about-image"
          src="@/assets/sample.webp"
          alt="Professional Springfree Trampoline installation"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  background-color: var(--color-bg);
}

.about-inner {
  display: flex;
  align-items: center;
  max-width: 1200px;
  margin: 0 auto;
  min-height: calc(100vh - 73px);
}

.about-content {
  flex: 1;
  padding: 48px 24px 48px 48px;
}

.page-title {
  font: var(--font-title);
  color: var(--color-text);
  margin-bottom: 24px;
}

.page-body {
  font: var(--font-body);
  color: var(--color-text);
  max-width: 520px;
}

.about-image-wrapper {
  flex: 1;
  display: flex;
  padding: 48px 48px 48px 24px;
}

.about-image {
  width: 100%;
  height: 70vh;
  max-height: 520px;
  object-fit: contain;
  object-position: center;
  border-radius: 8px;
}

@media (max-width: 768px) {
  .about-inner {
    flex-direction: column;
    min-height: auto;
  }

  .about-content {
    padding: 32px 24px;
  }

  .about-image-wrapper {
    padding: 0 24px 32px;
    width: 100%;
  }

  .about-image {
    height: 300px;
  }
}
</style>
