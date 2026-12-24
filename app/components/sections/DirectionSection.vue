<script setup lang="ts">
import { questions } from '~/data/content'
</script>

<template>
  <section id="possibilities" class="direction light" data-theme="light">
    <div class="section-kicker">Explore the possibilities</div>
    <div class="direction-head">
      <h2 class="reveal">Designed for<br>the unknown.</h2>
      <p class="reveal">Three open questions shaping our exploration of human-centered and adaptive AI.</p>
    </div>
    <div class="accordion">
      <article v-for="item in questions" :key="item.title">
        <button :aria-expanded="item.open ? 'true' : 'false'">
          <span>{{ item.title }}</span>
          <b>{{ item.open ? '−' : '+' }}</b>
        </button>
        <div class="accordion-panel" :class="{ open: item.open }">
          <p>{{ item.text }}</p>
        </div>
      </article>
    </div>
  </section>
</template>
