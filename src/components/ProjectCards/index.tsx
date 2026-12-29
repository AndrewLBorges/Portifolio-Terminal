import { Fragment } from 'react';
import styled from 'styled-components';
import { ProjectCard } from '../../types/output';
import { colors, toneColors } from '../colors';

const Grid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 24rem), 1fr));
    gap: 1.2em 1em;
    max-width: 64rem;
    padding-top: 0.9em;
`

const Card = styled.article`
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 0.5em;
    min-width: 0;
    padding: 1.1em 2ch 0.8em;
    border: 1px solid ${colors.letterShadow};
    overflow-wrap: anywhere;
`

/* Set into the top border, like a pane title in a terminal app */
const Name = styled.h2`
    position: absolute;
    top: -0.75em;
    left: 1ch;
    max-width: calc(100% - 2ch);
    padding: 0 1ch;
    overflow: hidden;
    background: ${colors.screen};
    color: ${toneColors.directory};
    font-weight: 700;
    text-overflow: ellipsis;
    white-space: nowrap;
`

const Tech = styled.p`
    color: ${toneColors.muted};

    span {
        display: inline-block;
    }
`

const Links = styled.p`
    display: flex;
    flex-wrap: wrap;
    gap: 0.4em 3ch;
    /* Lines links up across cards with descriptions of different lengths */
    margin-top: auto;
`

const Link = styled.a`
    color: ${toneColors.command};
    text-decoration: underline;
    text-decoration-thickness: 1px;
    text-underline-offset: 0.25em;

    &:hover {
        text-decoration-thickness: 2px;
    }

    &:focus-visible {
        outline: 2px solid currentColor;
        outline-offset: 2px;
    }

    @media (pointer: coarse) {
        padding: 0.4em 0;
    }
`

const ProjectCards = ({ projects }: { projects: ProjectCard[] }) => (
  <Grid>
    {projects.map(({ name, description, tech, links }) => (
      <Card key={name}>
        <Name>{name}</Name>
        <p>{description}</p>
        {tech.length > 0 && (
          <Tech>
            {tech.map((item, index) => (
              <Fragment key={item}>
                {index > 0 && ' '}
                {/* The comma stays on the same line as its word */}
                <span>
                  {item}
                  {index < tech.length - 1 && ','}
                </span>
              </Fragment>
            ))}
          </Tech>
        )}
        {links.length > 0 && (
          <Links>
            {links.map(({ label, url }) => (
              <Link
                key={url}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label}: ${name}`}
                // The terminal would focus the input and open the keyboard
                onClick={(event) => event.stopPropagation()}
              >
                {label}
              </Link>
            ))}
          </Links>
        )}
      </Card>
    ))}
  </Grid>
);

export default ProjectCards;
