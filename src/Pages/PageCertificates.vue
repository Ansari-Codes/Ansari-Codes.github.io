<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import CompHeader from '@/Components/CompHeader.vue'
import CompFooter from '@/Components/CompFooter.vue'
import CompCertCard from '@/Components/Certificates/CompCertCard.vue'
import CompCertPage from '@/Components/Certificates/CompCertPage.vue'
import { certificates } from '@/Data/certificates.data'

const route = useRoute()

const selectedCertificateId = computed(() => {
  const certificateId = route.query.cert
  return typeof certificateId === 'string' ? certificateId : undefined
})

const selectedCertificate = computed(() =>
  certificates.find((certificate) => certificate.id === selectedCertificateId.value),
)

const selectedCertificateIndex = computed(() =>
  certificates.findIndex((certificate) => certificate.id === selectedCertificate.value?.id),
)

const previousCertificate = computed(() =>
  selectedCertificateIndex.value > 0 ? certificates[selectedCertificateIndex.value - 1] : undefined,
)

const nextCertificate = computed(() =>
  selectedCertificateIndex.value >= 0 && selectedCertificateIndex.value < certificates.length - 1
    ? certificates[selectedCertificateIndex.value + 1]
    : undefined,
)
</script>

<template>
  <CompHeader />
  <main class="certificates-page min-h-screen bg-paper pb-20 pt-28 text-ink">
    <div class="mx-auto w-[calc(100%-32px)] max-w-290">
      <div class="mb-8 flex flex-wrap items-center gap-2 text-sm text-muted" aria-label="Breadcrumb">
        <RouterLink to="/" class="hover:text-brand">Home</RouterLink>
        <span aria-hidden="true">/</span>
        <RouterLink :to="{ name: 'certificates' }" class="hover:text-brand">Certificates</RouterLink>
        <template v-if="selectedCertificate">
          <span aria-hidden="true">/</span>
          <span class="text-ink">{{ selectedCertificate.title }}</span>
        </template>
      </div>

      <template v-if="!selectedCertificateId">
        <header class="mb-10 max-w-3xl">
          <p class="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-brand">Verified learning</p>
          <h1 class="text-4xl font-extrabold tracking-tight sm:text-5xl">Certificates</h1>
          <p class="mt-4 text-lg leading-8 text-muted">
            Courses I have completed and can prove — what each one taught me, the skills it
            built, and how those skills show up in my shipped work.
          </p>
        </header>

        <div class="grid gap-4 sm:grid-cols-2">
          <CompCertCard v-for="certificate in certificates" :key="certificate.id" :certificate="certificate" />
        </div>
      </template>

      <template v-else-if="selectedCertificate">
        <CompCertPage
          :certificate="selectedCertificate"
          :previous-certificate="previousCertificate"
          :next-certificate="nextCertificate"
        />
      </template>

      <section v-else class="rounded-2xl border border-line bg-surface p-8 text-center">
        <p class="text-sm font-bold uppercase tracking-[0.16em] text-brand">Certificate not found</p>
        <h1 class="mt-3 text-3xl font-bold">We couldn’t find that certificate.</h1>
        <p class="mt-3 text-muted">It may have moved, or the certificate link may be incorrect.</p>
        <RouterLink
          :to="{ name: 'certificates' }"
          class="mt-6 inline-flex rounded-xl bg-brand px-5 py-3 font-semibold text-white! no-underline transition hover:bg-brand-strong"
        >Browse all certificates</RouterLink>
      </section>
    </div>
  </main>
  <CompFooter />
</template>
