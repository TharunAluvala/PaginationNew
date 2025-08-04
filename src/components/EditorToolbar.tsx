import React from 'react'
import { Editor } from '@tiptap/react'
import { 
  Bold, 
  Italic, 
  Underline, 
  AlignLeft, 
  AlignCenter, 
  AlignRight,
  List,
  ListOrdered,
  Scissors,
  FileText,
  Menu,
  ZoomIn,
  ZoomOut,
  Eye,
  Columns,
  Layers
} from 'lucide-react'

interface EditorToolbarProps {
  editor: Editor
  zoom: number
  onZoomChange: (zoom: number) => void
  viewMode: 'single' | 'facing' | 'continuous'
  onViewModeChange: (mode: 'single' | 'facing' | 'continuous') => void
  onToggleOutline: () => void
}

export const EditorToolbar: React.FC<EditorToolbarProps> = ({ 
  editor, 
  zoom, 
  onZoomChange, 
  viewMode, 
  onViewModeChange,
  onToggleOutline 
}) => {
  if (!editor) {
    return null
  }

  return (
    <div className="toolbar">
      <div className="toolbar-group">
        <button
          onClick={onToggleOutline}
          className="toolbar-button"
          title="Toggle Document Outline"
        >
          <Menu size={16} />
          <span>Outline</span>
        </button>
      </div>

      <div className="toolbar-divider"></div>

      <div className="toolbar-group">
        <button
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`toolbar-button ${editor.isActive('bold') ? 'active' : ''}`}
          title="Bold (Ctrl+B)"
        >
          <Bold size={16} />
        </button>
        
        <button
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`toolbar-button ${editor.isActive('italic') ? 'active' : ''}`}
          title="Italic (Ctrl+I)"
        >
          <Italic size={16} />
        </button>

        <button
          onClick={() => editor.chain().focus().toggleUnderline?.().run()}
          className={`toolbar-button ${editor.isActive('underline') ? 'active' : ''}`}
          title="Underline (Ctrl+U)"
        >
          <Underline size={16} />
        </button>
      </div>

      <div className="toolbar-divider"></div>

      <div className="toolbar-group">
        <button
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`toolbar-button ${editor.isActive('bulletList') ? 'active' : ''}`}
          title="Bullet List"
        >
          <List size={16} />
        </button>
        
        <button
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`toolbar-button ${editor.isActive('orderedList') ? 'active' : ''}`}
          title="Numbered List"
        >
          <ListOrdered size={16} />
        </button>
      </div>

      <div className="toolbar-divider"></div>

      <div className="toolbar-group">
        <button
          onClick={() => onZoomChange(Math.max(50, zoom - 25))}
          disabled={zoom <= 50}
          className="toolbar-button"
          title="Zoom Out"
        >
          <ZoomOut size={16} />
        </button>
        
        <div className="zoom-display-toolbar">
          {zoom}%
        </div>
        
        <button
          onClick={() => onZoomChange(Math.min(200, zoom + 25))}
          disabled={zoom >= 200}
          className="toolbar-button"
          title="Zoom In"
        >
          <ZoomIn size={16} />
        </button>
      </div>

      <div className="toolbar-divider"></div>

      <div className="toolbar-group">
        <button
          onClick={() => onViewModeChange('continuous')}
          className={`toolbar-button ${viewMode === 'continuous' ? 'active' : ''}`}
          title="Continuous View"
        >
          <Eye size={16} />
        </button>
        
        <button
          onClick={() => onViewModeChange('single')}
          className={`toolbar-button ${viewMode === 'single' ? 'active' : ''}`}
          title="Single Page View"
        >
          <FileText size={16} />
        </button>
        
        <button
          onClick={() => onViewModeChange('facing')}
          className={`toolbar-button ${viewMode === 'facing' ? 'active' : ''}`}
          title="Facing Pages View"
        >
          <Columns size={16} />
        </button>
      </div>

      <div className="toolbar-divider"></div>

      <div className="toolbar-group">
        <button
          onClick={() => editor.chain().focus().setPageBreak().run()}
          className="toolbar-button"
          title="Insert Page Break (Ctrl+Enter)"
        >
          <Scissors size={16} />
          <span>Page Break</span>
        </button>
      </div>

      <div className="toolbar-group ml-auto">
        <button
          onClick={() => window.print()}
          className="toolbar-button primary"
          title="Print Document"
        >
          <FileText size={16} />
          <span>Print</span>
        </button>
      </div>
    </div>
  )
}