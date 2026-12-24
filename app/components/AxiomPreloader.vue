<template>
  <div
    id="axiom-preloader"
    role="progressbar"
    aria-label="Loading AXIOM"
    aria-valuemin="0"
    aria-valuemax="100"
    aria-valuenow="0"
  >
    <div class="preloader-center">
      <canvas id="preloader-canvas" aria-hidden="true"></canvas>
      <div class="preloader-progress-value" aria-hidden="true">
        <span id="preloader-value">0</span><small>%</small>
      </div>
    </div>
  </div>
</template>
