<template>
  <div id="axiom-preloader" role="status" aria-label="Loading AXIOM">
    <div class="preloader-top">
      <span class="preloader-brand">AXIOM<span>INTELLIGENCE LAB</span></span>
      <span class="preloader-phase" id="preloader-phase">Initializing</span>
    </div>
    <div class="preloader-center">
      <canvas id="preloader-canvas" aria-hidden="true"></canvas>
      <div class="preloader-cross preloader-cross-a" aria-hidden="true"></div>
      <div class="preloader-cross preloader-cross-b" aria-hidden="true"></div>
    </div>
    <div class="preloader-bottom">
      <div class="preloader-meta">
        <span>Intelligence takes shape.</span>
        <span class="preloader-label" aria-hidden="true">Loading experience</span>
      </div>
      <div class="preloader-progress" aria-hidden="true">
        <span class="preloader-progress-line"><i></i></span>
        <span class="preloader-progress-value"><span id="preloader-value">00</span><small>%</small></span>
      </div>
    </div>
  </div>
</template>
