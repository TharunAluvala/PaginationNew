import React from 'react'

interface DocumentHeaderProps {
  title: string
  caseNumber: string
  pageNumber: number
}

export const DocumentHeader: React.FC<DocumentHeaderProps> = ({
  title,
  caseNumber,
  pageNumber
}) => {
  return (
    <div className="document-header">
      <div className="header-left">
        <div className="header-title">{title}</div>
        <div className="header-case">{caseNumber}</div>
      </div>
      <div className="header-right">
        <div className="header-date">{new Date().toLocaleDateString()}</div>
      </div>
    </div>
  )
}