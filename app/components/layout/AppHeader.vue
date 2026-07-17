<template>
  <header>
    <LayoutAppContainer class="flex justify-between items-center h-18.75">
      <NuxtLinkLocale
        to="/"
        class="w-60">
        <NuxtImg
          class="w-full h-auto"
          src="/images/logos/movie_hub_logo.png" />
      </NuxtLinkLocale>

      <div>
        <NuxtLinkLocale
          to="/popular"
          class="capitalize">
          {{ $t('app.popular') }}
        </NuxtLinkLocale>

        <NuxtLinkLocale
          to="/movie"
          class="ml-4 capitalize">
          Movies
        </NuxtLinkLocale>

        <NuxtLink
          to="/tv"
          class="ml-4 capitalize">
          TV Shows
        </NuxtLink>

        <NuxtLink
          to="/genres"
          class="ml-4 capitalize">
          Genres
        </NuxtLink>

        <NuxtLink
          to="/people"
          class="ml-4">
          People
        </NuxtLink>
      </div>

      <div class="flex items-center">
        <AppIcon name="search" />

        <SwitchLocalePathLink
          class="ml-2"
          locale="en">
          EN
        </SwitchLocalePathLink>

        <SwitchLocalePathLink
          class="ml-2"
          locale="uk">
          UA
        </SwitchLocalePathLink>
      </div>
    </LayoutAppContainer>
  </header>
</template>