# Four-chapter book page: a template

A dark page that a reader scrolls down through four short chapters. Lights are
lit one by one, then put out until one is left. That last flame becomes the full
stop after the book's title, and the details and links follow.

It is the scroll of [only love.](../README.md) with the words taken out, set up as
a starting point for an author's book launch. It is a separate app: the live site
doesn't link to it, build it or deploy it.

The book in it, *What the Ferry Kept* by A. N. Author, **does not exist**. It is
an example: original placeholder text, generated for this template. A strip at
the top of the page says so until you replace it.

## Make a new page

1. Copy this `template/` folder somewhere of its own.
2. Run `npm install`, then `npm run dev`, and open http://localhost:3000.
3. Edit **`content.js`**. It is the only file you need to change.
4. When every line is yours, set `exampleNotice` to `''`, `siteUrl` to the
   finished address and `indexable` to `true`.
5. Run `npm run build`. The finished page is the `out/` folder. Upload it to any
   static host. If it will live in a subfolder, build with
   `BASE_PATH=/folder npm run build`.

Until step 4 the page asks search engines not to list it. The build stops with a
message if `indexable` is on while the example notice is still there, if the
address is missing, if there are not exactly four chapters, or if the title ends
in punctuation.

## What to write

| Field | What it is | Length that fits |
|---|---|---|
| `book.title` | the last thing revealed, very large. Leave off the full stop: the flame supplies it | up to 40 characters; longer titles shrink |
| `description` | search results and shared links | 155 characters |
| `opening.label`, `opening.line` | the first screen | 35 and 60 characters. Words appear one at a time, about three a second |
| `chapters[].line` | the large line of each chapter | 35 characters |
| `chapters[].passage` | a few lines from the book under it, or `''` | 45 words |
| `answer` | the line just before the title | 40 characters |
| `details` | heading, paragraphs, links, facts, author | any. Put the most important link first; it gets the filled button |

The four chapters have fixed scenery, so choose lines that suit it: dust in a
column of light, smoke, flames being lit, flames going out. In chapter four the
words disappear in reverse order, and closing punctuation goes last. A question
works best there.

To send people past the scroll, link to `#book` at the end of the address. It
opens at the details.

Print only praise you have permission to print, with the name of the person who
said it.

Colours are at the top of `app/globals.css`. The fonts load Latin letters only;
another alphabet needs different fonts in `app/layout.js`.

## Accessibility and privacy

With reduced motion switched on, each chapter is a still picture. Screen readers
get every line whole. Without JavaScript, all the text shows at once. The page
has no analytics, stores nothing and makes no requests to other sites.

## Assets and licences

| Asset | Source | Licence |
|---|---|---|
| Cormorant Garamond, Inter | Google Fonts, downloaded at build and served with the page | [SIL Open Font License 1.1](https://openfontlicense.org): free for commercial use |
| Dust, smoke and flames | drawn in code, in `lib/` | Quentin.Code's own work |
| `app/icon.svg` | the icon of only love. | Quentin.Code's own work. Replace it with your own |
| Example text in `content.js` | generated for this template | placeholder, to be replaced |

There are no photographs, music, video or quotations. If you add any, such as a
cover, check that its licence allows it and add a row here.
