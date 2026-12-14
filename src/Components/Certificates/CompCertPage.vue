<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { certificates, type Certificate } from '@/Data/certificates.data'

const props = defineProps<{
  certificate: Certificate
  previousCertificate?: Certificate
  nextCertificate?: Certificate
}>()

const toc = [
  { id: 'overview', label: 'Overview' },
  { id: 'certificate', label: 'Certificate' },
  { id: 'about', label: 'About this certificate' },
  { id: 'what-i-learned', label: 'What I learned' },
  { id: 'skills-gained', label: 'Skills gained' },
  { id: 'how-i-use-it', label: 'How I use it' },
  { id: 'milestones', label: 'Course milestones' },
  { id: 'skills', label: 'Skills' },
  { id: 'verification', label: 'Verification' },
]

const meta = computed(() => [
  { label: 'Issuer', value: props.certificate.issuer },
  ...(props.certificate.platform ? [{ label: 'Platform', value: props.certificate.platform }] : []),
  { label: 'Completed', value: props.certificate.date },
  ...(props.certificate.credentialId
    ? [{ label: 'Credential ID', value: props.certificate.credentialId }]
    : []),
  { label: 'Status', value: 'Verified' },
])
</script>

<template>
  <div class="grid gap-10 lg:grid-cols-[16rem_minmax(0,1fr)]">
    <aside class="lg:sticky lg:top-28 lg:self-start">
      <nav aria-label="Certificates" class="rounded-2xl border border-line bg-surface p-4">
        <p class="px-2 text-xs font-bold uppercase tracking-[0.16em] text-muted">Certificates</p>
        <ul class="mt-3 space-y-1">
          <li v-for="item in certificates" :key="item.id">
            <RouterLink :to="{ name: 'certificates', query: { cert: item.id } }"
              :aria-current="item.id === certificate.id ? 'page' : undefined"
              :class="[
                'block rounded-lg px-2 py-2 text-sm font-medium no-underline transition',
                item.id === certificate.id
                  ? 'bg-brand-soft text-brand-strong'
                  : 'text-muted hover:bg-brand-soft/60 hover:text-ink',
              ]">
              {{ item.title }}
              <span class="mt-0.5 block text-xs font-normal text-muted">{{ item.issuer }} — {{ item.date }}</span>
            </RouterLink>
          </li>
        </ul>
      </nav>

      <nav aria-label="On this page" class="mt-4 hidden rounded-2xl border border-line bg-surface p-4 lg:block">
        <p class="px-2 text-xs font-bold uppercase tracking-[0.16em] text-muted">On this page</p>
        <ul class="mt-3 space-y-1">
          <li v-for="item in toc" :key="item.id">
            <a :href="`#${item.id}`"
              class="block rounded-lg px-2 py-1.5 text-sm text-muted no-underline transition hover:bg-brand-soft/60 hover:text-ink">
              {{ item.label }}
            </a>
          </li>
        </ul>
      </nav>
    </aside>

    <article class="min-w-0">
      <header id="overview" class="scroll-mt-28">
        <p class="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-brand">
          {{ certificate.issuer }}<template v-if="certificate.platform"> · {{ certificate.platform }}</template>
          — {{ certificate.date }}
        </p>
        <h1 class="text-4xl font-extrabold tracking-tight sm:text-5xl">{{ certificate.title }}</h1>
        <p class="mt-4 max-w-3xl text-lg leading-8 text-muted">{{ certificate.description }}</p>

        <dl class="mt-8 overflow-hidden rounded-2xl border border-line bg-surface">
          <div v-for="row in meta" :key="row.label"
            class="grid grid-cols-[10rem_minmax(0,1fr)] gap-4 border-b border-line px-5 py-3 last:border-b-0 max-sm:grid-cols-1 max-sm:gap-1">
            <dt class="text-sm font-bold uppercase tracking-wide text-muted">{{ row.label }}</dt>
            <dd class="font-medium">{{ row.value }}</dd>
          </div>
        </dl>
      </header>

      <section id="certificate" class="scroll-mt-28 py-8">
        <h2 class="border-b border-line pb-3 text-2xl font-bold">Certificate</h2>
        <figure class="mt-5 rounded-2xl border border-line bg-surface p-4 shadow-(--shadow-panel)">
          <img :src="certificate.image" :alt="certificate.imageAlt" width="1400" height="1082"
            loading="lazy" decoding="async"
            class="aspect-[1400/1082] w-full rounded-xl border border-line bg-white object-cover" />
          <figcaption class="flex flex-wrap items-center justify-between gap-3 px-1 pt-4 text-sm text-muted">
            <span>{{ certificate.title }} — {{ certificate.issuer }}, {{ certificate.date }}.</span>
            <a :href="certificate.verifyUrl" target="_blank" rel="noreferrer"
              class="font-semibold text-brand underline decoration-brand/40 underline-offset-4 hover:decoration-brand">
              Verify ↗
            </a>
          </figcaption>
        </figure>
      </section>

      <section id="about" class="scroll-mt-28 py-4">
        <h2 class="border-b border-line pb-3 text-2xl font-bold">About this certificate</h2>
        <p class="mt-4 max-w-3xl leading-7 text-muted">{{ certificate.sections.about }}</p>
      </section>

      <section id="what-i-learned" class="scroll-mt-28 py-4">
        <h2 class="border-b border-line pb-3 text-2xl font-bold">What I learned</h2>
        <p class="mt-4 max-w-3xl leading-7 text-muted">{{ certificate.sections.whatILearned }}</p>
      </section>

      <section id="skills-gained" class="scroll-mt-28 py-4">
        <h2 class="border-b border-line pb-3 text-2xl font-bold">Skills gained</h2>
        <p class="mt-4 max-w-3xl leading-7 text-muted">{{ certificate.sections.skillsGained }}</p>
      </section>

      <section id="how-i-use-it" class="scroll-mt-28 py-4">
        <h2 class="border-b border-line pb-3 text-2xl font-bold">How I use it</h2>
        <p class="mt-4 max-w-3xl leading-7 text-muted">{{ certificate.sections.howIUseIt }}</p>
      </section>

      <section v-if="certificate.milestones.length" id="milestones" class="scroll-mt-28 py-8">
        <h2 class="border-b border-line pb-3 text-2xl font-bold">Course milestones</h2>
        <ol class="mt-5 space-y-4 border-l border-line pl-5">
          <li v-for="milestone in certificate.milestones" :key="milestone.title" class="relative">
            <span class="absolute left-[-1.63rem] top-1.5 h-2.5 w-2.5 rounded-full bg-brand" aria-hidden="true" />
            <h3 class="font-semibold">{{ milestone.title }}</h3>
            <p v-if="milestone.description" class="mt-1 text-sm leading-6 text-muted">{{ milestone.description }}</p>
          </li>
        </ol>
      </section>

      <section v-if="certificate.skills.length" id="skills" class="scroll-mt-28 py-8">
        <h2 class="border-b border-line pb-3 text-2xl font-bold">Skills</h2>
        <div class="mt-4 flex flex-wrap gap-2">
          <span v-for="skill in certificate.skills" :key="skill"
            class="rounded-full border border-line bg-surface px-3 py-1.5 text-sm font-medium">{{ skill }}</span>
        </div>
      </section>

      <section id="verification" class="scroll-mt-28 py-8">
        <h2 class="border-b border-line pb-3 text-2xl font-bold">Verification</h2>
        <div class="mt-5 rounded-2xl border border-line border-l-4 border-l-brand bg-brand-soft/50 p-5">
          <p class="font-semibold">Verify this credential with the issuer</p>
          <p class="mt-2 text-sm leading-6 text-muted">
            <template v-if="certificate.credentialId">
              Credential ID <span class="font-semibold text-ink">{{ certificate.credentialId }}</span> —
            </template>
            issued by {{ certificate.issuer }}<template v-if="certificate.platform"> via {{ certificate.platform }}</template>,
            {{ certificate.date }}.
          </p>
          <p class="mt-3 break-all font-mono text-sm text-brand">{{ certificate.verifyUrl }}</p>
          <a :href="certificate.verifyUrl" target="_blank" rel="noreferrer"
            class="mt-4 inline-flex items-center gap-1.5 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white no-underline transition hover:bg-brand-strong">
            Verify certificate
            <span aria-hidden="true">↗</span>
          </a>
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
  </div>
</template>
