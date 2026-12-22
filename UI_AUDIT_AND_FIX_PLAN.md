# Portfolio UI Fix Checklist (Minecraft-themed)

Based on real screenshots (desktop 1440x900, tablet 1024x768, ultrawide 2560x1080, mobile 390x844) plus tested interactions.

**Verdict:** the pixel-art scenes (landing, home room) and the Skills crafting UI are strong. Everything else drops into generic web UI. Goal: one Minecraft design language everywhere.

**Progress:** Phase 1 `McPanel` foundation done; About page rebuilt (Phase 3, About section done); Projects rebuilt as a lectern book (Phase 4, first pass done); Skills crafting table upgraded with touch input, tooltips and craft feedback (Phase 5, first pass done); Experience rebuilt as an advancements map plus a McPanel detail screen (Phase 3, Experience section done bar the open items below).

**Keep as is:** landing scenes (day/night/rain/campfire), home room framing, swan drawing, Skills crafting UI, Experience board frame.

---

## Phase 1 - Foundation and bugs

### Shared building blocks
- [x] Build one `McPanel` component (vanilla inventory frame: light-gray bevel, dark inner border, 9-slice scaling)
  - [x] `src/components/McPanel.jsx` + `McPanel.css`: redesigned (v2) as a full-screen menu copied from the Create World screen: blurred dark world, tab bar (black tabs, open active tab with white underline), divider lines, stone-textured footer buttons; arrow keys switch tabs; Esc and footer button close; focus handling; reduced-motion support
  - [x] Font: `Minecraft.ttf` only, sizes in multiples of 8 (16/24/32) so the pixel font stays crisp
  - [x] Button bevel tuned step by step with the owner: inner top/left `#aaaaaa` at 85% opacity (3px), inner bottom/right darker `#3a3a3a` fully opaque (right 3px, bottom 6px)
  - [ ] Further `McPanel` visual tweaks, guided by the owner one element at a time (tabs, dividers, backdrop, content area)
  - [x] Companion pieces: `McButton` (stone button, can be a link, `wide` option), `McSlot` (dark inset slot), `McTooltip` (purple-border item tooltip; unused until later panels)
- [ ] Fix pixel font spacing (`word-spacing: 0.4em`, `letter-spacing: 0.04em`) or swap in a font with a proper space glyph
  - [ ] "AboutMe" label on the home room
  - [ ] "Page1of7" on the projects book
  - [ ] "MUSIC:OFF" buttons
  - [ ] "House of Code(India)Pvt.Ltd." in experience detail
- [ ] Replace Feather icons (`FiX`, `FiInfo`, `FiGithub`) with pixel icons
- [x] Close control: v2 replaces the X with the in-game footer button row ("Done" / custom buttons); adopted in About and Experience; still to adopt in Projects and Skills
- [ ] Add a custom pixel cursor (crosshair that turns into a hand on interactive blocks)

### Bugs
- [ ] `/projects` blank white page (crash: `Cannot read properties of undefined (reading 'title')`)
- [ ] `/skills` renders on flat gray with no room behind it
- [ ] Redirect unknown routes to `/homepage`; `/projects` and `/skills` open the matching panel (deep links)
- [ ] Add a "Connection Lost" dirt-screen 404 with a "Back to Title Screen" button
- [ ] Fix React console warning about non-boolean attribute (`alpha`) on every load
- [ ] Fix home-wall Experience board cropped at its right edge (replace screenshot with an item frame holding a map or book)
- [ ] Make Resume a clear oak sign or book and quill, with tooltip "Download Resume (PDF)"
- [ ] Fix mobile Skills: result slot clipped at the bottom
- [x] Fix mobile About: "Away from the keyboard" line cut off (tabbed layout; verified at 390x844)
- [ ] Set `<title>` in `index.html` (still "portfolio-v4") and add meta and OG tags

---

## Phase 2 - Home room and landing page

### Home room interactions
- [ ] Block-select outline (black wireframe) on hover for chest, lectern, crafting table, frame, sign
- [ ] Vanilla-style tooltip with lore (purple border, white name, gray italic line, e.g. "Opens: About Me")
- [ ] Remove floating black label pills (fixes "Projects" overlapping the lectern)
- [ ] One-time hint: "Look around, click the blocks."
- [ ] Physical click feedback
  - [ ] Chest lid opens
  - [ ] Lectern page flips
  - [ ] Crafting table crafts
