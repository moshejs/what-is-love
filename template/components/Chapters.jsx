// Normal-flow DOM copy for every station of the descent. All words come from
// content.js. Text never moves once placed; it resolves word by word (CSS,
// trigger-fired) and the canvas does everything else behind this layer.
// Screen readers get each line whole via aria-label; the per-word spans are
// aria-hidden so the text doesn't fragment.

import { Fragment } from 'react'
import { content } from '../content'
import { STATIONS } from '../lib/scrollmap'

const BY_ID = Object.fromEntries(STATIONS.map((s) => [s.id, s]))
const { book, opening, chapters, details } = content

function Station({ id, className = '', children, hidden = false }) {
  const st = BY_ID[id]
  return (
    <section
      id={`st-${id}`}
      data-station={id}
      className={`station ${className}`}
      style={{ '--h': st.h, '--hm': st.hm ?? st.h }}
      aria-hidden={hidden || undefined}
    >
      {children}
    </section>
  )
}

function Words({ words, start = 0 }) {
  return words.map((word, i) => (
    <Fragment key={i}>
      <span className="w" style={{ '--i': start + i }}>
        {word}
      </span>
      {i < words.length - 1 ? ' ' : ''}
    </Fragment>
  ))
}

const split = (text) => text.trim().split(/\s+/)

// The passage waits for its line: one beat per word, then a pause.
function Passage({ text, after }) {
  if (!text) return null
  return (
    <p className="passage" style={{ '--wait': `${split(after).length * 350 + 300}ms` }}>
      {text}
    </p>
  )
}

function Numeral({ n }) {
  return (
    <Station id={`ch${n}-num`}>
      <div className="numeral" data-reveal>
        {chapters[n - 1].label}
      </div>
    </Station>
  )
}

function Question({ n, reveal = true, children }) {
  const { line, passage } = chapters[n - 1]
  return (
    <Station id={`ch${n}-q`}>
      <div data-reveal={reveal}>
        <h2 className="q" aria-label={line}>
          <span aria-hidden="true">
            <Words words={split(line)} />
          </span>
        </h2>
        <Passage text={passage} after={line} />
      </div>
      {children}
    </Station>
  )
}

// Chapter IV is unsaid word by word as the lights go out. Closing punctuation
// is split off so that it can be the last thing to go.
function LastQuestion() {
  const { line, passage } = chapters[3]
  const [, body, mark] = line.trim().match(/^(.*?)([.!?…]*)$/)
  const words = split(body)
  const last = words.length - 1
  return (
    <Station id="ch4-q">
      <div data-reveal>
        <h2 className="q q4" id="q4" style={{ '--n': last }} aria-label={line}>
          <span aria-hidden="true">
            <Words words={words.slice(0, last)} />{' '}
            <span style={{ whiteSpace: 'nowrap' }}>
              <Words words={words.slice(last)} start={last} />
              {mark && (
                <span className="w qm" style={{ '--i': last + 1 }}>
                  {mark}
                </span>
              )}
            </span>
          </span>
        </h2>
        <Passage text={passage} after={line} />
      </div>
    </Station>
  )
}

// The title is drawn very large; a long word or a long title is scaled down.
function Title() {
  const words = split(book.title)
  const last = words.length - 1
  const longest = Math.max(...words.map((w) => [...w].length))
  const fit = Math.min(1, 11 / longest, Math.sqrt(26 / book.title.length))
  return (
    <Station id="title">
      <h1
        className="answer-big"
        id="title-text"
        data-reveal
        aria-label={book.title}
        style={{ '--fit': fit.toFixed(3) }}
      >
        <span aria-hidden="true">
          <Words words={words.slice(0, last)} />{' '}
          <span style={{ whiteSpace: 'nowrap' }}>
            <Words words={words.slice(last)} start={last} />
            <span className="period" id="period">
              .
            </span>
          </span>
        </span>
      </h1>
    </Station>
  )
}

function Details() {
  return (
    <Station id="book" className="book">
      <div className="book-inner" id="book">
        <h2 className="book-heading soft" data-reveal="soft">
          {details.heading}
        </h2>
        {details.paragraphs.map((text, i) => (
          <p className="book-text soft" data-reveal="soft" key={i}>
            {text}
          </p>
        ))}
        {details.links.length > 0 && (
          <ul className="book-links soft" data-reveal="soft">
            {details.links.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        )}
        {details.facts.length > 0 && (
          <ul className="book-facts soft" data-reveal="soft">
            {details.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        )}
        {details.authorBio && (
          <div className="book-author soft" data-reveal="soft">
            <h2>{details.authorHeading}</h2>
            <p className="book-text">{details.authorBio}</p>
          </div>
        )}
        <button className="return-btn" id="return">
          <span className="return-line" aria-hidden="true" />
          {details.back}
        </button>
        {details.footnote && <p className="book-footnote">{details.footnote}</p>}
      </div>
    </Station>
  )
}

export default function Chapters() {
  return (
    <>
      <Station id="threshold">
        <div className="sans-label top-label" id="top-label">
          {opening.label}
        </div>
        <p className="threshold-line" id="threshold-line" aria-label={opening.line}>
          <span aria-hidden="true">
            <Words words={split(opening.line)} />
          </span>
        </p>
        <button className="cue" id="descend">
          <span className="sans-label">{opening.cue}</span>
          <span className="cue-line" aria-hidden="true" />
        </button>
      </Station>

      <Station id="band-a" hidden />
      <Numeral n={1} />
      <Question n={1} />

      <Station id="band-b" hidden />
      <Numeral n={2} />
      {/* this line lands as the smoke breathes out */}
      <Question n={2} reveal="exhale" />

      <Station id="band-c" hidden />
      <Numeral n={3} />
      <Question n={3}>
        <span className="whisper" id="whisper" aria-hidden="true">
          {content.whisper}
        </span>
      </Question>

      <Station id="ch4-fade" hidden />
      <Numeral n={4} />
      <LastQuestion />
      <Station id="ch4-snuff" hidden />
      <Station id="ch4-walk" hidden />

      <Station id="answer-line">
        <p className="answer-line" data-reveal aria-label={content.answer}>
          <span aria-hidden="true">
            <Words words={split(content.answer)} />
          </span>
        </p>
      </Station>
      <Station id="answer-dark" hidden />

      <Title />
      <Details />
    </>
  )
}
