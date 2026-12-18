You are a senior creative front-end developer and award-level web designer. Build a premium, interactive one-page portfolio website for a professional pianist. It must feel like a luxury hotel brand (St. Regis / Emirates Palace level): elegant, cinematic, musical, and very fast.

## Tech stack
- Vite + React + TypeScript
- Tailwind CSS for styling
- Framer Motion for animation, Lenis for smooth scrolling
- No backend. Deploy to GitHub Pages with a GitHub Actions workflow (.github/workflows/deploy.yml). Set Vite `base` to "/sona-vardanian-pianist/".
- Lighthouse target: 95+ on Performance, Accessibility, Best Practices and SEO.

## Brand & visual direction
- Palette: ivory/cream background #F3EDE4, deep crimson #B3261E (her signature red dress), near-black #111111, warm gold accent #C8A96A (used sparingly), soft grey text #5A5A5A.
- Alternate between light ivory sections and dark "concert hall" sections (#0E0E0E with a subtle film-grain texture) for drama.
- Typography: an elegant script for the word "Pianist" (e.g. "Pinyon Script" or "Great Vibes"), a refined serif display for headings ("Cormorant Garamond" or "Playfair Display"), a clean sans-serif for body text ("Poppins" or "Inter"). Load them via Google Fonts with font-display: swap.
- Recurring motif: piano keys. Use thin black/white key stripes as section dividers, crimson key-stripe decorations on the edges (inspired by her CV), and occasional faint musical staff lines in the backgrounds.
- Generous whitespace, editorial magazine-style layouts, large photography.

## Images
I will put the photos in /public/images/. Use these names:
- hero.jpg: red dress, standing at a crystal grand piano in a hotel lobby (wide shot, use as the hero)
- red-closeup.jpg: close-up portrait, red dress, smiling, hands on the keys
- red-seated.jpg: red dress, seated next to a crystal grand piano, looking back
- black-bw.jpg: black-and-white, leaning on the piano
- black-gloves.jpg: black dress, red fingerless gloves, portrait
- black-window.jpg: black dress, standing by a window
- black-flower.jpg: black dress, red flower in her hair, smiling at an open piano
Convert them to WebP/AVIF with responsive srcset (vite-imagetools or a build script). Lazy-load everything except the hero image. Use object-position carefully so faces are never cropped.

## Sections (in this order)

1. **Preloader** (max 1.2s): the name "Sona Vardanian" written in the script font with an SVG stroke animation, while piano keys "press" one by one in a row.

2. **Hero** (full-screen): hero.jpg with a slow Ken Burns zoom and a dark gradient for legibility. Big "Sona" in a bold serif and "Vardanian" in a thin serif, with "Pianist" in crimson script overlapping them (like her CV). Tagline: "Elegant live piano for luxury hotels, private events & weddings — Abu Dhabi, UAE". Two buttons: "Watch Performances" (scrolls to videos) and "Book Sona" (scrolls to contact). Animated scroll indicator shaped like a single piano key.

3. **About**: split layout with red-closeup.jpg on one side and text on the other, with a parallax effect. Text:
"Sona Vardanian is a classically trained pianist with over 15 years of experience performing at some of the most prestigious hotels in the Middle East and Asia — from The St. Regis and Emirates Palace in Abu Dhabi to Marsa Malaz Kempinski in Doha and The Ritz-Carlton in Dubai. Educated at Glazunov Music School No. 2 and the K. Dankevich Musical College in Odesa, Ukraine, she blends classical repertoire, jazz standards, lounge, pop and film music into a refined atmosphere tailored to every venue and occasion."
Animated counters: "15+ Years on stage", "13 Luxury venues", "6 Countries", "4 Languages".

4. **Interactive mini piano** (the signature feature): a stylized, playable 2-octave keyboard. Generate tones with the Web Audio API (a soft piano-like synth with an ADSR envelope; no audio files needed). Support mouse, touch and keyboard (A–K keys). Keys light up crimson when pressed. Caption: "Play a few notes". Sound is off until the first user interaction. Add a small mute toggle.

5. **Performances (videos)**: dark section. Two YouTube videos, IDs `9dMtLE56Pfo` and `4UlCfCuONjQ`. Use a lightweight facade (lite-youtube-embed or a custom thumbnail plus a play button) and load the iframe only on click. Use youtube-nocookie.com. Cards tilt slightly on hover with a crimson glow. Also add a "Watch on YouTube" link.

6. **Experience timeline**: a vertical timeline (horizontal scroll-driven on desktop is a nice bonus) styled like a piano keyboard: every entry is a "key" that presses down and reveals details on hover/tap. Newest first:
- 2026 — Emirates Palace, Abu Dhabi, UAE
- 2025–2026 — The St. Regis Abu Dhabi, UAE
- 2024 — Grand Hyatt Abu Dhabi, UAE
- 2023–2024 — Le Royal Méridien Abu Dhabi, UAE
- 2021–2023 — Burjeel Medical City, Abu Dhabi, UAE
- 2019–2020 — Eastern Mangroves Hotel & Spa by Anantara, Abu Dhabi, UAE
- 2018–2019 — Marsa Malaz Kempinski, The Pearl, Doha, Qatar
- 2016–2017 — Radisson Blu Hotel, Doha, Qatar
- 2015–2016 — InterContinental Bahrain, Manama, Bahrain
- 2015 — Grand Millennium Amman, Jordan
- 2013–2014 — The Ritz-Carlton, Dubai (JBR), UAE
- 2013 — Ayla Hotel, Al Ain, UAE
- 2010–2011 — The Venice Hotel, Shenzhen, China
Add a small world/map strip with the countries highlighted (UAE, Qatar, Bahrain, Jordan, China, Ukraine).

7. **Repertoire & services**: elegant cards with icons: Hotel lobby & lounge, Fine-dining restaurants, Weddings & private events, Corporate galas, Classical recitals. Repertoire chips: Classical, Jazz standards, Lounge, Pop covers, Film & musical themes, Oriental/Armenian melodies.

8. **Education & achievements**: a refined editorial layout:
- Glazunov Music School No. 2, Odesa, Ukraine — graduated with distinction
- K. Dankevich Musical College, Odesa, Ukraine — graduated with recommendation letters
- 2001 — Festival "Strynochki", solo piano
- 2002 — Winner, master-class competition, Switzerland
- 2004 — Festival "Debut", chamber music nomination as concertmaster, Odesa
- 2005 — Festival "Marin" (Association New Music): solo, trio and duets
- 2005 & 2008 — Diplomas, concert-festival "Winter Holidays", Odesa (solo piano & duets)

9. **Gallery**: masonry grid of all photos with a reveal-on-scroll animation and a full-screen lightbox (keyboard arrows, swipe on mobile, ESC to close).

10. **Languages**: an inline elegant strip: English · Russian · Armenian · Ukrainian.

11. **Contact / Booking**: dark section with red-seated.jpg in the background (heavily dimmed).
- Big CTA "Let's create an unforgettable atmosphere"
- WhatsApp button → https://wa.me/971545433992
- Phone → tel:+971545433992
- Email → mailto:sona-v@mail.ru
- Location: Abu Dhabi, UAE — available for events across the UAE and GCC
- A booking form (name, email, event date, venue, event type, message) that opens a pre-filled mailto/WhatsApp message. No backend.

12. **Footer**: name in script, a key-stripe divider, © year, a "back to top" piano-key button.

## Interactions & polish
- Custom cursor on desktop: a small crimson dot that grows over links and becomes a "play" icon over videos. Disable on touch devices.
- Scroll-triggered reveals (fade + slight rise, staggered), parallax on images, magnetic buttons.
- Sticky, minimal header that becomes glassy on scroll; mobile menu as a full-screen overlay with large serif links.
- Scroll progress bar styled as a thin crimson line.
- Respect `prefers-reduced-motion` (turn off parallax, Ken Burns and the preloader animation).
- Fully responsive: mobile-first, perfect on iPhone. Most hotel managers will open it from WhatsApp.

## SEO & meta
- Title: "Sona Vardanian — Pianist in Abu Dhabi | Luxury Hotel & Event Pianist"
- Meta description, Open Graph and Twitter cards (use hero.jpg as og:image), favicon (a piano-key monogram "SV").
- JSON-LD schema `Person` + `MusicGroup`/performer with sameAs YouTube links.
- Semantic HTML, alt texts for all images, sitemap.xml and robots.txt.

## Code quality
- Clean component structure: /src/components (Hero, About, MiniPiano, Videos, Timeline, Services, Education, Gallery, Contact, Footer, Preloader, Cursor), with all content in /src/data/content.ts so texts are easy to edit.
- Accessible: focus states, aria labels, contrast AA, keyboard navigable.
- Write a polished README.md with a preview description, the stack, how to run (`npm i`, `npm run dev`) and how deployment works.

Start by scaffolding the project and the design system (colors, fonts, spacing tokens). Then build the sections one by one and show me the result after the Hero, the mini piano and the timeline.