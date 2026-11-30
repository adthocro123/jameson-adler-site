/* ==========================================================================
   FIELD LOG
   --------------------------------------------------------------------------
   Two lists live here:

   1. WORK_IN_PROGRESS: the progress meters. Update "current" as you go.
   2. LOG: the entries. Add new ones at the TOP. Copy this to start one:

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

   EVERYTHING BELOW IS SAMPLE CONTENT. Replace it with the real log.
   ========================================================================== */

window.WORK_IN_PROGRESS = [
  {
    title: "Dead Ground",
    note: "The Calder Files · Book 2",
    stage: "First draft",
    current: 64210,
    target: 95000,
    unit: "words",
    updated: "2026-11-30",
  },
  {
    title: "Book Three",
    note: "Title classified",
    stage: "Outline",
    current: 12,
    target: 30,
    unit: "chapters",
    updated: "2026-11-21",
  },
];

window.LOG = [
  {
    date: "2026-11-30",
    title: "Chapter 22 finally holds together",
    words: 2340,
    tags: ["drafting"],
    body: `
Three tries at the ambush on the river road, and the problem was never the action. It was the point of view. I'd been writing it from Calder's seat, and he's the one guy in that convoy who saw it coming.

Rewrote the whole thing from the driver's side instead. Nineteen years old, two weeks in, convinced the worst thing that can happen today is a flat tire. The scene is half the length and twice as tense.

Tomorrow: the aftermath. Which means the quiet chapter. Which means the hard one.
    `,
  },

  {
    date: "2026-11-24",
    title: "Research day: what night vision actually looks like",
    words: 0,
    tags: ["research"],
    body: `
Zero new words today, and that's fine. Spent the afternoon going down a rabbit hole on night-vision optics: field of view, green versus white phosphor, and how much depth perception you lose.

The short version is that everything I'd written about it in chapter nine was too easy. Calder can't just "see" in the dark. He sees a narrow, flat, grainy tunnel, and he has to keep turning his head to build the picture. That's a gift. It makes the scene slower, and slower is scarier.

Note to self: stop letting characters be good at things for free.
    `,
  },

  {
    date: "2026-11-18",
    title: "Cut 6,120 words. The book is better for it.",
    words: -6120,
    tags: ["revision"],
    body: `
Deleted the entire Brussels subplot. It was well researched. It had a great safehouse scene. It also stopped the book dead for three chapters.

"Kill your darlings" is easy advice to give and miserable advice to take. Everything went into a file called *later.docx*, which is where good ideas go to wait.

The word count went backward this week. The book went forward.
    `,
  },

  {
    date: "2026-11-09",
    title: "Draft one crosses the halfway line",
    words: 1875,
    tags: ["drafting", "milestone"],
    body: `
Halfway: 47,600 words of *Dead Ground*, and the middle is holding. So far. Calder is in the mountains, the team is split, and nobody trusts the radio.

The rule for the second half is the same as the first: one scene a day, no matter how ugly. Ugly scenes can be fixed. Blank pages can't.
    `,
  },

  {
    date: "2026-11-01",
    title: "Opening the log",
    words: 0,
    tags: ["housekeeping"],
    body: `
This is the Field Log: a running record of writing the next Calder book. Word counts, wins, setbacks, research, and the occasional scene that refuses to cooperate.

Why keep it public? Accountability, mostly. It's harder to skip a day when there's a date on the page.

The bigger news (release dates, covers, early chapters) goes out in **The Dispatch**. The log is for the day-to-day.
    `,
  },
];
