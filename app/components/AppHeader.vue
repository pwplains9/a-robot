<script setup lang="ts">
import { navLinks } from '~/data/content'
</script>

<template>
  <header id="header">
    <BrandMark label="AXIOM home" />
    <nav id="nav" aria-label="Main navigation">
      <a v-for="link in navLinks" :key="link.href" :href="link.href">{{ link.label }}</a>
    </nav>
    <a href="#contact" class="nav-contact">The next frontier <span class="tiny-point"></span></a>
    <button class="menu" aria-expanded="false" aria-label="Open navigation" aria-controls="mobile-nav">
      <span class="menu-label">Menu</span>
      <span class="menu-icon" aria-hidden="true"><i></i><i></i></span>
    </button>
  </header>
</template>
