<script setup lang="ts">
withDefaults(defineProps<{
  href?: string
  label?: string
}>(), {
  href: '#home',
  label: undefined
})
</script>

<template>
  <a :href="href" class="brand" :aria-label="label">
    <span class="symbol"><i></i><i></i><i></i></span>
    <span>AXIOM<span class="brand-sub">INTELLIGENCE LAB</span></span>
  </a>
</template>
