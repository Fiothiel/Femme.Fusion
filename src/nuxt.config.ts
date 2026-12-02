// https://nuxt.com/docs/api/configuration/nuxt-config
import eventsData from "./public/data/events.json";


const now = new Date();

const isUpcoming = (event: any) => {
  const date = event.endDate ?? event.startDate;
  return date ? new Date(date) >= now : false;
};

const workshopUrls = (eventsData as any[])
  .filter((e) => {
    if (!e.id || !e.startDate) {
      return false;
    }

    const isWorkshop = e.type === "course"; // justera om du även har "workshop"
    return isWorkshop;
  })
  .map((e) => `/workshops/${e.id}`);

const showUrls = (eventsData as any[])
  .filter((e) => {
    if (!e.id || !e.startDate) {
      return false;
    }

    const isShow = e.type === "show";
    return isShow && isUpcoming(e);
  })
  .map((e) => `/show/${e.id}`);

const extraUrls = ["/tidigare-kurser", "/musikhjalpen", ...workshopUrls, ...showUrls];
  
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["@nuxt/image", "@nuxtjs/sitemap"],  
  site: {
    url: process.env.NUXT_PUBLIC_SITE_URL || 'https://femmefusion.se'
  },
  sitemap: {
    siteUrl: 'https://femmefusion.se',
    // add routes that aren’t easily discoverable:
    urls: extraUrls,
    defaults: { changefreq: 'monthly', priority: 0.7 }
  },
  image: {
    screens: { md: 960, lg: 1280, xl: 1920 },
  },
  css: ["~/assets/styles/main.scss", "@splidejs/vue-splide/css"],
  nitro: {
    preset: "static",
    prerender: {
      // Nuxt will crawl links by default; list extra routes if needed:
      routes: extraUrls,
    },
  },

  app: {
    head: {
      __dangerouslyDisableSanitizers: ["script"],
      title: "Femme Fusion | Show med dans och sång",
      meta: [
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        {
          name: "description",
          content:
                "Femme Fusion är en professionell showgrupp som erbjuder underhållning med dans, sång och scenuttryck för event, fester och företag.",
        },

        // Twitter
        { name: "twitter:title", content: "Femme Fusion" },
        {
          name: "twitter:description",
          content: "Showgrupp med dans, sång och scenuttryck för event, företag och fester i hela Sverige.",
        },
        { name: "twitter:image", content: "https://femmefusion.se/images/meta-2026.webp" },

        // OG
        { property: "og:url", content: "https://femmefusion.se" },
        { property: "og:title", content: "Femme Fusion" },
        {
          property: "og:description",
          content:  "Professionell showgrupp med dans, sång och stark scennärvaro för event och fester i hela Sverige.",
        },
        { property: "og:image", content: "https://femmefusion.se/images/meta-2026.webp" },
        { property: "og:type", content: "website" },

        // Theme
        { name: "theme-color", content: "#660016" },
        { name: "msapplication-TileColor", content: "#b91d47" },
      ],
      link: [
        // Keep these files in /public/favicon/...
        {
          rel: "apple-touch-icon",
          sizes: "180x180",
          href: "/favicon/apple-touch-icon.png",
        },
        {
          rel: "icon",
          type: "image/png",
          sizes: "32x32",
          href: "/favicon/favicon-32x32.png",
        },
        {
          rel: "icon",
          type: "image/png",
          sizes: "16x16",
          href: "/favicon/favicon-16x16.png",
        },
        { rel: "manifest", href: "/favicon/site.webmanifest" },
        {
          rel: "mask-icon",
          href: "/favicon/safari-pinned-tab.svg",
          color: "#660016",
        },
        { rel: "shortcut icon", href: "/favicon/favicon.ico" },
      ],
      script: [
        // GA
        {
          src: "https://www.googletagmanager.com/gtag/js?id=G-6DXJST8ZM1",
          async: true,
        },
        {
          children: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-6DXJST8ZM1');
          `,
        },
        // Meta Pixel
        {
          children: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
            n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}
            (window, document,'script','https://connect.facebook.net/en_US/fbevents.js');
            fbq('init','1551115292450247'); fbq('track','PageView');`,
        },
      ],
      noscript: [
        {
          children: `<img height="1" width="1" style="display:none"
           src="https://www.facebook.com/tr?id=1551115292450247&ev=PageView&noscript=1" />`,
        },
      ],
    },
  },
});
