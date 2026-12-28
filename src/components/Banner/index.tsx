import styled, { keyframes } from 'styled-components';
import { colors } from '../colors';
import { GLYPH_HEIGHT, GLYPH_WIDTH, glyphs } from './glyphs';

const LETTER_GAP = 1;
const LINE_GAP = 2;
const SHADOW = 0.6;

const print = keyframes`
    from {
        clip-path: inset(0 100% 0 0);
    }
    to {
        clip-path: inset(0);
    }
`

const Heading = styled.h1`
    margin: 0.6em 0 0.8em;

    svg {
        display: block;
        width: 100%;
        max-width: 27rem;
        /* One step per pixel column, like a cursor printing it */
        animation: ${print} 900ms steps(36, end) backwards;
    }

    @media (prefers-reduced-motion: reduce) {
        svg {
            animation: none;
        }
    }
`

const HiddenText = styled.span`
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
`

/** One SVG path covering every pixel of the text, with a word per line. */
const toPath = (words: string[]): string =>
  words
    .flatMap((word, line) =>
      [...word].flatMap((letter, index) =>
        (glyphs[letter] ?? []).flatMap((row, y) =>
          [...row].map((pixel, x) =>
            pixel === '#'
              ? `M${index * (GLYPH_WIDTH + LETTER_GAP) + x} ${
                  line * (GLYPH_HEIGHT + LINE_GAP) + y
                }h1v1h-1z`
              : ''
          )
        )
      )
    )
    .join('');

const Banner = ({ text }: { text: string }) => {
  const words = text.toUpperCase().split(' ');
  const longest = Math.max(...words.map((word) => word.length));
  const width = longest * (GLYPH_WIDTH + LETTER_GAP) - LETTER_GAP + SHADOW;
  const height =
    words.length * (GLYPH_HEIGHT + LINE_GAP) - LINE_GAP + SHADOW;
  const path = toPath(words);

  return (
    <Heading>
      <HiddenText>{text}</HiddenText>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <path
          d={path}
          fill={colors.letterShadow}
          transform={`translate(${SHADOW} ${SHADOW})`}
        />
        <path d={path} fill={colors.text} />
      </svg>
    </Heading>
  );
};

export default Banner;
