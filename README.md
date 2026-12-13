# Jameson Adler: author website

The site for Jameson Adler's military thrillers: books with Amazon links, a writing log, early previews of upcoming books, and a mailing list.

There's no build step, no database and no monthly fee. It's plain files: edit them in a text editor, then upload the folder to any free host.

**Live preview:** <https://adthocro123.github.io/jameson-adler-site/>. It's hidden from search engines until launch (see the checklist at the bottom).

---

## See it

Double-click **`index.html`** to open it in your browser. It works offline, though the fonts need an internet connection.

| Page | File | What's on it |
|---|---|---|
| Home | `index.html` | Latest release with an Amazon button, the books, previews, recent log entries, about, newsletter |
| Books | `books.html` | Every book: blurb, release status, Amazon / Kindle Unlimited links, preview links |
| Previews | `preview.html` | A reader for prologues and epilogues. Epilogues sit behind a spoiler warning. Readers can switch to light "paper" mode and change the text size. |
| Field Log | `log.html` | The writing log, plus progress meters for books in progress |

**Field Log and Previews hide until they have something in them.** While their lists are empty, they stay out of the menus and off the home page. Add the first log entry or preview and they appear by themselves.

The newsletter sign-up (**The Dispatch**) is at the bottom of every page.

---

## Editing: all the words live in `content/`

You never have to touch the HTML, CSS or JavaScript. Everything you'll change is in four files:

| File | What it controls |
|---|---|
| `content/site.js` | Tagline, bio, social links, Amazon author page, newsletter |
| `content/books.js` | Books: titles, blurbs, covers, Amazon links, release status |
| `content/log.js` | Field Log entries and progress meters |
| `content/previews.js` | Prologues, epilogues and other excerpts |

Open them in a plain-text editor. [VS Code](https://code.visualstudio.com) is free and highlights mistakes. Don't use Word or Pages, because they'll break the file.

**Three rules**

1. Change the words *inside* the quotes, and keep the quotes, commas and brackets.
2. Long text (log entries, excerpts) goes between backticks: `` `like this` ``. Don't put a backtick inside the text itself.
3. Save, then refresh the browser. If a section disappears, there's a typo. When the site is opened from your own computer, a red banner names the file with the problem.

**Formatting long text**

- Each line is a paragraph. Blank lines between paragraphs are optional.
- `*italic*` and `**bold**`
- `[link text](https://example.com)`
- A line containing only `* * *` (or `#`) is a scene break.
- Straight quotes become curly quotes and `--` becomes an em dash automatically, so you can paste straight from Word or Google Docs.

### Write a Field Log entry

Paste this at the top of the `LOG` list in `content/log.js`, then fill it in:

```js
  {
    date: "2026-12-01",
    title: "What happened today",
    words: 1500,          // words written; negative for cuts, 0 for research days
    tags: ["drafting"],
    body: `
First paragraph.

Second paragraph.
    `,
  },
```

If you're tracking a book in progress, add a progress meter to `WORK_IN_PROGRESS` in the same file (there's a template at the top) and update its `current` number as you go. Entries are sorted by date and numbered (LOG 001, LOG 002...) automatically.

### Add or change a book

Copy the `{ ... }` block in `content/books.js` and paste it underneath. Here's what the main fields do:

- `status`: `"available"`, `"preorder"`, `"coming-soon"` or `"in-progress"`
- `release`: text for the badge, like `"Spring 2027"` or `"March 4, 2027"`
- `links.amazon`: the book's Amazon page. Add `paperback`, `hardcover` or `audiobook` only if they have separate links.
- `kindleUnlimited: true` shows "Read free with Kindle Unlimited"
- `featured: true` puts the book in the big spot on the home page
- `classified: true` hides the title behind a CLASSIFIED cover, for unannounced books

