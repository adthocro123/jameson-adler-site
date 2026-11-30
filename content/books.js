/* ==========================================================================
   BOOKS
   --------------------------------------------------------------------------
   One { ... } block per book, in reading order. Copy a block to add a book.

   id             short name used in links: lowercase-with-dashes
   title          the book's title
   series         series name ("" if it stands alone)
   seriesNumber   1, 2, 3... (or leave it out)
   status         "available" | "preorder" | "coming-soon" | "in-progress"
   release        shown on the badge: "2027", "Spring 2027", "March 4, 2027"
   hook           one-line pitch
   blurb          back-cover copy, one paragraph per line
   cover          "assets/covers/your-cover.jpg", or "" for a typographic cover
   coverTone      colour of the typographic cover: steel, olive, rust, sand, navy, black
   links          amazon (main link), plus paperback / hardcover / audiobook if separate
   kindleUnlimited  true shows "Read free with Kindle Unlimited"
   featured       true puts this book in the big spot on the home page
   classified     true hides the title and shows a CLASSIFIED cover

   EVERYTHING BELOW IS SAMPLE CONTENT. The titles, characters and blurbs are
   invented placeholders. Search for REPLACE-ME to find the fake links.
   ========================================================================== */

window.BOOKS = [
  {
    id: "black-signal",
    title: "Black Signal",
    series: "The Calder Files",
    seriesNumber: 1,
    status: "available",
    release: "",
    hook: "One intercepted transmission. Eleven names. Forty-eight hours before every one of them disappears.",
    blurb: [
      "The signal lasted nine seconds: a list of eleven names, broadcast in the clear from somewhere it shouldn't exist. By morning, two of the people on it are dead.",
      "Wade Calder left the Army to get away from lists like this one. But his name is number seven, and whoever is working through the rest of them seems to know exactly how he thinks.",
      "No backup. No clearance. No one he can trust. Calder has forty-eight hours to find the source of the signal before it finishes the count.",
    ],
    cover: "",
    coverTone: "steel",
    links: {
      amazon: "https://www.amazon.com/dp/REPLACE-ME",
      paperback: "",
      hardcover: "",
      audiobook: "",
    },
    kindleUnlimited: true,
    featured: true,
  },

  {
    id: "dead-ground",
    title: "Dead Ground",
    series: "The Calder Files",
    seriesNumber: 2,
    status: "coming-soon",
    release: "2027",
    hook: "Every map has blind spots. A recon team just vanished into one.",
    blurb: [
      "In military terms, dead ground is terrain you can't see from where you stand: the fold in the hills, the gully below the ridge, the place an enemy can move unseen.",
      "Recon Team Saber was sent to watch a valley that wasn't supposed to matter. Six hours after their last check-in, they were gone. No bodies. No wreckage. No record they were ever there.",
      "Wade Calder knew one of the men on that team. And he knows the official story, that Saber never existed, is only the first lie.",
    ],
    cover: "",
    coverTone: "olive",
    links: {
      amazon: "",
    },
    kindleUnlimited: false,
  },

  {
    id: "book-three",
    title: "",
    classified: true,
    series: "The Calder Files",
    seriesNumber: 3,
    status: "in-progress",
    release: "",
    hook: "Details are classified. Subscribers to The Dispatch hear first.",
    blurb: "",
    cover: "",
    links: {},
  },
];
