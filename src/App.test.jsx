import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import App from './App.jsx'

describe('App', () => {
  it('renders the starter content and initial counter value', () => {
    const markup = renderToStaticMarkup(<App />)

    expect(markup).toContain('Get started')
    expect(markup).toContain('Count is 0')
  })
})
