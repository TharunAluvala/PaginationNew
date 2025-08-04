import React, { useEffect, useState } from 'react'
import { Editor } from '@tiptap/react'
import { X, FileText, Hash } from 'lucide-react'

interface OutlineItem {
  id: string
  level: number
  text: string
  page: number
}

interface DocumentOutlineProps {
  editor: Editor
  onClose: () => void
  onNavigate: (page: number) => void
}

export const DocumentOutline: React.FC<DocumentOutlineProps> = ({
  editor,
  onClose,
  onNavigate
}) => {
  const [outline, setOutline] = useState<OutlineItem[]>([])

  useEffect(() => {
    if (!editor) return

    const generateOutline = () => {
      const items: OutlineItem[] = []
      const doc = editor.state.doc
      let currentPage = 1

      doc.descendants((node, pos) => {
        if (node.type.name === 'heading') {
          const level = node.attrs.level
          const text = node.textContent
          
          items.push({
            id: `heading-${pos}`,
            level,
            text,
            page: currentPage
          })
        }
        
        if (node.type.name === 'pageBreak') {
          currentPage++
        }
      })

      setOutline(items)
    }

    generateOutline()
    editor.on('update', generateOutline)

    return () => {
      editor.off('update', generateOutline)
    }
  }, [editor])

  const handleItemClick = (item: OutlineItem) => {
    onNavigate(item.page)
  }

  return (
    <div className="document-outline">
      <div className="outline-header">
        <div className="outline-title">
          <FileText size={16} />
          <span>Document Outline</span>
        </div>
        <button onClick={onClose} className="outline-close">
          <X size={16} />
        </button>
      </div>

      <div className="outline-content">
        {outline.length === 0 ? (
          <div className="outline-empty">
            <Hash size={24} />
            <p>No headings found</p>
            <p className="outline-empty-subtitle">
              Add headings to your document to see the outline
            </p>
          </div>
        ) : (
          <ul className="outline-list">
            {outline.map((item) => (
              <li
                key={item.id}
                className={`outline-item level-${item.level}`}
                onClick={() => handleItemClick(item)}
              >
                <div className="outline-item-content">
                  <span className="outline-text">{item.text}</span>
                  <span className="outline-page">Page {item.page}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}