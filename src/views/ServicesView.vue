<script setup lang="ts">
interface Service {
  name: string;
  price: string;
  description: string;
}

const services: Service[] = [
  {
    name: "Out of the Box Installs",
    price: "$349",
    description: "A full top to bottom install for your Springfree Trampoline.",
  },
  {
    name: "Mat/Net Replacement",
    price: "$299",
    description: "A complete replacement of your new mat and/or net.",
  },
  {
    name: "Complete Disassembly",
    price: "$349",
    description:
      "A full disassembly down to each individual piece of hardware, convenient for a future move or relocation.",
  },
  {
    name: "Complete Reassembly",
    price: "$349",
    description: "A top to bottom install of a previously disassembled trampoline.",
  },
  {
    name: "Full Disassembly and Reassembly without Transportation",
    price: "$399",
    description:
      "A full disassembly and a pre-scheduled reassembly without a professional relocation.",
  },
  {
    name: "Leg/Frame Replacement",
    price: "$349",
    description: "A repair service for damaged leg and frame pieces.",
  },
  {
    name: "Full Disassembly and Reassembly with Transportation",
    price: "$449",
    description:
      "A full disassembly, professional relocation to a new location and a reassembly.",
  },
  {
    name: "Accessory Install",
    price: "$99",
    description:
      "Install for any and all accessories on your already installed Springfree Trampoline.",
  },
  {
    name: "Damage Assessment",
    price: "$60",
    description:
      "I will identify any issues that your trampoline has and make a detailed report for you to review."
  }
];
</script>

<template>
  <section class="page">
    <div class="page-inner">
      <h1 class="page-title">Services</h1>

      <ul class="service-grid">
        <li v-for="service in services" :key="service.name" class="service-card">
          <div class="service-head">
            <h2 class="service-name">{{ service.name }}</h2>
            <span class="service-price">{{ service.price }}</span>
          </div>
          <p class="service-description">{{ service.description }}</p>
        </li>
      </ul>

      <p class="service-note">
        I do not ship or carry any physical Springfree Trampoline products. All
        services listed are for the manual services on already customer-purchased
        and owned Springfree Trampolines and their products.
      </p>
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
  margin-bottom: 32px;
}

.service-grid {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(320px, 100%), 1fr));
  gap: 24px;
}

.service-card {
  display: flex;
  flex-direction: column;
  padding: 28px;
  border-top: 4px solid var(--color-accent);
  border-radius: 8px;
  background-color: var(--color-bg);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
  transition: box-shadow 0.2s ease, transform 0.2s ease;
}

.service-card:hover {
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.18);
  transform: translateY(-4px);
}

.service-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 12px;
}

.service-name {
  font: var(--font-subhead);
  color: var(--color-text);
}

.service-price {
  font: var(--font-subhead);
  color: var(--color-accent);
  white-space: nowrap;
}

.service-description {
  font: var(--font-body);
  color: var(--color-text);
}

.service-note {
  font: var(--font-body);
  color: var(--color-text);
  max-width: 720px;
  margin-top: 40px;
  padding-top: 24px;
  border-top: 2px solid var(--color-accent);
}

@media (max-width: 600px) {
  .service-head {
    flex-direction: column;
    gap: 4px;
  }
}
</style>
