// Stops a build that would publish the example, or a half-filled content file.
import { content } from '../content'

const problems = []
if (content.chapters.length !== 4) problems.push('there must be exactly four chapters.')
if (/[.!?…]$/.test(content.book.title.trim()))
  problems.push('the title must not end in punctuation: the flame is its full stop.')
if (content.indexable && content.exampleNotice)
  problems.push("indexable is true but exampleNotice is still set. Replace the example text, then set exampleNotice to ''.")
if (content.indexable && !/^https:\/\//.test(content.siteUrl))
  problems.push('indexable is true but siteUrl is not a full https:// address.')
if (problems.length) throw new Error(`content.js: ${problems.join(' ')}`)
