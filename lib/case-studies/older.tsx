import { caseStudies } from "@/lib/content";
import { fromContent } from "./from-content";

// Her two older projects, moved onto the new case-study system (9 Dec). Short roles are her own words
// from content.ts ("I was the UI/UX designer on NINO", "I was the product designer on Move Naija").
const get = (slug: string) => caseStudies.find((c) => c.slug === slug)!;

export const nino = fromContent(get("nino"), {
  slug: "nino",
  title: "NINO/ Food delivery app",
  role: "UI/UX Designer",
  hero: "/work/cs/nino/hero.webp",
  heroAlt: "NINO's home screen on a phone held in a hand, on purple: search, categories and a cheeseburger to add to cart.",
});

export const moveNaijaV1 = fromContent(get("public-ride-sharing"), {
  slug: "public-ride-sharing",
  title: "Move Naija V1/ Public ride-sharing",
  role: "Product Designer",
  hero: "/work/cs/move-naija-v1/hero.webp",
  heroAlt: "The Move Naija splash screen on a phone standing on a dark stone, beside a plant.",
});

// Bree's Footwear (9 Dec, her ask: "the case study layout should match my other ones"). Wording from her Figma
// frame 516:2; her rules for it: no duration, only the snaps after the overview, the store password shown.
// Hero = the card cover at 4:3: the homepage in the Veryfy-style window on the store’s olive.
// The old presentation image is left out: the hero is the same staging, so it read as a repeat.
const bf = get("brees-footwear");
const bfNoRepeat = {
  ...bf,
  sections: bf.sections?.map((s) => ({
    ...s,
    blocks: s.blocks.filter((b) => !(b.type === "images" && b.images.some((i) => i.src.endsWith("/presentation.jpg")))),
  })),
};
export const breesFootwear = fromContent(bfNoRepeat, {
  slug: "brees-footwear",
  title: "Bree's Footwear/ Shopify store",
  headline: "A flats-only shoe store I designed in Figma and built on Shopify with a custom theme.",
  intro:
    "Bree’s Footwear is a fictional shoe store in Lagos that sells only flats: slides, mules, sandals and ballet flats. I made it to show I can take an online store from design to a working Shopify build, with a homepage, product pages, collections and a cart that takes orders through Shopify’s checkout.",
  role: "Product Designer · Design and Shopify build",
  hero: "/work/cs/brees-footwear/hero-v3.webp",
  heroAlt: "The Bree’s Footwear homepage on olive green: “Easy flats for long, full days.” beside a pair of leather slides, with Shop by style below.",
  meta: [{ name: "Live store", value: "brees-footwear.myshopify.com\nPassword: bewcki", href: "https://brees-footwear.myshopify.com" }],
  visualsOnly: true,
  hideTools: true,
  grid: true,
  // 9 Dec, her ask: name every screen in plain words for visitors who aren't technical. Wording is mine, from what
  // each capture shows (content.ts alts).
  captions: (() => {
    const d = "/work/brees-footwear/";
    return {
      [`${d}web-header.jpg`]: { name: "Navigation bar", text: "The bar at the top of every page: a delivery note, the five shoe styles, and search, account and cart." },
      [`${d}web-hero.jpg`]: { name: "Hero", text: "The first thing a shopper sees: what the store sells, and a button to start shopping." },
      [`${d}web-shop-by-style.jpg`]: { name: "Shop by style", text: "The four kinds of flats. Each one opens its own collection." },
      [`${d}web-new-in.jpg`]: { name: "New in", text: "The newest pairs, with prices in naira." },
      [`${d}web-why-flats.jpg`]: { name: "Why flats", text: "Why the store only sells flats, in three short reasons." },
      [`${d}web-bestsellers.jpg`]: { name: "Bestsellers", text: "The pairs people buy most." },
      [`${d}web-newsletter.jpg`]: { name: "Newsletter sign-up", text: "Shoppers leave their email to hear when a new style drops." },
      [`${d}web-footer.jpg`]: { name: "Footer", text: "The links at the bottom of every page: Shop, Help and About." },
      [`${d}web-product.jpg`]: { name: "Product page", text: "One pair: its photos, price, colour, sizes 36 to 42 and Add to cart." },
      [`${d}web-you-may-also-like.jpg`]: { name: "You may also like", text: "More flats suggested under each product." },
      [`${d}web-all-flats.jpg`]: { name: "All flats", text: "Every style in the store in one grid." },
      [`${d}web-cart.jpg`]: { name: "Cart", text: "The pairs a shopper has picked, the total, and Check out." },
      [`group:${d}screen-01-home.jpg`]: { name: "On a phone", text: "The same store on a phone screen, in the order a shopper would see it." },
      [`${d}screen-01-home.jpg`]: { name: "Homepage" },
      [`${d}screen-02-menu.jpg`]: { name: "Menu, opened" },
      [`${d}screen-03-shop-by-style.jpg`]: { name: "Shop by style" },
      [`${d}screen-04-new-in.jpg`]: { name: "New in" },
      [`${d}screen-05-why-flats.jpg`]: { name: "Why flats" },
      [`${d}screen-06-bestsellers.jpg`]: { name: "Bestsellers" },
      [`${d}screen-07-newsletter-footer.jpg`]: { name: "Sign-up and footer" },
      [`${d}screen-08-product.jpg`]: { name: "Product page" },
      [`${d}screen-09-size.jpg`]: { name: "Choosing a size" },
      [`${d}screen-10-you-may-also-like.jpg`]: { name: "You may also like" },
      [`${d}screen-11-all-flats.jpg`]: { name: "All flats" },
      [`${d}screen-12-cart.jpg`]: { name: "Cart" },
    };
  })(),
});
