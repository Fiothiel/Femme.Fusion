import type { MenuItem } from "@/types/MenuItem";
import { MenuGroup } from "@/types/MenuItem";

export const menuItems: MenuItem[] = [

  {
    id: "company",
    label: "Företag",
    to: "/foretag",
    order: 10,
    group: MenuGroup.MAIN,
    showOnMobile: true,
    children: [
      {
        id: "company-show",
        label: "Show till företagsevent",
        to: "/foretag/show",
        order: 10,
        group: MenuGroup.MAIN,
        showOnMobile: true,
      },
      {
        id: "company-dance",
        label: "Dans som kick-off & teambuilding",
        to: "/foretag/dansklass",
        order: 20,
        group: MenuGroup.MAIN,
        showOnMobile: true,
      },
      {
        id: "company-booking",
        label: "Skicka förfrågan",
        to: "/kontakt",
        order: 40,
        group: MenuGroup.MAIN,
        showOnMobile: true,
      },
    ],
  },

  {
    id: "dance-courses",
    label: "Dans & kurser",
    to: "/dans-kurser",
    order: 20,
    group: MenuGroup.MAIN,
    showOnMobile: true,
    children: [
      {
        id: "courses",
        label: "Kurser & dansklasser",
        to: "/kurser",
        order: 10,
        group: MenuGroup.MAIN,
        showOnMobile: true,
      },
      {
        id: "group-dance",
        label: "Möhippa & gruppbokning",
        to: "/privat/dansklass",
        order: 20,
        group: MenuGroup.MAIN,
        showOnMobile: true,
      },
      {
        id: "company-dance-link",
        label: "Dans för företag",
        to: "/foretag/dansklass",
        order: 30,
        group: MenuGroup.MAIN,
        showOnMobile: true,
      },
    ],
  },

  {
    id: "show",
    label: "Show",
    to: "/show",
    order: 30,
    group: MenuGroup.MAIN,
    showOnMobile: true,
  },
  {
    id: "about",
    label: "Om oss",
    to: "/om-oss",
    order: 50,
    group: MenuGroup.MAIN,
    showOnMobile: true,
    children: [
      {
        id: "about-us",
        label: "Om Femme Fusion",
        to: "/om-oss",
        order: 10,
        group: MenuGroup.MAIN,
        showOnMobile: true,
      },
      {
        id: "behind-the-scenes",
        label: "Bakom kulisserna",
        to: "/bakom-kulisserna",
        order: 20,
        group: MenuGroup.MAIN,
        showOnMobile: true,
      },
      {
        id: "sta-pa-scenen",
        label: "Stå på scenen med Femme Fusion",
        to: "/sta-pa-scenen",
        order: 30,
        group: MenuGroup.MAIN,
        showOnMobile: true,
      },
    ],
  },
    {
    id: "contact",
    label: "Kontakt",
    to: "/kontakt",
    order: 60,
    group: MenuGroup.MAIN,
    showOnMobile: true,
  },
/* =====================
   Footer menu
   ===================== */

  {
    id: "footer-company",
    label: "För företag",
    to: "/foretag",
    order: 20,
    group: MenuGroup.FOOTER,
    showOnMobile: true,
  },
  {
    id: "footer-private",
    label: "Privat",
    to: "/privat",
    order: 30,
    group: MenuGroup.FOOTER,
    showOnMobile: true,
  },
  {
    id: "footer-show",
    label: "Show",
    to: "/show",
    order: 40,
    group: MenuGroup.FOOTER,
    showOnMobile: true,
  },
  {
    id: "footer-courses",
    label: "Dans & kurser",
    to: "/kurser",
    order: 50,
    group: MenuGroup.FOOTER,
    showOnMobile: true,
  },
  {
    id: "footer-contact",
    label: "Kontakt",
    to: "/kontakt",
    order: 60,
    group: MenuGroup.FOOTER,
    showOnMobile: true,
  },
  {
    id: "footer-support",
    label: "Stötta oss",
    to: "/stotta-oss",
    order: 70,
    group: MenuGroup.FOOTER,
    showOnMobile: true,
  },
/*   {
    id: "footer-musikhjalpen",
    label: "Musikhjälpen 2026",
    to: "/musikhjalpen",
    order: 75,
    group: MenuGroup.FOOTER,
    showOnMobile: true,
  }, */
  {
    id: "footer-about",
    label: "Om oss",
    to: "/om-oss",
    order: 80,
    group: MenuGroup.FOOTER,
    showOnMobile: true,
  },

];
