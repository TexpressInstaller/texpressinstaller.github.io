<template>
  <section class="page">
    <div class="page-inner">
      <h1 class="page-title">Contact</h1>
      <p class="page-body">
        Ready to get started? Reach out and we will schedule your professional
        trampoline installation.
      </p>

      <dl class="contact-list">
        <div class="contact-item">
          <dt class="contact-label">Phone</dt>
          <dd class="contact-value">
            <a class="contact-link" href="tel:+14698857446">(469) 885-7446</a>
          </dd>
        </div>
        <div class="contact-item">
          <dt class="contact-label">Email</dt>
          <dd class="contact-value">
            <a class="contact-link" href="mailto:texpressinstalls@outlook.com">
              texpressinstalls@outlook.com
            </a>
          </dd>
        </div>
      </dl>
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
  margin-bottom: 24px;
}

.page-body {
  font: var(--font-body);
  max-width: 720px;
}

.contact-list {
  margin-top: 40px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.contact-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.contact-label {
  font: var(--font-subhead);
  color: var(--color-accent);
}

.contact-value {
  margin: 0;
}

.contact-link {
  font: var(--font-body);
  color: var(--color-text);
  overflow-wrap: anywhere;
  transition: color 0.2s ease;
}

.contact-link:hover {
  color: var(--color-accent);
}
</style>