- [ ] Room life
  - [ ] Dog follows the cursor, sits when idle
  - [ ] Cat jumps on the lectern
  - [ ] Lanterns flicker
  - [ ] Clicking the window cycles day/night
- [ ] Bottom hotbar navigation (slots 1-5: About, Projects, Skills, Experience, Resume)
- [ ] Number keys 1-5 select hotbar slots on desktop
- [ ] Esc opens a pause-menu panel (Back to Game, Resume, Contact, Music, Quit to Title)

### Landing page
- [ ] Fix status-line contrast (dark text on the sunset scene): dark translucent tooltip background or text shadow
- [ ] "ENTER WORLD" gets real button states (gray, light hover with white outline, dark pressed, click sound)
- [ ] Add yellow rotated splash text beside the title ("Now hiring!", "Also try Skills!")
- [ ] Replace tagline with a role line ("Full-stack developer - Mumbai"); keep "Inspire to Create" as a rotating splash

### Loading screen
- [ ] Rebuild as "Joining world": tiled dirt background, "Loading terrain...", green XP-style bar
- [ ] Rotating loading tips
- [ ] Drive progress from real asset loading (remove fake timer)

---

## Phase 3 - About and Experience

### About (Player screen)
- [x] Rebuild on `McPanel` (replace glass blur card); now three tabs: Player, Stats, Contact
- [x] Skin on the left, rotates with the mouse, waves on click (3D tilt toward the cursor; click replays the wave)
- [x] Statistics-style stats on the Stats tab, as alternating rows like the in-game Statistics list (live from data: projects 7, internships 2, skills unlocked 32, home biome Mumbai; the "years coding" and "coffee" jokes were dropped to avoid made-up numbers)
- [x] Paragraphs become three short book pages (parchment book with prev/next buttons and "Page 1 of 3")
- [x] Education tab (B.Tech, Class XII, Class X from the resume) in a written-book panel; add schools in `educationData.js`
- [x] Contact becomes a Contact tab of stacked stone buttons (like the option list in the reference) with brand icons; "Download Resume" sits in the footer
  - [ ] Compass = LinkedIn
  - [ ] Ender pearl = GitHub
  - [ ] Book and quill = Email
- [x] Hobbies as the original rotating text only ("Away from the keyboard, I'm usually ...", gold, on the Stats tab)
- [x] Mobile: About as a written book with page-turn buttons

### Experience (Advancements tree)
**Status:** shipped. Map nodes and the detail screen are driven by `src/data/experienceData.js`, so a new internship is one new entry (set `advancement`, `nodeLabel`, `shortDate`, `highlights`, `description`, `details`, `techStack`, `linkedIn`).

Map
- [x] Branches for each internship, named as vanilla advancements: "Stone Age" (Jun-Jul 2025) and "Getting an Upgrade" (May-Jul 2026) (replaces the earlier "Hello, Production" / "The Wizard" names)
- [x] Nodes generated from the data (no per-node JSX), real `<button>`s with keyboard focus
- [x] Distinct frame icon per node, date under each node
- [x] Labels are advancement toasts under each icon (dark rounded box, yellow title, white body, orange date); absolutely positioned so the connector centres on the icon
- [x] Short connector: white bar with black bands above and below
- [x] XP bar with the level number (Level 2 = internships done), built from `experience_bar.png` (frame) and `experience_advance.png` (fill, animates in on open); no "Developer" caption
- [x] Background `exp_bg_1.png` kept sharp (`image-rendering: pixelated`, panel aspect matches the image)
- [x] Education lives on the About screen as its own tab instead (data in `src/data/educationData.js`); the map root stays the grass-block "Start" node
- [x] XP is real: level = number of internships (add/remove one and it moves by 1); fill = progress through the most recent internship by its `start`/`end` dates (capped at 90%, so the bar is never full). See `getLevel` / `getXpProgress` in `experienceData.js`
- [ ] Per-level level-up animation (currently only the fill animates on open)
- [x] ~~Locked grey final node "Next Adventure: You?"~~ dropped by choice

