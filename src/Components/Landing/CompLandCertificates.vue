<script setup lang="ts">
import { certificates } from '@/Data/certificates.data'
import WLink from '@/Widgets/WLink.vue'
import CompLandSection from '@/Components/Landing/Common/CompLandSection.vue'
import CompLandCard from './Common/CompLandCard.vue'
</script>

<template>
  <CompLandSection id="certificates" first="Proof of" second="learning.">
    <div class="mt-10 grid grid-cols-1 gap-3 md:grid-cols-2 max-w-6xl mx-auto">
      <CompLandCard v-for="certificate in certificates" :key="certificate.id"
        class="h-full flex-col overflow-hidden">
        <figure class="w-full p-4 pb-0">
          <img :src="certificate.image" :alt="certificate.imageAlt" width="1400" height="1082"
            loading="lazy" decoding="async"
            class="aspect-[1400/1082] w-full rounded-xl border border-line bg-white object-cover shadow-(--shadow-panel)" />
        </figure>
        <div class="flex w-full flex-1 flex-col p-6 pt-4">
          <p class="text-sm font-bold uppercase tracking-[0.14em] text-brand">
            {{ certificate.issuer }}<template v-if="certificate.platform"> · {{ certificate.platform }}</template>
            <span class="font-semibold normal-case tracking-normal text-muted">— {{ certificate.date }}</span>
          </p>
          <h3 class="mt-2 text-2xl font-bold">{{ certificate.title }}</h3>
          <p class="mt-2 flex-1 leading-6 text-muted">{{ certificate.description }}</p>
          <div class="mt-4 flex flex-wrap gap-2">
            <span v-for="skill in certificate.skills.slice(0, 4)" :key="skill"
              class="rounded-full bg-brand-soft px-2.5 py-1 text-xs font-medium text-brand-strong">{{ skill }}</span>
          </div>
          <div class="mt-5 flex flex-row gap-3 justify-end">
            <WLink external :to="certificate.verifyUrl">Verify ↗</WLink>
            <RouterLink
              :to="{ name: 'certificates', query: { cert: certificate.id } }"
              class="text-sm font-semibold text-brand underline decoration-brand/40 underline-offset-4 hover:decoration-brand"
            >Details →</RouterLink>
          </div>
        </div>
      </CompLandCard>
    </div>
  </CompLandSection>
</template>
