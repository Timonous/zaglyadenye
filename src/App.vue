<script setup>
import { ref } from 'vue'
import ArrowIcon from './ArrowIcon.vue'
import { artwork, community, feature, market, paintings, productUrl } from './gallery'

const lighting = ref('uv')
const hasSwitchedLighting = ref(false)
const brandMark = `${import.meta.env.BASE_URL}brand-mark.svg`
const vkLogo = `${import.meta.env.BASE_URL}vk-logo.svg`

function setLighting(mode) {
  if (lighting.value === mode) return

  lighting.value = mode
  hasSwitchedLighting.value = true
}
</script>

<template>
  <a class="skip-link" href="#main">К содержанию</a>
  <header id="top" class="header">
    <div class="container header-inner">
      <a class="brand" href="#top" aria-label="Загляденье, к началу страницы">
        <img class="brand-mark" :src="brandMark" width="32" height="32" alt="">Загляденье
      </a>
      <nav aria-label="Навигация по странице">
        <a href="#works">Картины</a>
        <a href="#about">О художнице</a>
      </nav>
      <a class="header-vk" :href="community" aria-label="Галерея «Загляденье» ВКонтакте">
        <img :src="vkLogo" width="28" height="28" alt="">
      </a>
    </div>
  </header>

  <main id="main">
    <section class="hero" aria-labelledby="hero-title">
      <div class="container hero-inner">
        <div class="hero-copy">
          <p class="eyebrow">Галерея Жанны</p>
          <h1 id="hero-title">Картины в другом <em>свете</em></h1>
          <p class="lead">Авторские картины флуоресцентным акрилом. Под ультрафиолетом краски начинают светиться и знакомые сюжеты меняются.</p>
          <a class="button primary" href="#works">Смотреть картины <ArrowIcon direction="down" /></a>
        </div>

        <figure class="feature">
          <div class="feature-frame" :data-lighting="lighting">
            <img class="feature-image" :src="artwork(feature.uv.file)" :width="feature.uv.width" :height="feature.uv.height" :alt="feature.uv.alt" :aria-hidden="lighting !== 'uv' || undefined" fetchpriority="high">
            <img class="feature-image daylight" :src="artwork(feature.daylight.file)" :width="feature.daylight.width" :height="feature.daylight.height" :alt="feature.daylight.alt" :aria-hidden="lighting !== 'daylight' || undefined" fetchpriority="low">
            <span v-if="hasSwitchedLighting" :key="lighting" class="feature-wash" aria-hidden="true"></span>
            <div class="lighting" role="group" aria-label="Освещение картины">
              <button type="button" :aria-pressed="lighting === 'daylight'" @click="setLighting('daylight')">Обычный свет</button>
              <button type="button" :aria-pressed="lighting === 'uv'" @click="setLighting('uv')">Ультрафиолет</button>
            </div>
          </div>
          <figcaption class="feature-caption">
            <a :href="productUrl(feature.id)">«{{ feature.title }}» <ArrowIcon width="12" height="12" /></a>
            <span>{{ feature.material }} · {{ feature.size }}</span>
          </figcaption>
        </figure>
      </div>
    </section>

    <section id="works" class="works container" aria-labelledby="works-title">
      <div class="section-heading">
        <div>
          <h2 id="works-title">Работы в галерее</h2>
          <p>Цены и наличие — в магазине ВКонтакте.</p>
        </div>
        <a class="button outline" :href="market">Весь каталог <ArrowIcon /></a>
      </div>
      <ul class="work-list">
        <li v-for="painting in paintings" :key="painting.id">
          <a class="work" :href="productUrl(painting.id)" :aria-label="`Картина «${painting.title}» в магазине ВКонтакте`">
            <div class="work-image">
              <img :src="artwork(painting.file)" :width="painting.width" :height="painting.height" :alt="painting.alt" loading="lazy" decoding="async">
            </div>
            <div class="work-meta">
              <div><h3>{{ painting.title }}</h3><p>{{ painting.material }}</p></div>
              <span class="work-arrow"><ArrowIcon /></span>
            </div>
          </a>
        </li>
      </ul>
    </section>

    <section id="about" class="about" aria-labelledby="about-title">
      <div class="container about-inner">
        <h2 id="about-title">О художнице</h2>
        <div class="about-copy">
          <p>Жанна с детства увлекается творчеством. Для галереи «Загляденье» она пишет картины флуоресцентным акрилом. В «Нимфе» сочетает аэрографию и свободную роспись.</p>
          <p>Если вам понравилась картина, откройте её в магазине или напишите Жанне через сообщество ВКонтакте. Там можно уточнить детали покупки и доставки.</p>
          <a class="button outline" :href="community">Связаться ВКонтакте <ArrowIcon /></a>
        </div>
      </div>
    </section>
  </main>

  <footer class="container footer">
    <a class="brand" href="#top"><img class="brand-mark" :src="brandMark" width="32" height="32" alt="">Загляденье</a>
    <a href="#top">К началу <ArrowIcon direction="up" /></a>
  </footer>
</template>
