<template>
  <div class="flex min-h-screen flex-col bg-sand">
    <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-clay-dark focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-sand">
      {{ $t('nav.skip') }}
    </a>
    <SiteHeader />
    <div id="main" tabindex="-1" class="flex-1">
      <slot />
    </div>
    <SiteFooter />
  </div>
</template>
