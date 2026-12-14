<script setup lang="ts">
import { RouterLink } from 'vue-router'
import CompHeader from '@/Components/CompHeader.vue'
import CompFooter from '@/Components/CompFooter.vue'
import { resumes } from '@/Data/resumes.data'
</script>

<template>
  <CompHeader />
  <main class="min-h-screen bg-paper pb-20 pt-28 text-ink">
    <div class="mx-auto w-[calc(100%-32px)] max-w-290">
      <div class="mb-8 flex flex-wrap items-center gap-2 text-sm text-muted" aria-label="Breadcrumb">
        <RouterLink to="/" class="hover:text-brand">Home</RouterLink>
        <span aria-hidden="true">/</span>
        <span class="text-ink">Resumes</span>
      </div>

      <header class="mb-10 max-w-3xl">
        <p class="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-brand">Download</p>
        <h1 class="text-4xl font-extrabold tracking-tight sm:text-5xl">Resumes</h1>
        <p class="mt-4 text-lg leading-8 text-muted">
          Three role-focused resumes, each one page. Open one to read it here, or download it
          straight as a PDF.
        </p>
      </header>

      <div class="grid gap-4 md:grid-cols-3">
        <article v-for="resume in resumes" :key="resume.id"
          class="flex h-full flex-col rounded-2xl border border-line bg-surface p-6 shadow-(--shadow-panel)">
          <p class="text-xs font-bold uppercase tracking-[0.14em] text-brand">Resume</p>
          <h2 class="mt-2 text-2xl font-bold">{{ resume.role }}</h2>
          <p class="mt-2 flex-1 leading-6 text-muted">{{ resume.blurb }}</p>
          <p class="mt-4 break-all font-mono text-xs text-muted">{{ resume.fileName }}.pdf</p>
          <div class="mt-5 flex flex-wrap gap-3">
            <RouterLink :to="{ name: 'resume', params: { id: resume.id }, query: { print: '1' } }"
              class="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white! no-underline transition hover:bg-brand-strong">
              Download PDF
              <span aria-hidden="true">↓</span>
            </RouterLink>
            <RouterLink :to="{ name: 'resume', params: { id: resume.id } }"
              class="inline-flex items-center rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-brand no-underline transition hover:border-brand">
              View
            </RouterLink>
          </div>
        </article>
      </div>
    </div>
  </main>
  <CompFooter />
</template>
