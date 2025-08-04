import React from 'react'
import { 
  ChevronLeft, 
  ChevronRight, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw,
  FileText,
  Download
} from 'lucide-react'

interface PageNavigatorProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
  zoom: number
  onZoomChange: (zoom: number) => void
}

export const PageNavigator: React.FC<PageNavigatorProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  zoom,
  onZoomChange
}) => {
  const handlePrevPage = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1)
    }
  }

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1)
    }
  }

  const handleZoomIn = () => {
    if (zoom < 200) {
      onZoomChange(Math.min(200, zoom + 25))
    }
  }

  const handleZoomOut = () => {
    if (zoom > 50) {
      onZoomChange(Math.max(50, zoom - 25))
    }
  }

  const handleResetZoom = () => {
    onZoomChange(100)
  }

  return (
    <div className="page-navigator">
      <div className="navigator-section">
        <h3>Navigation</h3>
        <div className="page-controls">
          <button
            onClick={handlePrevPage}
            disabled={currentPage <= 1}
            className="nav-button"
            title="Previous Page"
          >
            <ChevronLeft size={16} />
          </button>
          
          <div className="page-input-group">
            <input
              type="number"
              value={currentPage}
              onChange={(e) => {
                const page = parseInt(e.target.value)
                if (page >= 1 && page <= totalPages) {
                  onPageChange(page)
                }
              }}
              min={1}
              max={totalPages}
              className="page-input"
            />
            <span className="page-total">of {totalPages}</span>
          </div>
          
          <button
            onClick={handleNextPage}
            disabled={currentPage >= totalPages}
            className="nav-button"
            title="Next Page"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      <div className="navigator-section">
        <h3>Zoom</h3>
        <div className="zoom-controls">
          <button
            onClick={handleZoomOut}
            disabled={zoom <= 50}
            className="nav-button"
            title="Zoom Out"
          >
            <ZoomOut size={16} />
          </button>
          
          <div className="zoom-display">
            {zoom}%
          </div>
          
          <button
            onClick={handleZoomIn}
            disabled={zoom >= 200}
            className="nav-button"
            title="Zoom In"
          >
            <ZoomIn size={16} />
          </button>
          
          <button
            onClick={handleResetZoom}
            className="nav-button"
            title="Reset Zoom"
          >
            <RotateCcw size={16} />
          </button>
        </div>
      </div>

      <div className="navigator-section">
        <h3>Actions</h3>
        <div className="action-controls">
          <button
            onClick={() => window.print()}
            className="nav-button primary"
            title="Print Document"
          >
            <FileText size={16} />
            <span>Print</span>
          </button>
          
          <button
            onClick={() => {
              // Export functionality would go here
              console.log('Export PDF')
            }}
            className="nav-button secondary"
            title="Export PDF"
          >
            <Download size={16} />
            <span>Export</span>
          </button>
        </div>
      </div>

      <div className="navigator-section">
        <h3>Document Info</h3>
        <div className="document-stats">
          <div className="stat-item">
            <span className="stat-label">Pages:</span>
            <span className="stat-value">{totalPages}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Current:</span>
            <span className="stat-value">{currentPage}</span>
          </div>
        </div>
      </div>
    </div>
  )
}