Detail screen
- [x] Rebuilt on `McPanel` (title bar, glass body, "Done" footer button); navy glass modal and Feather close icon removed
- [x] Header: company logo inside `logo_frame.png`, "Advancement made: ..." line, role, date | type | location
- [x] 3 headline numbers on wood-plank boxes (`button-template.png`), e.g. 20+ pages / 9 DB entities / 6-step wizard
- [x] Full write-up shown by default ("Read more" button tried and removed); `description` holds short bullets as a fallback
- [x] Gold nugget bullets (`bullet_point.png`)
- [x] Tech stack chips framed with `skills/hover.png`, aligned with the heading, bottom padding matches the top
- [ ] Internship 1 stats are placeholders (6 HR modules / RBAC / SQL): replace with real numbers
- [ ] Give "Getting an Upgrade" its own LinkedIn link (currently `null`, button hidden); the shared URL was removed
- [ ] Remove the thin dark text outline (`-webkit-text-stroke` from McPanel) on the rest of the detail text if wanted (done on the stat numbers only)

---

## Phase 4 - Projects

**Status:** first pass shipped (commit "refined project section"). The original plan (item-frame wall plus written book) was replaced by a single lectern book that pages through projects; the unchecked items below are still open ideas.

### Overview
- [ ] Wall of item frames, one per project, all 7 visible at once
- [ ] Click a frame to zoom into the project
- [ ] Flagship projects get the enchanted purple glint
- [ ] Status shown as item rarity colors (gold flagship, aqua live, gray in-progress)
- [ ] Larger, readable previews (current screenshots are tiny with whitespace)

### Done: lectern book viewer
- [x] Projects open as a book on the lectern (`lecturn_page.png` portrait on mobile/tablet, new `lecturn_page_extended.png` wide art on desktop) instead of the dark SaaS modal
- [x] Desktop book is laid out on a fixed 1240x585 stage and scaled to fit the window (0.5x-1.5x), so text and art keep their proportions
- [x] Page turning: prev/next page buttons, left/right arrow keys, sliding page-turn animation, "Project X of N" counter
- [x] Each page: title, GitHub button (and Live Demo button only when a link exists), framed preview (image, or looping muted video for projects with one, e.g. brag), "Built with" stack list, summary, Highlights list, "Why I Built It"
- [x] Projects data gained `summary`, `why`, `stack` and `highlights` fields (with fallbacks to the long description, features and technologies)
- [x] Pixel UI assets for the book: `project-frame`, `bullet`, `button-template`, `skills-icon`, `why-icon`
- [x] Responsive CSS for the portrait book on tablets and phones, plus a mobile close button
- [x] Removes the empty bottom third and the hard-to-spot "i" entry point (the book opens directly)

### Project detail (written book) - still open
- [x] Replace the dark SaaS modal with a written book
- [ ] Book pages of 6-8 lines with "Page 2/5" footer and real next-page arrows
  - [ ] Cover with screenshot
  - [ ] Problem
  - [ ] Architecture
  - [ ] What I learned
- [ ] Architecture as a redstone-style diagram
- [ ] Features as advancements with icons
- [ ] Learnings as loot drops ("You obtained: RAG pipeline design")
- [ ] Tech stack as item icons in a mini hotbar with vanilla tooltips (text list of up to 5 is in; icons and tooltips are not)
- [ ] Missing live link shows a barrier block with tooltip "Not deployed yet. Source on GitHub" (for now the Live Demo button is simply hidden)
- [ ] Project title uses the pixel font (currently Nunito)
- [x] Make the detail entry point obvious (the book opens directly; no "i" icon)
- [x] Remove the empty bottom third of each book page

---

## Phase 5 - Skills feedback and polish

