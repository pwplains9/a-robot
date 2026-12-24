<script setup lang="ts">
import { principles } from '~/data/content'
</script>

<template>
  <section class="vision light" id="vision" data-theme="light">
    <div class="section-kicker">Our vision</div>
    <div class="vision-lead">
      <h2 class="reveal">What makes a system<br><em>intelligent?</em></h2>
      <p class="reveal">Intelligence is not simply the ability to process data. It is the ability to recognize what matters, relate ideas and act with a clear purpose.</p>
    </div>
    <div class="principles">
      <article v-for="item in principles" :key="item.id" class="principle" :class="item.tone">
        <h3 class="morph-title" :data-text="item.title" :aria-label="item.title">
          {{ item.title }}<span class="dot-anchor" :id="item.id"></span>
        </h3>
        <p>{{ item.text }}</p>
      </article>
    </div>
  </section>
</template>
