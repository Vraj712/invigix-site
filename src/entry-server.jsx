import { StrictMode } from 'react'
import { renderToStaticMarkup, renderToString } from 'react-dom/server'
import App from './App.jsx'
import Legal from './Legal.jsx'

export const render = () => renderToString(<StrictMode><App /></StrictMode>)
export const renderLegal = (page) => renderToStaticMarkup(<Legal page={page} />)
