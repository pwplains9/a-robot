<script setup lang="ts">
import { mobileLinks } from '~/data/content'
</script>

<template>
  <aside id="mobile-nav" class="mobile-nav" aria-hidden="true" inert>
    <div class="mobile-nav-inner">
      <div class="mobile-nav-top">Explore AXIOM <span class="tiny-point"></span></div>
      <nav aria-label="Mobile navigation">
        <a v-for="link in mobileLinks" :key="link.href" :href="link.href">
          {{ link.label }}<span aria-hidden="true">↘</span>
        </a>
      </nav>
      <div class="mobile-nav-bottom">
        <span>Intelligence takes shape.</span>
        <span>AXIOM / 2026</span>
      </div>
    </div>
  </aside>
</template>
