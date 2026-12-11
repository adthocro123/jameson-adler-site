/* ==========================================================================
   FIELD LOG
   --------------------------------------------------------------------------
   Two lists live here:

   1. WORK_IN_PROGRESS: the progress meters. Copy this between the [ ] to add one:

      {
        title: "Book Two",
        note: "Title classified",
        stage: "First draft",
        current: 12000,
        target: 90000,
        unit: "words",
        updated: "2026-12-01",
      },

   2. LOG: the entries. Add new ones at the TOP. Copy this between the [ ] to start one:

      {
        date: "2026-12-01",
        title: "What happened today",
        words: 1500,          // words written; negative for cuts, 0 for research days
        tags: ["drafting"],
        body: `
   Write the entry here. Each line is a paragraph.

   *italic*, **bold** and [links](https://example.com) all work.
        `,
      },

   Order doesn't matter; entries are sorted by date automatically.
   Don't use a backtick ( ` ) inside the text.

   While both lists are empty, the Field Log stays out of the menus and off
   the home page. It appears by itself as soon as the first entry is added.
   ========================================================================== */

window.WORK_IN_PROGRESS = [
];

window.LOG = [
];
