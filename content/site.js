/* ==========================================================================
   SITE SETTINGS
   --------------------------------------------------------------------------
   Change the words between the quotes. Keep the quotes, commas and brackets.
   A link left as "" (empty) simply doesn't show up.

   EVERYTHING BELOW IS SAMPLE TEXT. Swap in the real thing before launch.
   ========================================================================== */

window.SITE = {
  penName: "Jameson Adler",
  genre: "Military thrillers",
  tagline: "Small teams. Bad intel. No way out but through.",

  // Amazon author page. Set one up free at https://author.amazon.com
  amazonAuthorPage: "",

  // The About section on the home page. One paragraph per line, in quotes.
  // *italic*, **bold** and [links](log.html) work here.
  about: [
    "Jameson Adler writes military thrillers built on the details: the gear, the radio discipline, the long hours of waiting before the few minutes when everything goes wrong. His stories follow small teams working at the edge of the map, and the people who have to live with what happens there.",
    "He's deep in the next book of *The Calder Files* right now, and logging the work, good days and bad, in the [Field Log](log.html).",
    "For release news, cover reveals and early chapters, join [The Dispatch](#dispatch).",
  ],

  // Optional author photo, e.g. "assets/img/author.jpg". Leave "" to stay faceless.
  photo: "",

  // Social links. Any left as "" stay hidden.
  socials: [
    { label: "Goodreads", url: "" },
    { label: "BookBub", url: "" },
    { label: "Instagram", url: "" },
    { label: "Facebook", url: "" },
  ],

  // Mailing list. See README.md → "Connect the mailing list".
  newsletter: {
    name: "The Dispatch",
    pitch: "New releases, cover reveals and early chapters, plus the odd note from the writing desk. Only when there's news. Unsubscribe anytime.",
    formAction: "",       // the form's action address from your email provider
    emailField: "email",  // the name of their email box: "email", "email_address", "EMAIL"...
  },
};
