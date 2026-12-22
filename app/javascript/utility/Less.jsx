/**
 * @providesModule Less
 * 
 */

import * as React from 'react'
import styled from 'styled-components'
import { FormattedMessage } from 'react-intl'

import { acceptKeyboardClick } from 'shared/keyboard'

// Less is a collapse component that shows a certain amount of its children
// before fading out and offering a “read more” link. The name is inspired by
// the unix tool.
class Less extends React.Component {
  static defaultProps = {
    height: '10em',
    prompt: { id: 'helpers.less.readMore' },
    startOpen: false,
    disabled: false,
  }
  state = { open: this.props.startOpen }

  _innerContainer
  _getHeight = () => {
    const node = this._innerContainer?.children[0]
    return this.state.open
      ? node
        ? `${node.offsetHeight}px`
        : 'auto'
      : this.props.height
  }

  handleOpen = () => {
    this.setState({ open: true })
  }

  render () {
    const { prompt, children, disabled } = this.props
    const { open } = this.state
    return (
      <OuterContainer>
        {disabled ? (
          children
        ) : (
          <div>
            <InnerContainer
              open={open}
              height={this._getHeight()}
              ref={(ref) => (this._innerContainer = ref)}
              onClick={this.handleOpen}
            >
              {children}
            </InnerContainer>
            {open || (
              <ReadMoreLink
                role="button"
                tabIndex="0"
                onClick={this.handleOpen}
                onKeyPress={acceptKeyboardClick}
              >
                <FormattedMessage {...prompt} />
              </ReadMoreLink>
            )}
          </div>
        )}
      </OuterContainer>
    )
  }
}

export default Less

const OuterContainer = styled.div`
  position: relative;
  margin-bottom: 1em;
`

const InnerContainer = styled.div`
  overflow: hidden;
  height: ${({ height }) => height};
  transition: height 0.2s ease-out;

  mix-blend-mode: ${({ open }) =>
    open ? 'normal' : 'hard-light'};

  &:after {
    position: absolute;
    content: '';
    left: 0px;
    bottom: 0px;
    height: ${({ open }) => (open ? '0' : '30%')};
    width: 100%;
    background: linear-gradient(rgba(140, 140, 140, 0), rgba(140, 140, 140, 1));
    transition: background 0.2s ease-out;
  }
`

const ReadMoreLink = styled.a`
  font: 12pt ${p => p.theme.sansFont};
  /* Minimum WCAG 4.5:1 on the cream card (#EBEAE4): 4.51:1 (5.4:1 on white,
     the lightest the faded edge gets). Was #277a2e → 4.46:1. */
  color: #27792e;
  position: absolute;
  bottom: -0.75em;
  left: 50%;
  transform: translateX(-50%);

  /* :focus listed so blueprint-theme.scss's global purple a:focus can't recolor it */
  &:hover,
  &:focus {
    color: #27792e;
    text-decoration: underline;
  }
`
