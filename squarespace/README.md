# Putting the site on Squarespace

One paste into Squarespace's Code Injection shows the custom design on four Squarespace pages. The design, books, previews and log still come from the GitHub Pages copy, so you keep editing `content/*.js` on GitHub as before.

**You need:** a Squarespace **Core** plan or higher (Basic doesn't include Code Injection). GitHub Pages has to stay switched on, because Squarespace loads everything from it.

---

## 1. Make the four pages

Add four blank pages in Squarespace and give them these URLs (page settings → **URL Slug**):

| Page | URL |
|---|---|
| Home | your homepage (`/`) |
| Books | `/books` |
| Previews | `/previews` |
| Field Log | `/field-log` |

- Use your existing homepage. Whatever is on it gets hidden.
- They can sit under **Not Linked**. The site has its own menu.
- Make Previews and Field Log now, even though they stay hidden until they have content.

## 2. Paste the code

**Pages → Website Tools** (at the bottom) **→ Code Injection**. Paste everything from [`header-injection.html`](header-injection.html) into the **Header** box, then click **Save**.

To copy it from GitHub, open the file and click the **Copy raw file** button (two overlapping squares, top right of the code).

## 3. Check it

Open the site in a private window. In the Squarespace editor you'll see the custom pages too, but when you click **Edit** on one of them, Squarespace's blank page appears instead. That's deliberate, so the editor keeps working.

---

## Good to know

- **Editing doesn't change.** Edit `content/*.js` on GitHub. Squarespace shows the change within about 10 minutes.
- **Leave the `noindex` lines on GitHub.** They now only hide the github.io copy from Google, so it doesn't compete with your real site. Squarespace decides whether Google sees the Squarespace site (its SEO and site-visibility settings).
- **Page titles and descriptions** now come from Squarespace (each page's settings → **SEO**). Suggested descriptions:
  - Home: *Military thrillers by Jameson Adler, author of Project Vitruvian, a Cold War technothriller. Join The Dispatch for release news, cover reveals and early chapters.*
  - Books: *Every Jameson Adler military thriller, in reading order, with Amazon and Kindle Unlimited links and early previews.*
  - Previews: *Read prologues and epilogues from upcoming Jameson Adler military thrillers before release day.*
  - Field Log: *Jameson Adler's writing log: word counts, wins, setbacks and research from the next military thriller.*
- **Link preview image and browser icon:** upload `assets/img/og-image.png` as the site's social sharing image and `assets/img/apple-touch-icon.png` as its browser icon in Squarespace's settings.
- **Anything you add to those four pages in Squarespace stays hidden.** Other Squarespace pages you create (a shop or a blog, say) keep Squarespace's own design and menu.
- **Different URLs?** Change the `PAGES` list near the top of the code to match.
- **Wrong addresses** show Squarespace's own 404 page, not the site's "Signal Lost" page.
- **If GitHub Pages is ever unreachable,** visitors see Squarespace's own page for those four URLs instead of a broken one.
