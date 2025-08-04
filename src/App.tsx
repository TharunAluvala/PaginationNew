import React from 'react'
import { DocumentEditor } from './components/DocumentEditor'
import './styles/editor.css'

function App() {
  return (
    <div className="app">
      <div className="app-header">
        <h1>Legal Document Editor</h1>
        <p>Professional document editing with pagination support</p>
      </div>
      
      <DocumentEditor />
    </div>
  )
}

export default App