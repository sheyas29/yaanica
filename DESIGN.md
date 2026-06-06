<!-- SEED: re-run /impeccable document once the design stabilizes to capture final tokens. -->

# Design System: Yaanica

## 1. Overview

**Creative North Star: "The Butterfly Cabinet"**

A midnight-blue velvet display case in a private collector's home. Silver-framed jewelry on dark fabric. One piece catches a deep red light from a nearby lamp. The room is quiet, intimate, confident. Not a retail store. A personal collection you're being invited to browse.

The palette is drawn from a butterfly wing: deep navy, cool silver, atmospheric blue, and a single flash of cherry red where you don't expect it. The system rejects warm gold/amber (the AI jewelry reflex), ambient glow decorations, and template-grid layouts.

**Key Characteristics:**
- Committed dark blue as the dominant surface color
- Silver metallic typography that reads like engraved metal
- Cherry red used with extreme discipline (one element per viewport)
- Magazine editorial layout where no two product presentations match
- Decisive, confident motion (no bounce, no spring)

## 2. Colors

**The Butterfly Wing Palette.** Five colors from one source. The rarity of the cherry accent is what makes the whole palette work.

### Primary
- **Dark Blue / Midnight** (#0D243B): The body. The velvet case. 85%+ of the surface.

### Secondary
- **Sky Blue** (#A7CADF): Headline color. Cool, luminous, slightly otherworldly.
- **Blue Jeans** (#325978): Borders, dividers, hover states. The structural mid-tone.

### Neutral
- **Silver Stars** (#B8C3C7): Body text. Like engraved silver type.
- **Pure White** (#E8ECF0): Highlights only. Product prices, hero headlines.

### Accent
- **Black Cherry** (#730F1A): The single flash of warmth. Primary CTA, the checkout button, one drenched section. Nothing else.

### Named Rules
**The Black Cherry Rule.** Cherry appears on at most ONE interactive element per viewport. If it's on every button, it becomes wallpaper. Its power comes from scarcity.

## 3. Typography

**Display Font:** Bricolage Grotesque (variable, with optical size axis)
**Body Font:** Geist Sans (clean, neutral, high-readability)

**Character:** Bricolage has round, opinionated geometry at display sizes that gets distinctively wide. Paired with Geist's neutrality, the display font carries the entire brand voice while body text stays invisible.

### Hierarchy
- **Display** (Light 300, clamp(3rem, 7vw, 5.5rem), line-height 1.05): Hero headlines only.
- **Headline** (Light 300, 2rem-2.5rem, line-height 1.2): Product names, section titles.
- **Body** (Regular 400, 0.875rem, line-height 1.7): Descriptions, copy. Max 65ch.
- **Label** (Regular 400, 0.625rem, tracking 0.3em, uppercase): Category tags, navigation links.

### Named Rules
**The Light Weight Rule.** Display and headline text uses weight 300 (Light), never Bold. The confidence comes from size and tracking, not heaviness.

## 4. Elevation

This system is flat. No box shadows, no layered cards, no elevation hierarchy. Depth is conveyed through opacity and brightness: images sit at brightness 0.9, and lift to 1.0 on hover. That one shift is the only "elevation" in the system.

### Named Rules
**The Brightness Lift Rule.** Hover states on images use `brightness(0.9) → brightness(1.0)` instead of scale transforms or shadow additions. The effect is subtle, intimate, like a light being turned up.

## 5. Components

<!-- To be scanned when tokens stabilize. -->

## 6. Do's and Don'ts

### Do:
- **Do** present each product in a unique layout. Full-width, reversed, asymmetric pair, compact row.
- **Do** use cherry (#730F1A) only for the primary action in a viewport.
- **Do** keep body text in Silver Stars for a metallic engraved quality.
- **Do** use decisive easing (cubic-bezier 0.16, 1, 0.3, 1) for all transitions.

### Don't:
- **Don't** use warm gold, amber, peach, or coral. That is the old palette and the AI jewelry reflex.
- **Don't** add ambient glow radial gradients or decorative blur effects behind content.
- **Don't** use identical card grids with uniform sizing.
- **Don't** add star ratings, "POPULAR" badges, or numbered section markers.
- **Don't** use uppercase tracked eyebrows above every section.
- **Don't** use bounce, spring, or elastic easing curves. This palette is midnight velvet, not playground.
