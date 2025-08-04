import React from 'react'
import { NodeViewWrapper } from '@tiptap/react'
import { Scissors } from 'lucide-react'

export const PageBreakComponent = () => {
  return (
    <NodeViewWrapper className="page-break-wrapper">
      <div className="page-break-indicator">
        <div className="page-break-line"></div>
        <div className="page-break-icon">
          <Scissors size={16} />
          <span>Page Break</span>
        </div>
        <div className="page-break-line"></div>
      </div>
    </NodeViewWrapper>
  )
}