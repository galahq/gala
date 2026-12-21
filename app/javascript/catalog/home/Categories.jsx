/**
 * @providesModule Categories
 * 
 */

import * as React from 'react'
import styled from 'styled-components'
import { FormattedMessage } from 'react-intl'

import { CatalogDataContext } from 'catalog/catalogData'
import { CatalogSection, SectionTitle } from 'catalog/shared'
import MaybeSpotlight from 'shared/spotlight/MaybeSpotlight'

const Categories = () => {
  const [{ tags }] = React.useContext(CatalogDataContext)

  const get = name => tags.find(t => t.name === name)

  return (
    <>
      <Section spotlight title="naturalResources">
        <NaturalResourcesGrid>
          <NaturalResourceLink name="water" tag={get('water')} />
          <NaturalResourceLink name="materials" tag={get('materials')} />
          <NaturalResourceLink name="energy" tag={get('energy')} />
          <NaturalResourceLink name="land" tag={get('land')} />
          <NaturalResourceLink name="biosphere" tag={get('biosphere')} />
        </NaturalResourcesGrid>
      </Section>

      <Section title="globalSystems">
        <GlobalSystemsGrid>
          <GlobalSystemLink name="food" tag={get('food')} />
          <GlobalSystemLink name="climate" tag={get('climate')} />
          <GlobalSystemLink name="health" tag={get('health')} />
        </GlobalSystemsGrid>
      </Section>
    </>
  )
}
export default Categories

const Section = ({ children, spotlight = false, title }) => (
  <CatalogSection solid>
    <SectionTitle>
      <MaybeSpotlight
        placement="top"
        spotlightKey={spotlight ? 'catalog_categories' : undefined}
      >
        {({ ref }) => (
          <span ref={ref}>
            <FormattedMessage id={`catalog.${title}`} />
          </span>
        )}
      </MaybeSpotlight>
    </SectionTitle>
    {children}
  </CatalogSection>
)

export const NaturalResourcesGrid = styled.div`
  display: flex;
  overflow-x: auto;
  /* overflow-x: auto makes this a scroll container that clips on all sides, which
     cut off the 2px-offset keyboard focus ring around each tile (so tabbing looked
     like it skipped them). Pad by the ring's reach (2px offset + 2px width) and
     cancel it with a negative margin so the layout doesn't move. */
  padding: 4px;
  margin: -4px;

  & > * {
    flex: 1;
    min-width: 130px;

    &:not(:last-child) {
      margin-right: 1em;
    }
  }

  @media (max-width: 800px) {
    flex-direction: column;

    & > * {
      height: 100px;
      overflow: hidden;

      img {
        max-height: 100px;
        object-fit: cover;
        object-position: 0 60%;
      }
    }

    & > *:not(:last-child) {
      margin-right: 0;
      margin-bottom: 1em;
    }
  }
`

export const GlobalSystemsGrid = styled.div`
  display: flex;
  overflow-x: auto;
  /* overflow-x: auto makes this a scroll container that clips on all sides, which
     cut off the 2px-offset keyboard focus ring around each tile (so tabbing looked
     like it skipped them). Pad by the ring's reach (2px offset + 2px width) and
     cancel it with a negative margin so the layout doesn't move. */
  padding: 4px;
  margin: -4px;

  & > * {
    flex: 1;
    min-width: 230px;

    &:not(:last-child) {
      margin-right: 1em;
    }
  }

  @media (max-width: 800px) {
    flex-direction: column;

    & > *:not(:last-child) {
      margin-right: 0;
      margin-bottom: 1em;
    }
  }
`

const NaturalResourceLink = ({ name, tag }) => (
  <Link name={name} tag={tag} labelComponent={NaturalResourceLabel} />
)

const GlobalSystemLink = ({ name, tag }) => (
  <Link name={name} tag={tag} labelComponent={GlobalSystemLabel} />
)


// The href comes from the fixed category name rather than the async-loaded tag:
// an <a> without href isn't focusable, so while tags load (or if one is missing)
// the tile would drop out of the tab order.
const Link = ({ name, tag, labelComponent: Label }) => (
  <LinkContainer href={`/catalog/search?tags[]=${name}`}>
    <img alt="" src={require(`images/category-${name}.jpg`)} />
    <Label>{tag?.displayName}</Label>
  </LinkContainer>
)

const LinkContainer = styled.a`
  display: block;
  border-radius: 4pt;
  position: relative;

  img {
    width: 100%;
    height: auto;
  }
`

const NaturalResourceLabel = styled.span`
  bottom: 20%;
  color: #ebeae4;
  font-family: ${p => p.theme.serifFont};
  font-style: italic;
  font-size: 24px;
  font-weight: 700;
  left: 50%;
  position: absolute;
  text-shadow: 0 0 6px rgba(0, 0, 0, 0.5);
  text-transform: capitalize;
  transform: translateX(-50%);

  @media (max-width: 800px) {
    top: 55px;
    transform: translate(-50%, -50%);
  }

  html[lang^='ja'] &,
  html[lang^='zh'] & {
    font-style: normal;
  }
`

const GlobalSystemLabel = styled.span`
  color: #ebeae4;
  font-size: 28px;
  font-weight: 700;
  left: 50%;
  letter-spacing: 1.15px;
  position: absolute;
  text-shadow: 0 0 6px rgba(0, 0, 0, 0.5);
  text-transform: uppercase;
  top: 50%;
  transform: translate(-50%, -50%);
`
