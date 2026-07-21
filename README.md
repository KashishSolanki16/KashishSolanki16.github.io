# Kashish Solanki — Portfolio

A personal portfolio with **two switchable design variants** to compare:

- **Bold & Colorful** → http://localhost:3000/bold
- **Warm & Approachable** → http://localhost:3000/warm

The floating **Preview** pill (bottom of the screen) flips between them. `/` redirects to `/bold`.

On the **Warm** variant, the **🎨 Customize** button (bottom-left) lets you flip through **5 colour palettes** (Clay, Olive, Berry, Teal, Dusk) and **3 font pairings** (Fraunces·DM Sans, Lora·Nunito, Playfair·Karla) live. Tell me your favourite combo and I'll bake it in as the default (edit the `useState` defaults in `app/warm/page.tsx`; presets live in `lib/warmThemes.ts`).

## Run locally

```bash
npm run dev      # http://localhost:3000
npm run build    # production build / type-check
```

## Edit your content (one place)

Everything — bio, experience, metrics, education, hobbies, links — lives in **`lib/content.ts`**. Edit it once and both variants update.

### Before publishing — TODOs in `lib/content.ts`
- **Metrics:** every number marked `// TODO` is a placeholder. Replace confidential figures with public-safe values (or delete them).
- **Work articles / coverage:** the cards under each job have `href: "#"` dummies — drop in your real links + titles.
- **Social links:** the `socials` array has a dummy "Featured ↗" entry; swap/add your real ones.
- **Hobbies:** the `hobbies` array is placeholder copy — make it yours. Each hobby has an `image: ""` slot: drop a photo in `/public` (e.g. `/hobbies/travel.jpg`) and set the path to fill the "Add a photo" placeholder.
- **Internships:** `internshipsLine` in `content.ts` is the one-liner at the end of Experience — send me the internship names/roles to flesh it out.
- **Photo:** replace `public/headshot-placeholder.svg` and point `profile.headshot` at it.
- **Résumé:** replace `public/resume-placeholder.pdf` with your public-safe PDF.

## Structure

```
app/
  page.tsx          # redirects to /bold
  bold/page.tsx     # Bold & Colorful variant
  warm/page.tsx     # Warm & Approachable variant
  layout.tsx        # fonts + metadata
components/
  shared/SiteNav.tsx   # responsive nav (themed per variant)
  shared/Reveal.tsx    # scroll-in animation wrapper
  VariantSwitcher.tsx  # the Preview pill (remove once you pick one)
lib/content.ts      # ← all your content
```

## Picking a variant & deploying (later)

Once you choose one, we delete the other variant + the switcher, move it to `/`, then deploy to Vercel and point a custom domain at it.
