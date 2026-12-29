# Client sign-off: differences from the live site

This is a plain-English list of every place the new website looks or behaves differently from
the current one at refindyourway.co.uk. It does not cover wording — every word, comma and quote
mark from the live site has been copied across exactly as it is now (typos and all — those are
listed separately, in ISSUES.md, as things to consider fixing later, not things this rebuild
changed).

For each item: what changed, why, and a line to mark **Approved** (keep it) or **Revert** (put it
back the old way). Everything here is a small, deliberate design choice — nothing was changed by
accident, and anything can be put back if you'd prefer the original.

---

## 1. Text that adjusts itself to your screen

**What changed:** Headings and body text now smoothly resize between phone and desktop screens,
instead of jumping between a small set of fixed sizes. On a phone, nothing is now so large that it
overflows the screen, and a heading is never shown smaller than the text underneath it.

**Why:** The old site had a few mobile sizing quirks where headings could overlap or shrink below
body text on small phones.

**Approved / Revert:** ______________________

## 2. Written descriptions added for images (for screen readers)

**What changed:** Every meaningful photo and illustration on the site now has a short written
description attached to it. It is invisible to you as a sighted visitor — it only appears to
someone using a screen reader, to search engines, or if an image fails to load.

**Why:** The current site has no descriptions on any of its images at all, which is a genuine
accessibility gap for blind and low-vision visitors.

**Please review:** the full list of proposed descriptions is in `docs/alt-text-review.md` — please
read the "Proposed alt text" column and flag anything, especially the two descriptions of you and
the names given for Kidge and Sarah Northcott, that you'd word differently.

**Approved / Revert:** ______________________

## 3. The Training page's buttons and colours now match the rest of the site

**What changed:** The Training page was originally built with a different colour scheme (pale blue
pill shapes, a different blue for links, different button shapes) to the rest of the site. Its
buttons and links now use the same green/sage colours and pill-button shape as every other page.
The layout of its cards and courses is unchanged.

**Why:** So Training reads as part of the same website rather than a page that was pasted in from
somewhere else.

**Approved / Revert:** ______________________

## 4. Slightly darker green for small text

**What changed:** The sage green used for some small text — the website's menu links, "read more"
links, and the fine print in the footer — is a little darker than before (the sage used elsewhere,
on backgrounds and borders, is unchanged).

**Why:** The original sage green is very hard to read as small text for anyone with low vision —
it fails the standard accessibility contrast guideline. The darker shade is the same colour family
but easy to read for everyone.

**This is the one change here most likely to want your input** — it's the one place a brand colour
looks slightly different. It's a single, one-line change to put back exactly as it was.

**Approved / Revert:** ______________________

## 5. A new website icon (favicon)

**What changed:** The small icon that appears in a browser tab, bookmarks and a phone's home screen
didn't exist before (the current site has none at all). A new one has been created from the sprout
in your existing logo.

**Why:** Every modern website has one; browsers show a generic blank page icon without it.

**Please review:** look at the icon (it will show in the browser tab once the new site is live, or
Joel can show you beforehand) and say if you'd like something different.

**Approved / Revert:** ______________________

## 6. Blog post cards now have breathing room

**What changed:** On the Blog page and the Solution Focused category page, each post's little card
(title, excerpt, "read more") now has padding inside its border, instead of the text sitting
directly on or outside the edge of the card.

**Why:** On the current site the text overflows its own card outline, which reads as an unintended
glitch rather than a deliberate look.

**Approved / Revert:** ______________________

## 7. Footer copyright line shortened

**What changed:** The line at the very bottom of every page now reads "© [year] S. Stobart | web
services Joel Marks" — the trailing "| carbon neutral hosting" has been removed. The year updates
itself automatically each year.

**Why:** Joel's choice, as the line refers to the previous hosting setup.

**Approved / Revert:** ______________________

## 8. The menu bar stays on screen, and the contact bar tucks away as you scroll

**What changed:** The main menu now stays pinned to the top of the screen as you scroll down the
page, so it's always available. The thin bar above it (showing the email address, phone number and
location) slides out of the way when you scroll down, and slides back as soon as you scroll up even
slightly, or scroll back near the top.

