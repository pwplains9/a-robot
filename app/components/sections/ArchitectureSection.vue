<script setup lang="ts">
import { assemblySteps } from '~/data/content'
</script>

<template>
  <section id="architecture" class="architecture-track assembly-track" data-theme="dark" aria-label="Architecture — evolving forms">
    <div class="assembly-stage" aria-hidden="true">
      <canvas id="assembly-canvas"></canvas>
      <div class="assembly-shade"></div>
      <div class="assembly-guide"><span></span><span></span><span></span></div>
      <div class="assembly-status">
        <span id="assembly-stage-name">Fragment</span>
        <div class="assembly-timeline"><i></i><i></i><i></i></div>
        <span id="assembly-count">01 / 03</span>
      </div>
    </div>
    <div class="assembly-steps">
      <article v-for="step in assemblySteps" :key="step.part" class="assembly-step" :data-part="step.part">
        <div class="assembly-panel">
          <div class="assembly-copy">
            <div class="section-kicker">{{ step.kicker }}</div>
            <h2>{{ step.title }}<br>{{ step.accent }}<span class="accent">.</span></h2>
            <p>{{ step.text }}</p>
          </div>
          <div class="assembly-foot">{{ step.foot }}</div>
        </div>
      </article>
    </div>
  </section>
</template>
