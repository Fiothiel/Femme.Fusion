<template>
  <article class="campaign">
    <header class="campaign__intro">
      <figure class="campaign__cover">
        <NuxtImg
          class="campaign__image"
          :src="groupImage"
          alt="Fem medlemmar i Femme Fusion i röda scenkläder framför en båge av ballonger"
          width="1200"
          height="1293"
          sizes="100vw md:600px"
          fetchpriority="high"
        />
        <NuxtImg
          class="campaign__badge"
          src="/images/musikhjalpen/vi-stodjer-musikhjalpen.webp"
          alt="Vi stödjer Musikhjälpen"
          width="100"
          height="100"
          densities="x1 x2"
        />
      </figure>
      <div>
        <h1>Femme Fusion dansar för Musikhjälpen 2026</h1>
        <p>
          Vi är Femme Fusion, en showgrupp från Linköping. När Musikhjälpen sänder från vår stad
          vill vi bidra genom att dansa. Därför har vi startat <strong>Femme Fusions dansbössa</strong>
          till stöd för årets insamling för <strong>psykisk hälsa i krig och kris</strong>.
        </p>
        <a :href="donationUrl" class="button">Ge till dansbössan</a>
      </div>
    </header>

    <section class="campaign__section">
      <h2>Därför samlar vi in</h2>
      <p>
        Pengarna som samlas in kan bland annat bidra till samtalsstöd och trygga platser
        för människor som lever i krig och kris.
      </p>
      <figure class="testimonials__item testimonials__item--long testimonials__item--compact campaign__quote">
        <blockquote class="testimonials__quote">
          Jag har ungefär tio år av ätstörningar i bagaget. För mig gjorde dagvården i
          Linköping stor skillnad, även om det tog tid och mer än ett försök. Jag vet vad
          det har betytt för mig att få stöd. Det är en av anledningarna till att jag
          vill vara med och samla in i år.
        </blockquote>
        <figcaption class="testimonials__from">Kristina</figcaption>
      </figure>
      <p>Tack för att du bidrar eller delar vår bössa vidare.</p>
    </section>

    <section class="campaign__section">
      <h2>Från musikvideon till Stora torget</h2>
      <p>
        Vi dansade i Hans &amp; Valters musikvideo. <strong>Fredag 4 december</strong> tar vi
        med oss samma koreografi till <strong>Stora torget i Linköping</strong>. När bandet spelar
        i glasburen under passet som börjar <strong>kl. 10</strong> dansar vi ute på torget.
        Kom gärna förbi och heja!
      </p>
      <figure>
        <NuxtImg
          class="campaign__image"
          src="/images/musikhjalpen/space-1996.webp"
          alt="En dansare från Femme Fusion ler med armarna utsträckta i en bar med neonbelysning"
          width="1440"
          height="720"
          sizes="100vw md:700px"
          loading="lazy"
        />
        <figcaption class="campaign__caption">Femme Fusion i musikvideon till <i>Space - 1996</i> av Hans &amp; Valter.</figcaption>
      </figure>
    </section>

    <section class="campaign__section">
      <h2>Se oss på lördag</h2>
      <p>
        <strong>Lördag 5 december runt kl. 18.55</strong> framför vi eget material med
        både sång och dans i <strong>Ljusgloben på Hospitalstorget</strong>. Det är fri entré.
      </p>
    </section>
  </article>
</template>

<script setup lang="ts">
import { applyPageSeo } from "@/services/seo-service";

definePageMeta({ showHero: false });

const donationUrl = "https://bossan.musikhjalpen.se/femme-fusions-dansboessa/";
const groupImage = "/images/musikhjalpen/femme-fusion.webp";
const siteUrl = useRuntimeConfig().public.siteUrl as string | undefined;

applyPageSeo({
  title: "Femme Fusion dansar för Musikhjälpen 2026",
  description:
    "Stötta Femme Fusions dansbössa för Musikhjälpen 2026 och se oss dansa utanför glasburen på Stora torget i Linköping den 4 december.",
  path: "/musikhjalpen",
  image: new URL(groupImage, siteUrl ?? "https://femmefusion.se").href,
});
</script>

<style lang="scss" scoped>
.campaign {
  width: min(100% - 4rem, 104rem);
  margin: 0 auto;
  padding: clamp(3rem, 6vw, 7rem) 0;
  display: grid;
  gap: clamp(4rem, 7vw, 8rem);
  line-height: 1.65;

  h1,
  h2 {
    margin: 0 0 1.6rem;
    text-align: left;
    text-transform: none;
    line-height: 1.15;
  }

  h1 {
    font-size: clamp(3.2rem, 4.8vw, 5.6rem);
  }

  p {
    margin: 0 0 1.6rem;
  }

  figure {
    margin: 0;
  }

  &__caption {
    margin-top: 0.8rem;
    font-size: 1.4rem;
  }

  &__intro {
    display: grid;
    grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
    align-items: center;
    gap: clamp(2.4rem, 5vw, 6rem);
  }

  &__cover {
    position: relative;
    aspect-ratio: 4 / 3;

    .campaign__image {
      position: absolute;
      inset: 0;
      height: 100%;
      object-fit: cover;
      object-position: center 22%;
    }
  }

  &__badge {
    position: absolute;
    top: clamp(0.8rem, 3%, 1.6rem);
    left: clamp(0.8rem, 3%, 1.6rem);
    width: clamp(5.6rem, 18%, 10rem);
    height: auto;
  }

  &__image {
    display: block;
    width: 100%;
    height: auto;
  }

  &__section {
    width: min(100%, 70rem);
    justify-self: center;
  }

  figure.campaign__quote {
    margin-bottom: 1.6rem;
  }

  @media (max-width: 800px) {
    &__intro {
      width: min(100%, 60rem);
      justify-self: center;
      grid-template-columns: minmax(0, 1fr);
    }
  }
}
</style>
