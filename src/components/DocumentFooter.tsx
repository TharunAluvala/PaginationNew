import React from 'react'

interface DocumentFooterProps {
  pageNumber: number
  totalPages: number
  attorney: string
}

export const DocumentFooter: React.FC<DocumentFooterProps> = ({
  pageNumber,
  totalPages,
  attorney
}) => {
  return (
    <div className="document-footer">
      <div className="footer-left">
        <div className="footer-attorney">{attorney}</div>
      </div>
      <div className="footer-center">
        <div className="footer-page">Page {pageNumber} of {totalPages}</div>
      </div>
      <div className="footer-right">
        <div className="footer-confidential">CONFIDENTIAL</div>
      </div>
    </div>
  )
}