### Crafting table - done (first pass)
- [x] Touch support: tap a skill to select it (yellow outline), tap a grid slot to place it; tapping a filled slot with nothing selected clears it (drag and drop still works on desktop)
- [x] Shift-click or double-click a skill to send it to the first empty slot
- [x] Clicking a recipe clears the grid and places the ingredients one by one (140 ms apart)
- [x] Hover tooltip with the skill name only, framed with `hover.png` (9-slice border-image, 13px pixel font, 6px/14px padding), follows the cursor, mouse-only; applies to inventory and grid slots
- [x] Correct craft: synthesized chime (Web Audio, no audio file) plus a pixel particle burst from the result slot
- [x] "Discovered X/16" recipe counter, saved in `localStorage`
- [x] Recipe book shows undiscovered recipes as dark silhouettes with a "???" tooltip (still clickable to auto-fill)
- [x] Near-miss hint: when one ingredient is missing, the result slot shows a faded "???" icon

### Crafting table - still open
- [ ] Recipe-book glow until first opened
- [ ] Clicking a recipe fills the grid with translucent ghost items (currently real items, placed step by step)
- [ ] Correct craft: item-pickup bounce, advancement toast ("Full Stack Crafter")
- [ ] Wrong combo: grid shakes plus "No matching recipe" tooltip
- [ ] Hint line under the grid: "Drag items from your inventory into the grid" (also mention tap on mobile)
- [ ] Mobile: single-column scrolling inventory with a fixed tab row
- [ ] Inventory is capped at 9 slots (`slice(0, 9)`); make it scroll or add rows before any tab grows past 9
- [ ] AI/ML tab is still disabled ("coming soon"); enable it or hide it, and host its hotlinked icons locally
- [ ] Add missing skills (Git, Tailwind, Next.js, Linux, SQL) with matching recipes if used
- [ ] Move the Skills hover tooltip onto the shared `McTooltip` so panels use one component

### Advancements and extras
- [ ] Advancement toasts sliding in at top right ("Local Explorer")
- [ ] "4/8 found" progress counter for advancements (the recipe "Discovered X/16" counter already exists in Skills)
- [ ] Trophy item opens an Advancements view with hidden ones
  - [ ] Pet the dog
  - [ ] Light the lantern
  - [ ] Craft the MERN stack
  - [ ] Open the chest twice
- [ ] `/` chat styled like Minecraft chat (`/hire`, `/resume`, `/email`)
- [ ] Sound pass: chest, book page, anvil (project open), XP orb (advancement)
- [ ] Pause-menu-style volume slider

---

## Phase 6 - Responsive, performance, accessibility

### Mobile and responsive
- [ ] Keep the whole room visible on mobile (currently crops out swan, lanterns, side desk); make it pannable
- [ ] Verify tablet (1024x768) and ultrawide (2560x1080) after the changes

### Performance
- [ ] Convert backgrounds to WebP/AVIF, resize to about 1920px (currently 3-7 MB PNGs, 69 MB assets total)
- [ ] Delete unused background variants (`bg_day.png`, `bg_sunset_3/4/5.png`, `bg_sunrise.png`, `bg_night.png`, `about_me_bg_10.png`, ...)
- [ ] Preload only the active scene
- [ ] Remove unused dependencies: `gsap`, `lenis`, `ogl`, `axios`
- [ ] Decide whether `three` is worth keeping for the dust effect
- [ ] Remove or revive unused `Hotbar.jsx` (reuse for the mobile nav) and `PageTransition.jsx`

### Code cleanup
- [x] Delete leftover About-only code (`ContactCard` removed; `RotatingText` is used again for hobbies)
- [ ] Deduplicate landing-page scene buttons (desktop and mobile)
- [ ] Deduplicate sidebar markup in `Skills.jsx` (tab slot is copy-pasted four times; extract a `TabSlot` component and a label map)

### Accessibility
- [ ] Add `prefers-reduced-motion` handling
- [ ] Make scene objects keyboard-accessible (`button` or `tabIndex` + key handlers, focus states)
- [ ] Add `aria-label`s and meaningful alt text on scene objects
- [ ] Raise body text size and contrast over image backgrounds (About done: solid panel background; remaining panels pending)

---

## Final check
- [ ] Re-screenshot every screen (desktop, tablet, ultrawide, mobile) and confirm there is no generic web UI left
- [ ] Console is clean (no errors or warnings)
- [ ] Every route and deep link works
