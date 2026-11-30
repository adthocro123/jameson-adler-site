/* ==========================================================================
   PREVIEWS: prologues, epilogues and other excerpts
   --------------------------------------------------------------------------
   book        the book's id from books.js (e.g. "dead-ground")
   part        short name used in the link: "prologue", "epilogue", "chapter-1"
   label       what readers see: "Prologue", "Epilogue", "Chapter One"
   title       optional scene title
   dateline    optional place and time line under the title
   spoilers    true seals it behind a spoiler warning
   hidden      true takes it off the site without deleting it
   body        the text, between backticks. Each line is a paragraph.
               A line with just * * * is a scene break.
               Don't use a backtick ( ` ) inside the text.

   Paste straight from Word or Google Docs. Straight quotes become curly
   quotes and -- becomes an em dash automatically.

   KDP SELECT: if a book is enrolled in KDP Select / Kindle Unlimited,
   Amazon restricts publishing its content anywhere else, including here.
   Check the current KDP Select terms, and use hidden: true if needed.

   EVERYTHING BELOW IS SAMPLE TEXT, written only to show the layout.
   ========================================================================== */

window.PREVIEWS = [
  {
    book: "dead-ground",
    part: "prologue",
    label: "Prologue",
    title: "The Quiet Hour",
    dateline: "Forty miles past the border · 0340 hours",
    spoilers: false,
    body: `
The radio had been quiet for six hours, and Staff Sergeant Eli Navarro had started to hate the sound of nothing.

He lay on his stomach in the rocks above the valley, rifle tucked into his shoulder, and counted what he could hear. Wind over the ridgeline. The tick of cooling stone. Doyle breathing through his nose two meters to his left, slow and even, the way they'd all been taught.

No engines. No dogs. No voices.

That was the problem.

The village below should have been waking up by now -- ovens, goats, a generator coughing to life. Instead the houses sat dark and square in the gray light, every door shut, every window blind.

"Nobody's home," Doyle whispered.

"Somebody's home," Navarro said. "They're just not answering."

He keyed the handset twice -- *still here, still watching* -- and waited for the double click back from the command post forty miles behind them.

Nothing.

He tried again. Static, then a long, flat hiss, as if the whole sky had exhaled at once.

Behind him, Kessler shifted in the rocks. "Sarge. Movement. Road, two o'clock."

Navarro rolled to the scope. A single truck crawled up the valley road with no lights, a tarp lashed over its bed. It stopped beside the village well. Four men climbed down. They didn't look around. They didn't hurry.

They knew exactly where they were going.

So did the man who stepped out of the passenger seat last: tall, gray-bearded, in a jacket far too clean for these mountains. He turned, very slowly, and looked straight up the slope.

Straight at them.

Navarro didn't move. He didn't breathe.

*Six hours of silence,* he thought. *Six hours, and they never once tried to jam us.*

They hadn't needed to.

They'd been listening the whole time.

* * *

At 0347 the command post logged a two-click transmission from Recon Team Saber.

It was the last anyone heard from them.
    `,
  },

  {
    book: "dead-ground",
    part: "epilogue",
    label: "Epilogue",
    title: "After Action",
    dateline: "Arlington National Cemetery · Six months later",
    spoilers: true,
    body: `
The headstones ran in perfect lines down the hill, white against the green, and Calder walked them the way he'd once walked a patrol route: slowly, reading every one.

He found Navarro's near the bottom, in the newer section, where the grass hadn't quite taken yet.

For a long time he didn't say anything. There was nothing in the official record to say. No valley. No village. No team called Saber. *A training accident,* the letter to the family had said, and the family had believed it, because why wouldn't they?

Calder took the handset from his jacket pocket -- scorched, the cord melted short -- and set it at the foot of the stone.

"They heard you," he said quietly. "Took a while. But they heard you."

Behind him, a car door closed. He didn't turn around. He knew the footsteps.

"You're a hard man to find," Doyle said.

"That's the idea."

"Yeah." Doyle stopped beside him and looked down at the stone for a while, then out across the hill. "Thing is, Wade, somebody found you first."

He held out an envelope. No stamp. No return address. Just a line of letters and numbers across the front in small, careful handwriting.

A grid reference.

Calder looked at it for a long moment.

Then he took it.
    `,
  },
];