**Covers:** put the image in `assets/covers/` and set `cover: "assets/covers/book-two.jpg"` (Project Vitruvian's cover is already there). The Kindle cover you upload to KDP (1600 × 2560) fits exactly. Shrink big files to about 1000 pixels wide first, so the page loads fast on phones. Until a book has one, the site draws a clean typographic cover, and `coverTone` sets its color: `steel`, `olive`, `rust`, `sand`, `navy` or `black`.

**Amazon links:** the short form is `https://www.amazon.com/dp/ASIN` (the ASIN is listed under "Product details" on the Amazon page). Readers outside the US can use a free universal link from [Books2Read](https://books2read.com), which sends each reader to their own country's Amazon store.

### Add a preview

Each excerpt in `content/previews.js` needs a `book` (the book's `id`), a `part`, a `label` and the text in `body`. Add `spoilers: true` to put it behind the spoiler warning, or `hidden: true` to take it off the site without deleting it.

> **KDP Select / Kindle Unlimited:** while a book is enrolled in KDP Select, Amazon's exclusivity terms restrict distributing its content digitally anywhere else, *including your own website*. Older KDP guidance allowed a 10% sample, but that wording appears to have been removed. Read the current KDP Select terms before a book goes into KU, and be ready to set `hidden: true` on its previews.

---

## Connect the mailing list

The sign-up form works with any email service that offers an HTML embed form. **Kit** (formerly ConvertKit), **Buttondown** and **Mailchimp** all do, and all have free starter plans.

1. Create an account and a sign-up form.
2. Find the form's **HTML embed code** (sometimes called "raw HTML" or "naked form").
3. Find `<form action="...">` in that code, and copy the address inside the quotes into `formAction` in `content/site.js`.
4. Find the email box (`<input ... name="...">`), and copy its `name` into `emailField`. Kit uses `email_address`, Mailchimp uses `EMAIL` and Buttondown uses `email`.

Buttondown shortcut: `formAction: "https://buttondown.com/api/emails/embed-subscribe/YOUR-USERNAME"` with `emailField: "email"`.

When someone subscribes, the provider's confirmation page opens in a new tab and the site tells them to check their inbox. Until it's connected, the form says "Sign-ups open soon."

---

## Put it online (free)

**Already live on GitHub Pages.** The site is published from this repository's `main` branch, and every change goes live about a minute after it's committed.

**Editing in the browser, no software needed:** open a file on github.com (say `content/log.js`), click the ✏️ pencil icon, make the change, then click **Commit changes**. The site updates by itself. To let someone else edit, go to the repository's **Settings → Collaborators → Add people**.

**Prefer Netlify? Netlify Drop is the other easy option:**

1. Create a free account at [netlify.com](https://www.netlify.com) so the site stays up.
2. Go to <https://app.netlify.com/drop> and drag this whole folder onto the page. It's live in seconds at a free `something.netlify.app` address.
3. To update it later, open the site in Netlify, go to **Deploys** and drag the folder in again.

Cloudflare Pages also hosts sites like this for free.

**Custom domain:** check whether `jamesonadler.com` is available at a registrar such as Cloudflare, Porkbun or Namecheap, then follow your host's "add a custom domain" steps (on GitHub: **Settings → Pages → Custom domain**). Once the domain works, update the `og:image` line in the four main HTML files. It currently points to the github.io address, and it needs the new one (`https://yourdomain.com/assets/img/og-image.png`) so link previews keep showing the image.

---

## On Squarespace

The site can also run on Squarespace (Core plan or higher). One paste into Squarespace's Code Injection puts the custom design on four blank Squarespace pages. Everything still loads from GitHub Pages, so editing works exactly as above. The steps are in [`squarespace/README.md`](squarespace/README.md).

---

## Before launch

- [x] Project Vitruvian's title, cover and blurb
- [ ] Rewrite the tagline and About text (`content/site.js`) and the book's one-line `hook` (`content/books.js`) in your own words. They're drafts written to fit the book.
- [ ] Add the Amazon link to Project Vitruvian and switch its `status` to `"available"` (or `"preorder"`), and set `kindleUnlimited: true` if it's in KU
- [ ] Write the first Field Log entry (optional; the log stays hidden until then)
- [ ] Connect the newsletter and test it with a real email address
- [ ] Add the Amazon author page and socials in `content/site.js`
- [ ] Check every page on a phone
- [ ] Let Google in: delete the `<meta name="robots" content="noindex">` line from `index.html`, `books.html`, `log.html` and `preview.html`. **On Squarespace, skip this:** keep those lines so the github.io copy stays out of Google, and use Squarespace's own SEO settings instead.
