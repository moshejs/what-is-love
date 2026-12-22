// THE ONLY FILE YOU NEED TO EDIT.
//
// A dark page in four chapters, for launching a book. The scenery is the same
// for every book, so write each chapter's line to suit it:
//
//   I    a column of light, seen only in the dust that crosses it
//   II   smoke that rises along the path the reader's hand has taken
//   III  hundreds of small flames, lit one by one
//   IV   the same flames put out, until one is left
//
// That last flame travels down the page and becomes the full stop after the
// book's title. Then come the details and the links.
//
// Everything below is an example: original placeholder text about a book that
// does not exist, generated for this template. Replace all of it. README.md
// explains each field and its length.

export const content = {
  // Shown in a strip at the top of the page. Set to '' once the words are yours.
  exampleNotice: 'Example: a made-up book',
  // false keeps the page out of search engines. Set to true when it is ready.
  indexable: false,
  // The finished address, for example 'https://www.your-domain.com/'. Needed when indexable is true.
  siteUrl: '',
  // Language of the text, as a code: 'en', 'fr', 'es' …
  lang: 'en',

  book: {
    // No full stop: the flame supplies it.
    title: 'What the Ferry Kept',
    author: 'A. N. Author',
  },
  description:
    'A ferry makes its last crossing with four things aboard that nobody has claimed. An example page for a book that does not exist.',

  opening: {
    label: 'a novel by A. N. Author',
    line: 'Four things were left on the last ferry.',
    cue: 'descend',
  },

  // Exactly four. passage is optional: '' leaves the line on its own.
  chapters: [
    {
      label: 'I',
      line: 'A lantern, still warm.',
      passage:
        'It hung from the hook by the wheelhouse door, where no passenger had any reason to stand. Dust turned in the light of it. Ines put her palm to the glass and took it away again.',
    },
    {
      label: 'II',
      line: 'A breath on the window.',
      passage:
        'Someone had leaned close enough to fog the pane and had written nothing in it. She watched the shape shrink from its edges until there was only the river.',
    },
    {
      label: 'III',
      line: 'A light in every house.',
      passage:
        'The whole far bank had stayed up. One window, then a street of them, then the hill. Nobody had told her there would be anyone to meet.',
    },
    {
      // A question mark at the end of this line outlasts its words.
      label: 'IV',
      line: 'Who puts them out?',
      passage: '',
    },
  ],
  // Whispered in chapter III to a reader who has not stopped moving.
  whisper: 'be still',

  // The line before the title.
  answer: 'She wrote one line in the ledger:',

  details: {
    // The first line under the title.
    heading: 'A novel about the things people mean to come back for.',
    paragraphs: [
      'On the night the bridge opens, the ferry makes its last crossing. Ines Marrow has worked the boat for thirty-one years and has one job left: to list whatever has been left aboard, and send it home.',
      'There are four things on the list. By morning she will have crossed the river nine times, and the last of the four will have turned out to be hers.',
    ],
    facts: ['Novel, 312 pages', 'Hardback, ebook and audiobook', 'Publication date goes here'],
    // Where to buy or read it. Leave out any you don't have.
    links: [
      { label: 'Order from a bookshop', href: 'https://example.com/order' },
      { label: 'Read the first chapter', href: 'https://example.com/first-chapter' },
    ],
    authorHeading: 'The author',
    authorBio:
      'A. N. Author is a placeholder. Two or three sentences go here: where the author lives, what they have written before, and how to reach them.',
    back: 'return',
    // Small print at the very end. '' for none.
    footnote: '',
  },
}
