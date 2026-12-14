<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import type { Certificate } from '@/Data/certificates.data'

const props = defineProps<{
  certificate: Certificate
  previousCertificate?: Certificate
  nextCertificate?: Certificate
}>()

const sectionLabels: Record<string, string> = {
  about: 'About this certificate',
  whatILearned: 'What I learned',
  skillsGained: 'Skills gained',
  howIUseIt: 'How I use it',
}

const sections = computed(() =>
  Object.entries(props.certificate.sections).map(([key, content]) => ({
    key,
    label: sectionLabels[key] ?? key,
    content,
  })),
)
</script>

<template>
  <article class="min-w-0">
    <header>
      <p class="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-brand">
        {{ certificate.issuer }}<template v-if="certificate.platform"> · {{ certificate.platform }}</template>
        — {{ certificate.date }}
      </p>
      <h1 class="text-4xl font-extrabold tracking-tight sm:text-5xl">{{ certificate.title }}</h1>
      <p class="mt-4 max-w-3xl text-lg leading-8 text-muted">{{ certificate.description }}</p>
      <p v-if="certificate.credentialId" class="mt-3 text-sm text-muted">
        Credential ID: <span class="font-semibold text-ink">{{ certificate.credentialId }}</span>
      </p>
      <div class="mt-5 flex flex-wrap gap-3">
        <a :href="certificate.verifyUrl" target="_blank" rel="noreferrer"
          class="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2 text-sm font-semibold text-brand no-underline transition hover:border-brand hover:bg-brand/5">
          Verify certificate
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>

    <section v-for="section in sections" :key="section.key" :id="section.key" class="py-4">
      <p class="mb-2 text-xl font-bold text-brand">{{ section.label }}</p>
      <p class="max-w-3xl leading-7 text-muted">{{ section.content }}</p>
    </section>

    <section v-if="certificate.milestones.length" id="milestones" class="border-b border-line py-8">
      <h2 class="text-2xl font-bold">Course milestones</h2>
      <ol class="mt-5 space-y-4 border-l border-line pl-5">
        <li v-for="milestone in certificate.milestones" :key="milestone.title" class="relative">
          <span class="absolute left-[-1.63rem] top-1.5 h-2.5 w-2.5 rounded-full bg-brand" aria-hidden="true" />
          <h3 class="font-semibold">{{ milestone.title }}</h3>
          <p v-if="milestone.description" class="mt-1 text-sm leading-6 text-muted">{{ milestone.description }}</p>
        </li>
      </ol>
    </section>

    <section v-if="certificate.skills.length" id="skills" class="py-8">
      <h2 class="text-2xl font-bold">Skills</h2>
      <div class="mt-4 flex flex-wrap gap-2">
        <span v-for="skill in certificate.skills" :key="skill"
          class="rounded-full border border-line bg-surface px-3 py-1.5 text-sm font-medium">{{ skill }}</span>
      </div>
    </section>

    <nav class="mt-6 grid gap-3 border-t border-line pt-6 sm:grid-cols-2" aria-label="Adjacent certificates">
      <RouterLink v-if="previousCertificate" :to="{ name: 'certificates', query: { cert: previousCertificate.id } }"
        class="rounded-xl border border-line p-4 text-inherit no-underline transition hover:border-brand">
        <span class="block text-xs text-muted">← Previous certificate</span>
        <span class="mt-1 block font-semibold">{{ previousCertificate.title }}</span>
      </RouterLink>
      <span v-else />
      <RouterLink v-if="nextCertificate" :to="{ name: 'certificates', query: { cert: nextCertificate.id } }"
        class="rounded-xl border border-line p-4 text-right text-inherit no-underline transition hover:border-brand">
        <span class="block text-xs text-muted">Next certificate →</span>
        <span class="mt-1 block font-semibold">{{ nextCertificate.title }}</span>
      </RouterLink>
    </nav>
  </article>
</template>
