<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import CompHeader from '@/Components/CompHeader.vue'
import CompFooter from '@/Components/CompFooter.vue'
import { resumes } from '@/Data/resumes.data'

const route = useRoute()

const resume = computed(() => resumes.find((item) => item.id === route.params.id))

let previousTitle = ''

onMounted(() => {
  previousTitle = document.title
  if (resume.value) {
    // Browsers use the page title as the default PDF file name.
    document.title = resume.value.fileName
    if (route.query.print === '1') {
      setTimeout(() => window.print(), 400)
    }
  }
})

onUnmounted(() => {
  document.title = previousTitle
})

function downloadPdf() {
  window.print()
}
</script>

<template>
  <CompHeader />
  <main class="resume-page min-h-screen bg-paper pb-20 pt-28 text-ink">
    <div class="mx-auto w-[calc(100%-32px)] max-w-290">
      <template v-if="resume">
        <div class="no-print mb-6 flex flex-wrap items-center justify-between gap-4">
          <div class="flex flex-wrap items-center gap-2 text-sm text-muted" aria-label="Breadcrumb">
            <RouterLink to="/" class="hover:text-brand">Home</RouterLink>
            <span aria-hidden="true">/</span>
            <RouterLink :to="{ name: 'resumes' }" class="hover:text-brand">Resumes</RouterLink>
            <span aria-hidden="true">/</span>
            <span class="text-ink">{{ resume.role }}</span>
          </div>
          <div class="flex flex-wrap items-center gap-3">
            <RouterLink v-for="item in resumes" :key="item.id"
              :to="{ name: 'resume', params: { id: item.id } }"
              :aria-current="item.id === resume.id ? 'page' : undefined"
              :class="[
                'rounded-full border px-4 py-2 text-sm font-semibold no-underline transition',
                item.id === resume.id
                  ? 'border-brand bg-brand-soft text-brand-strong'
                  : 'border-line bg-surface text-muted hover:border-brand hover:text-ink',
              ]">
              {{ item.role }}
            </RouterLink>
            <button type="button" @click="downloadPdf"
              class="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white! transition hover:bg-brand-strong">
              Download PDF
              <span aria-hidden="true">↓</span>
            </button>
          </div>
        </div>
        <p class="no-print mb-6 text-sm text-muted">
          Download opens your browser's print dialog — choose “Save as PDF”. The file name is set
          automatically to {{ resume.fileName }}.pdf.
        </p>

        <div class="resume-sheet mx-auto" v-html="resume.html" />
      </template>

      <section v-else class="rounded-2xl border border-line bg-surface p-8 text-center">
        <p class="text-sm font-bold uppercase tracking-[0.16em] text-brand">Resume not found</p>
        <h1 class="mt-3 text-3xl font-bold">We couldn’t find that resume.</h1>
        <p class="mt-3 text-muted">It may have moved, or the resume link may be incorrect.</p>
        <RouterLink
          :to="{ name: 'resumes' }"
          class="mt-6 inline-flex rounded-xl bg-brand px-5 py-3 font-semibold text-white! no-underline transition hover:bg-brand-strong"
        >Browse all resumes</RouterLink>
      </section>
    </div>
  </main>
  <CompFooter />
</template>

<style scoped>
.resume-sheet {
  width: 210mm;
  max-width: 100%;
  min-height: 297mm;
  padding: 9mm 15mm;
  background: #ffffff;
  color: #111111;
  font-family: 'Liberation Sans', 'Noto Sans', Arial, sans-serif;
  box-shadow: var(--shadow-panel);
  print-color-adjust: exact;
  -webkit-print-color-adjust: exact;
}

.resume-sheet :deep(h1) {
  font-size: 20pt;
  line-height: 1.15;
  margin: 0 0 2mm 0;
  color: #1a365d;
}

.resume-sheet :deep(.role) {
  font-size: 12pt;
  font-weight: bold;
  color: #1a365d;
  margin: 0 0 2mm 0;
}

.resume-sheet :deep(.contact) {
  font-size: 10pt;
  line-height: 1.4;
  margin: 0 0 3mm 0;
}

.resume-sheet :deep(h2) {
  font-size: 11pt;
  color: #1a365d;
  text-transform: uppercase;
  letter-spacing: 0.4pt;
  margin: 1.6mm 0 1.2mm 0;
  padding-bottom: 1mm;
  border-bottom: 1pt solid #1a365d;
}

.resume-sheet :deep(p) {
  font-size: 10pt;
  line-height: 1.3;
  margin: 0 0 1.2mm 0;
}

.resume-sheet :deep(ul) {
  font-size: 10pt;
  line-height: 1.3;
  margin: 0 0 1.2mm 0;
  padding-left: 5mm;
  list-style: disc;
}

.resume-sheet :deep(li) {
  margin-bottom: 0.7mm;
}

.resume-sheet :deep(.jobhead) {
  font-size: 10pt;
  font-weight: bold;
  margin: 1.5mm 0 0.8mm 0;
}

.resume-sheet :deep(.jobhead span) {
  font-weight: normal;
}

.resume-sheet :deep(.proj) {
  font-size: 10pt;
  font-weight: bold;
  margin: 1.5mm 0 0 0;
}

.resume-sheet :deep(.proj span) {
  font-weight: normal;
}

.resume-sheet :deep(section),
.resume-sheet :deep(.job) {
  break-inside: avoid;
  page-break-inside: avoid;
  display: flow-root;
}

.resume-sheet :deep(a) {
  color: #1a365d;
  text-decoration: underline;
}

.resume-sheet :deep(.footer) {
  font-size: 10pt;
  margin-top: 2mm;
}
</style>

<style>
@page {
  size: A4;
  margin: 0;
}

@media print {
  header,
  footer,
  .no-print {
    display: none !important;
  }

  .resume-page {
    min-height: auto !important;
    padding: 0 !important;
    background: #ffffff !important;
  }

  .resume-page > div {
    width: 100% !important;
    max-width: none !important;
  }

  .resume-sheet {
    width: auto !important;
    max-width: none !important;
    min-height: auto !important;
    box-shadow: none !important;
    /* Chromium print metrics run slightly taller than WeasyPrint's;
       this keeps every resume on exactly one A4 page. */
    zoom: 0.93;
  }
}
</style>
