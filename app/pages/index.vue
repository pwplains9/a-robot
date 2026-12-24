<script setup lang="ts">
useAxiomExperience()
</script>

<template>
  <div class="page">
    <AxiomPreloader />
    <ScrollProgress />
    <AppHeader />
    <MobileNav />

    <main id="home">
      <HeroIntro />
      <VisionSection />
      <ArchitectureSection />
      <ResearchSection />
      <StatementSection />
      <DirectionSection />
      <WaveSection />
      <ContactSection />
    </main>

    <TravelDot />
    <AxiomCursor />
  </div>
</template>
