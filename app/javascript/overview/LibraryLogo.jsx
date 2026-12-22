/**
 * @providesModule LibraryLogo
 * 
 */

import * as React from 'react'
import styled from 'styled-components'
import { opacify } from 'polished'

import { Container as TitleCardContainer } from 'shared/TitleCard'


const LibraryLogo = ({
  library,
  href,
}) => (
  <Container
    title={library.name}
    href={
      href ||
      window.location.pathname.replace(
        /cases.*/,
        `catalog/libraries/${library.slug}`
      )
    }
    {...library}
  >
    <Logo src={library.logoUrl} alt={library.name} />
  </Container>
)
export default LibraryLogo

const Container = styled.a`
  position: absolute;
  top: 0;
  width: 67px;
  height: 80px;
  background-color: ${({ backgroundColor }) => backgroundColor};
  border-bottom: 6px solid ${({ foregroundColor }) => foregroundColor};
  border-bottom-left-radius: 4px;
  border-bottom-right-radius: 4px;
  box-shadow: 0px 8px 80px 0px #ebeae460;
  box-shadow: 0px 1px 1px hsla(209, 80%, 10%, 0.05),
    0px 2px 6px hsla(209, 80%, 10%, 0.1);
  transition: box-shadow ease-out 0.1s, background ease-out 0.1s;

  ${TitleCardContainer} & {
    left: 10px;
    /* Rendered before the (position: relative) cover image for tab order,
       so lift it above */
    z-index: 1;
  }

  &[href]:hover,
  &:focus-visible {
    background-color: ${p => opacify(0.1, p.backgroundColor)};
    border-bottom-color: ${p => opacify(0.1, p.foregroundColor)};
    box-shadow: 0px 8px 80px 0px #ebeae4d0;
    box-shadow: 0px 2px 4px hsla(209, 80%, 10%, 0.05),
      0px 8px 24px hsla(209, 80%, 10%, 0.2);
  }

  /* The one deliberate exception to the shared focus ring (blueprint-theme.scss,
     "Keyboard focus"): this ring sits over an arbitrary cover photo, so no single
     surface color can be relied on. A white band inside a dark halo contrasts with
     whatever is underneath. */
  &:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 2px;
    box-shadow: 0 0 0 6px #111, 0px 2px 4px hsla(209, 80%, 10%, 0.05),
      0px 8px 24px hsla(209, 80%, 10%, 0.2);
  }

  &:focus:not(:focus-visible) {
    outline: none;
  }
`
const Logo = styled.img`
  position: absolute;
  bottom: 0;
  width: 43px;
  /* Cap the height so a tall/portrait logo can't scale past the card and spill
     out the top (it is pinned to bottom:0, so overflow grows upward and overlaps
     the content above). object-fit keeps the aspect ratio inside that box.
     Square/wide logos are unaffected — their height is already <= 43px. */
  max-height: 56px;
  object-fit: contain;
  object-position: bottom;
  margin: 12px;
`
