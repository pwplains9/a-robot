<script setup lang="ts">
import { researchControls, researchStates, researchVisuals } from '~/data/content'
</script>

<template>
  <section class="research light" id="research" data-theme="light">
    <div class="section-kicker">Research directions</div>
    <h2 class="reveal">Three directions<br>for intelligence.</h2>
    <div class="research-track">
      <div class="research-feature research-sticky">
        <div class="research-img optical" id="optical-study">
          <div class="research-visuals">
            <img
              v-for="(image, index) in researchVisuals"
              :key="image.src"
              class="research-visual"
              :data-image="index"
              :src="image.src"
              :alt="image.alt"
              width="1536"
              height="1024"
              loading="lazy"
              decoding="async"
            >
          </div>
          <div class="optical-sweep" aria-hidden="true"></div>
          <div class="optical-lens" aria-hidden="true"><i></i><i></i><i></i></div>
          <div class="optical-reticle" aria-hidden="true"></div>
          <span id="optical-caption">Representation / optical layers</span>
          <button id="optical-toggle" class="optical-control" aria-pressed="false">Inspect detail <span>+</span></button>
        </div>
        <div class="research-copy">
          <div class="research-text-stack">
            <div v-for="state in researchStates" :key="state.title" class="research-state">
              <h3>{{ state.title }}</h3>
              <p>{{ state.text }}</p>
            </div>
          </div>
          <div class="research-controls" role="group" aria-label="Explore research directions">
            <button
              v-for="(label, index) in researchControls"
              :key="label"
              :data-optic="index"
              :aria-pressed="index === 0 ? 'true' : 'false'"
            >
              {{ label }}
            </button>
          </div>
        </div>
      </div>
    </div>
    <div class="research-feature reverse">
      <div class="identity-card">
        <canvas id="identity-study" aria-hidden="true"></canvas>
        <div class="identity-caption">A visual system for intelligence<span>AXIOM — Form & signal</span></div>
      </div>
      <div class="research-copy reveal">
        <h3>Make intelligence legible.</h3>
        <p>Complex models should be easier to understand. We explore visual and human-centered design as a way to communicate how intelligent systems are structured and how they behave.</p>
        <div class="topic-list"><span>Systems</span><span>Human context</span><span>Design</span></div>
      </div>
    </div>
  </section>
</template>
