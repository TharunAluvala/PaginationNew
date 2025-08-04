# Tiptap Document Editor with Pagination

A professional document editor built with React and Tiptap, featuring A4 pagination, page breaks, and dynamic headers/footers designed for legal document editing.

## Features

- **A4 Page Layout**: Visual page boundaries matching A4 paper dimensions (794x1123px at 96 DPI)
- **Page Breaks**: Manual page breaks via Ctrl+Enter or toolbar button
- **Dynamic Headers/Footers**: Professional headers with case information and footers with page numbers
- **Print Compatibility**: CSS optimized for printing with proper page breaks
- **Professional Design**: Clean interface suitable for legal document creation
- **Responsive**: Works on desktop and mobile devices

## Demo

The editor includes a sample legal document (motion brief) to demonstrate pagination features.

## Technical Implementation

### Core Technologies
- **React 18** with TypeScript
- **Tiptap 2** - Modern rich text editor
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Professional icons

### Key Components

1. **DocumentEditor**: Main editor container with pagination logic
2. **PageBreak Extension**: Custom Tiptap extension for manual page breaks
3. **DocumentHeader/Footer**: Dynamic header and footer components
4. **EditorToolbar**: Professional toolbar with formatting options

### Page Break Implementation

```typescript
// Manual page breaks via keyboard shortcut
addKeyboardShortcuts() {
  return {
    'Mod-Enter': () => this.editor.commands.setPageBreak(),
  }
}
```

### Print Optimization

The CSS includes comprehensive print styles:
- Hidden UI elements during print
- Proper page break handling
- Maintained header/footer positioning
- A4 page size enforcement

## Usage

### Basic Operations
- **Bold/Italic/Underline**: Standard formatting via toolbar or keyboard shortcuts
- **Lists**: Bullet and numbered lists
- **Page Breaks**: Ctrl+Enter or toolbar button
- **Print**: Print button maintains pagination

### Keyboard Shortcuts
- `Ctrl+B` - Bold
- `Ctrl+I` - Italic
- `Ctrl+U` - Underline
- `Ctrl+Enter` - Insert page break

## Constraints & Trade-offs

### Current Limitations

1. **Fixed Page Height**: Uses fixed A4 dimensions, doesn't dynamically calculate optimal page breaks based on content flow
2. **Single Page Template**: Currently renders content in one continuous page rather than multiple discrete pages
3. **Header/Footer Repetition**: Headers and footers are not automatically repeated on each page
4. **Content Overflow**: Long content may overflow page boundaries without automatic pagination

### Design Decisions

1. **CSS-based Pagination**: Chose CSS page-break properties over JavaScript-based solutions for better print compatibility
2. **Fixed Layout**: Used fixed A4 dimensions for consistent legal document formatting
3. **Professional Styling**: Emphasized clean, professional design suitable for legal documents
4. **Print-first Approach**: Prioritized print/export functionality over complex interactive features

### Performance Considerations

- Lightweight Tiptap extensions minimize bundle size
- CSS-based styling avoids heavy JavaScript calculations
- Responsive design maintains performance on mobile devices

## Productionization Roadmap

### High Priority
1. **True Multi-page Rendering**: Implement actual page separation with repeated headers/footers
2. **Automatic Page Breaks**: Smart content flow that breaks at appropriate points (not mid-paragraph)
3. **Page Templates**: Support for different document types (briefs, contracts, pleadings)
4. **Export Formats**: PDF generation with maintained pagination

### Medium Priority
1. **Advanced Formatting**: Tables, footnotes, citations, line numbering
2. **Collaboration**: Real-time editing, comments, track changes
3. **Document Management**: Save/load, version history, templates
4. **Accessibility**: WCAG compliance, screen reader support

### Technical Improvements
1. **Virtual Scrolling**: Handle very long documents efficiently
2. **Background Pagination**: Calculate page breaks in web workers
3. **Custom Print Dialog**: Advanced print options and preview
4. **Mobile Optimization**: Touch-friendly editing experience

### Legal-Specific Features
1. **Citation Management**: Legal citation formatting and validation
2. **Court Rules**: Template compliance with local court formatting rules
3. **Redaction Tools**: Content redaction for sensitive documents
4. **Digital Signatures**: Integration with e-signature providers

## Development Setup

```bash
npm install
npm run dev
```

## Architecture Notes

The editor uses a modular architecture:
- Extensions are isolated and reusable
- Components follow single responsibility principle
- Styles are organized by feature area
- Print styles are separated for maintainability

This approach enables easy testing, feature addition, and customization for specific legal practice needs.