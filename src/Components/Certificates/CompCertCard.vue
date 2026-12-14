<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { Certificate } from '@/Data/certificates.data'

defineProps<{
  certificate: Certificate
}>()
</script>

<template>
  <RouterLink
    :to="{ name: 'certificates', query: { cert: certificate.id } }"
    class="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface text-inherit no-underline shadow-(--shadow-panel) transition duration-200 hover:-translate-y-1 hover:border-brand/50 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
  >
    <figure class="w-full p-4 pb-0">
      <img :src="certificate.image" :alt="certificate.imageAlt" width="1400" height="1082"
        loading="lazy" decoding="async"
        class="aspect-[1400/1082] w-full rounded-xl border border-line bg-white object-cover shadow-(--shadow-panel)" />
    </figure>
    <div class="flex flex-1 flex-col p-5">
      <p class="text-xs font-bold uppercase tracking-[0.14em] text-brand">
        {{ certificate.issuer }}<template v-if="certificate.platform"> · {{ certificate.platform }}</template>
        <span class="font-semibold normal-case tracking-normal text-muted">— {{ certificate.date }}</span>
      </p>
      <h3 class="mt-2 text-xl font-bold group-hover:text-brand">{{ certificate.title }}</h3>
      <p class="mt-2 flex-1 text-sm leading-6 text-muted">{{ certificate.description }}</p>
      <div v-if="certificate.skills.length" class="mt-5 flex flex-wrap gap-2">
        <span
          v-for="skill in certificate.skills.slice(0, 3)"
          :key="skill"
          class="rounded-full bg-brand-soft px-2.5 py-1 text-xs font-medium text-brand-strong"
        >{{ skill }}</span>
      </div>
    </div>
  </RouterLink>
</template>
