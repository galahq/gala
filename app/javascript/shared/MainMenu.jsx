/**
 * @providesModule MainMenu
 * 
 */

import * as React from 'react'
import styled from 'styled-components'
import { injectIntl } from 'react-intl'

import {
  AnchorButton,
  Popover,
  Position,
  Menu,
  MenuItem,
} from '@blueprintjs/core'

import Identicon from 'shared/Identicon'
import { Orchard, ignoreClientError } from 'shared/orchard'


class MainMenu extends React.Component {
  // The entire signed-in/signed-out state is a one-shot read of the
  // server-rendered window.reader global; nothing updates it client-side.
  // Auth state changes only take effect through a full page navigation, so
  // signed-in documents must never be HTTP-cached (see CatalogController).
  state = window.reader

  render () {
    const { formatMessage } = this.props.intl
    const reader = this.state
    return reader ? (
      <Row>
        <HelpButton />
        <Popover
          position={Position.BOTTOM_RIGHT}
          content={
            <Menu>
              <MenuItem
                text={formatMessage({ id: 'readers.form.myAccount' })}
                icon="user"
                href="/profile/edit"
              />
              <MenuItem
                text={formatMessage({ id: 'devise.sessions.destroy.signOut' })}
                icon="log-out"
                href="#"
                onClick={_ =>
                  Orchard.prune('readers/sign_out')
                    .catch(ignoreClientError)
                    .then(() => window.location.assign('/'))
                }
              />
            </Menu>
          }
        >
          <ButtonRow
            aria-label={formatMessage({ id: 'readers.form.accountOptions' })}
          >
            <Identicon reader={reader} />
            <CaretDown />
          </ButtonRow>
        </Popover>
      </Row>
    ) : (
      <AnchorButton
        className="bp6-minimal"
        icon="log-in"
        text={formatMessage({ id: 'devise.sessions.new.signIn' })}
        href="/readers/sign_in"
      />
    )
  }
}

export default injectIntl(MainMenu)

const HelpButton = injectIntl(styled.a.attrs({
  className: 'bp6-button bp6-minimal bp6-icon-help',
  href: 'https://docs.learngala.com',
  target: '_blank',
  rel: 'noopener noreferrer',
  'aria-label': p => p.intl.formatMessage({ id: 'helpers.help' }),
})`
  margin-right: 1.5em;
  /* opacity dims the focus ring too (it's painted by this element). At 0.5 the
     ring was ~3.1:1 on the navbar and the icon ~4.1:1; 0.7 gives the icon 6.7:1 at
     rest, and focus goes to full opacity so the ring gets its full 8:1. */
  opacity: 0.7;
  transition: opacity 0.1s ease-out;

  &:hover,
  &:focus-visible {
    opacity: 1;
  }
`)

const CaretDown = styled.span.attrs({
  className: 'bp6-icon bp6-icon-caret-down',
})`
  margin-left: 8px;
  color: rgba(255, 255, 255, 0.5);
`
const Row = styled.div`
  display: flex;
  align-items: center;
  cursor: pointer;
`
// A real <button>: natively focusable and Enter/Space-activatable. Blueprint's
// Popover adds aria-expanded/aria-haspopup to it and toggles on click/keydown.
const ButtonRow = styled.button.attrs({ type: 'button' })`
  display: flex;
  align-items: center;
  cursor: pointer;
  background: none;
  border: 0;
  border-radius: 3px;
  padding: 0;
  margin: 0;
  color: inherit;
  font: inherit;
`
