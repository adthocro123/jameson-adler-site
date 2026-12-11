/* ==========================================================================
   BOOKS
   --------------------------------------------------------------------------
   One { ... } block per book, in reading order. To add a book, copy the
   whole block below (from { to },) and paste it underneath.

   id             short name used in links: lowercase-with-dashes
   title          the book's title
   series         series name ("" if it stands alone)
   seriesNumber   1, 2, 3... (or leave it out)
   status         "available" | "preorder" | "coming-soon" | "in-progress"
   release        shown on the badge: "2027", "Spring 2027", "March 4, 2027"
   hook           one-line pitch
   blurb          back-cover copy between backticks, one paragraph per line
   cover          "assets/covers/your-cover.jpg", or "" for a typographic cover
   coverTone      colour of the typographic cover: steel, olive, rust, sand, navy, black
   links          amazon (main link), plus paperback / hardcover / audiobook if separate
   kindleUnlimited  true shows "Read free with Kindle Unlimited"
   featured       true puts this book in the big spot on the home page
   classified     true hides the title and shows a CLASSIFIED cover

   Once Project Vitruvian is on Amazon: paste its link into amazon below and
   change status to "available". The site then shows "Out now" and a
   "Buy on Amazon" button everywhere the book appears.
   ========================================================================== */

window.BOOKS = [
  {
    id: "project-vitruvian",
    title: "Project Vitruvian",
    series: "",
    status: "coming-soon",
    release: "",
    hook: "The CIA built the perfect soldier, then erased him. Now it wants him back.",
    blurb: `
Thaddeus "Thad" Reynolds was built in a government lab in 1968 as part of an experimental super-soldier program. He and eight others were called Vitruvians, the perfect soldiers. By 1975, Thad was the last surviving Vitruvian, and his legal existence was erased in a CIA cover-up when the program came under threat of a congressional investigation and public exposure.
Eight years later, he is a gun for hire guarding fuel convoys on the Angolan border under a borrowed name when Walter Strake, the CIA handler who ran the program that made him, tracks him down to a hotel in Rundu. Strake wants proof of a secret Soviet weapons program, and he knows the exact bait to make Thad go after it. The Soviets took the body of Leon Kovacs, the friend Thad left behind on a Laotian ridge ten years ago, and they may not have been finished with him.
Set during one of the most volatile years of the 1980s, *Project Vitruvian* is a globe-trotting Cold War technothriller that takes Thad from the border wars of Southern Africa, back to American soil for the first time in fifteen years, and behind the Iron Curtain in East Germany.
    `,
    cover: "assets/covers/project-vitruvian.jpg",
    links: {
      amazon: "",
      paperback: "",
      hardcover: "",
      audiobook: "",
    },
    kindleUnlimited: false,
    featured: true,
  },
];