**Why:** On the current site the menu scrolls away with the rest of the page, so it's not available
without scrolling back to the top. This is a common, familiar pattern that keeps navigation handy
without permanently using up screen space for the contact bar.

**Approved / Revert:** ______________________

## 9. A subtle shadow under the menu bar

**What changed:** The menu bar now casts a very soft shadow onto the content below it, which
becomes a little more pronounced once you've scrolled down the page.

**Why:** Helps the menu visually separate from the page content passing underneath it, now that it
stays on screen (see #8).

**Approved / Revert:** ______________________

## 10. The menu highlights the page (or section) you're on

**What changed:** Whichever page you're currently on is underlined in the menu. On the home page,
this underline now moves between "Home", "About" and "Testimonials" as you scroll past each of
those sections — so the menu always shows roughly where you are on the page, not just that you're
somewhere on the home page.

**Why:** Makes it easier to tell where you are, especially on the home page, which is long and has
several of the menu's own links pointing at different parts of it.

**Approved / Revert:** ______________________

## 11. Thinner underline under the current menu item

**What changed:** The underline mentioned in #10 is now about a third thinner than it first was
when this was built.

**Why:** Joel's visual refinement — it reads as a touch heavy at the original thickness.

**Approved / Revert:** ______________________

## 12. Clicking a menu link lands in a more comfortable spot

**What changed:** Clicking "About", "Testimonials" or any other in-page link now scrolls so that
section appears clear of the menu bar, with a little extra breathing room above it, rather than
starting right at the very top edge of the screen. Two links that were slightly wrong on the
current site ("Testimonials" landing on the Blog heading instead; "About" landing partly hidden
under the menu) now land in the right place.

**Why:** More comfortable to read, and fixes two small navigation mistakes already present on the
live site.

**Approved / Revert:** ______________________

## 13. One leaf-themed line moved above three icons instead of below them

**What changed:** On the home page, the sentence "Solution focused conversations can help" now
appears just above the three leaf icons (Divorce / Relationship Breakdown / Bereavement) that
follow it, instead of underneath them. The wording is exactly the same.

**Why:** Reads more naturally as an introduction to the three topics rather than a conclusion
trailing after them.

**Approved / Revert:** ______________________

## 14. Consistent spacing below the introductory section on every page

**What changed:** The space below each page's opening section is now the same everywhere, and
matches the spacing used between every other section on the site.

**Why:** The spacing below the opening section used to be noticeably tighter than the rest of the
page's rhythm; it reads more consistently now.

**Approved / Revert:** ______________________

## 15. A small decorative line under each Training course title

**What changed:** A short underline-style flourish now sits under each course title on the Training
page. It's purely decorative (a screen reader ignores it). It currently spans the full width of the
title's column and is a hairline in thickness.

**Why:** A small visual touch separating the title from the price and details beneath it.

**Approved / Revert:** ______________________

## 16. Training testimonials laid out as a tidy flowing grid

**What changed:** The seven testimonials under "What Healthcare Professionals Say" on the Training
page now flow into neat columns that automatically balance themselves (1 column on a phone, up to 3
on desktop), so each card is only as tall as it needs to be. The testimonials appear in the same
order as before.

**Why:** The original layout mixed a three-across row with an oddly hand-balanced row underneath;
this reads more tidily at every screen size.

**Approved / Revert:** ______________________

## 17. A soft shadow under the book cover image

**What changed:** The photo of Kidge and Sarah's book now has a soft shadow beneath it, lifting it
visually off the coloured panel behind it.

**Why:** A small finishing touch — without it the cover looked slightly flat against its
background.

**Approved / Revert:** ______________________

## 18. A "back to top" button

**What changed:** After scrolling down roughly one screen's worth, a round button appears in the
bottom-right corner that scrolls you straight back to the top of the page when clicked.

**Why:** A common, helpful convenience on long pages; the live site has no equivalent.

**Approved / Revert:** ______________________

## 19. Terms and Conditions link added under each Training course

**What changed:** A new line, "Terms and Conditions (PDF)", appears under each course's
prerequisite line and links to a PDF document.

**Why:** Requested by Joel — this is the one piece of genuinely new text on the site (everything
else is either your existing wording or a screen-reader-only label). The PDF itself was supplied by
Joel.

**Approved / Revert:** ______________________

## 20. Kidge's and Susannah's Training photos are now the same size

**What changed:** On the "Meet Your Facilitators" section of the Training page, Kidge's and
Susannah's photos are now cropped to exactly the same height and shape as each other on tablet and
desktop screens (they were previously slightly different shapes, since the two original photos
aren't quite the same proportions). On a phone, both photos are exactly as they were before this
change.

**Why:** The mismatched proportions read as a small inconsistency sitting side by side; matching
them reads more polished. Cropping is from the top down, so a crop can only ever trim shoulders or
clothing, never a face.

**Approved / Revert:** ______________________

---

## 21. The contact form sends messages again

**What changed:** The "Get in touch" form on the home page now sends through OpenSendForm, Joel's
own form service, and the temporary "Form not working" notice has gone. The fields and the
"Submit" button read as before. A small Cloudflare "are you human?" box appears beside the button
(above it on a phone) to keep out spam, in place of the old site's Google reCAPTCHA. After sending, visitors see a short
"Message sent" confirmation, and if something goes wrong they see an error message. These
messages are new wording that comes with the form service.

**Why:** So enquiries reach you, without filling your inbox with spam.

**Worth knowing:** what visitors type is handled by OpenSendForm, and Cloudflare runs the spam
check. The new privacy page mentions both: see item 27.

**Approved / Revert:** ______________________

---

## 22. "Contact" added to the menu

**What changed:** The main menu now ends with "Contact", which takes you to the "Get in touch" form
on the home page. It is underlined while you are at that part of the page.

**Why:** So the form can be reached from any page in one click.

**Approved / Revert:** ______________________

---

## 23. Blog posts have a narrower, easier-to-read column

**What changed:** On wide screens, the text of a blog post (paragraphs, lists, quotes, pictures and
the headings within the text) now sits in a narrower column in the middle of the white card,
instead of stretching almost its full width. The post title and the "previous / next" links are
unchanged and keep the full width. Nothing changes on phones and tablets, where the text was
already narrow. No wording is changed.

**Why:** Very long lines are tiring to read. Around 70 to 80 characters a line is the comfortable
range.

**Approved / Revert:** ______________________

---

## 24. The footer credit is now a link

**What changed:** In the line at the very bottom of every page, "Joel Marks" now links to Joel's
LinkedIn profile, opening in a new tab. It is white and underlined so it reads as a link. The
wording is unchanged.

**Why:** Joel's choice, as the site's web services credit.

**Approved / Revert:** ______________________

---

## 25. Text about personal details under the form

**New wording:** "We will use your details to respond to your message. Our form system normally deletes its copy once the message has been delivered."

**What changed:** This text now stands under the message box. The human check has its own box under it,
always in light colours, and starts only when someone uses the form.

**Why:** It comes with the newest version of the form service, and tells visitors what happens to their
details.

**Approved / Revert:** ______________________

---

## 26. Names above the boxes, and a hint in the message box

**What changed:** "Name", "Email Address" and "Message" now stand above the boxes of the form, not
inside them. The empty message box shows a hint in grey: "Please use this form to request contact, don’t disclose personal details."
It goes away when someone clicks in the box. What visitors type is a little darker than before.

**Why:** The names stay visible while someone types, and the hint asks visitors not to send private
details.

**Approved / Revert:** ______________________

---

## 27. Privacy page (new wording)

**What changed:** The site has a short privacy page at /privacy/. The line at the bottom of every page now ends "| Privacy", which links to it. The page is not in the menu.

**What it says:** Who owns the site and is responsible for personal details, that the site sets no cookies and does not track visitors, what happens to a message sent with the contact form, and how to ask about personal details or complain.

**Why:** The contact form collects personal details, so visitors should be able to read what happens to them.

**Please check:** The policy is in your name, and you are responsible for it. Please read the whole page.

**Approved / Revert:** ______________________

---

*Prepared 2026-12-16, items 21 and 22 added 2026-12-17, item 23 added 2026-12-18, item 24 added 2026-12-20, items 25 to 27 added 2026-12-29. For the written descriptions referenced in #2, see `docs/alt-text-review.md`.
For anything you'd like changed, the simplest route is to tell Joel which numbered item it is.*
