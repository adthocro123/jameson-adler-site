/* ==========================================================================
   PREVIEWS: prologues, epilogues and other excerpts
   --------------------------------------------------------------------------
   book        the book's id from books.js (e.g. "project-vitruvian")
   part        short name used in the link: "prologue", "epilogue", "chapter-1"
   label       what readers see: "Prologue", "Epilogue", "Chapter One"
   title       optional scene title
   dateline    optional place and time line under the title
   spoilers    true seals it behind a spoiler warning
   hidden      true takes it off the site without deleting it
   body        the text, between backticks. Each line is a paragraph.
               A line with just * * * is a scene break.
               Don't use a backtick ( ` ) inside the text.

   Copy this between the [ ] to add one:

      {
        book: "project-vitruvian",
        part: "prologue",
        label: "Prologue",
        title: "",
        dateline: "Rundu, South West Africa · 1983",
        spoilers: false,
        body: `
   Paste the text here.
        `,
      },

   Paste straight from Word or Google Docs. Straight quotes become curly
   quotes and -- becomes an em dash automatically.

   While this list is empty, Previews stays out of the menus and off the
   home page. It appears by itself as soon as the first preview is added.

   KDP SELECT: if a book is enrolled in KDP Select / Kindle Unlimited,
   Amazon restricts publishing its content anywhere else, including here.
   Check the current KDP Select terms, and use hidden: true if needed.
   ========================================================================== */

window.PREVIEWS = [
];
