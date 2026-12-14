import { createRouter, createWebHistory } from 'vue-router'
import PageLanding from '@/Pages/PageLanding.vue'
import PageProjects from '@/Pages/PageProjects.vue'
import PageCertificates from '@/Pages/PageCertificates.vue'
import PageResumes from '@/Pages/PageResumes.vue'
import PageResume from '@/Pages/PageResume.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: PageLanding },
    { path: '/projects', name: 'projects', component: PageProjects },
    { path: '/certificates', name: 'certificates', component: PageCertificates },
    { path: '/resumes', name: 'resumes', component: PageResumes },
    { path: '/resume/:id', name: 'resume', component: PageResume },
  ],
})

export default router
