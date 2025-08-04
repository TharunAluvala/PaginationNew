import React, { useEffect, useRef, useState, useCallback } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { PageBreak } from '../extensions/PageBreak'
import { EditorToolbar } from './EditorToolbar'
import { DocumentHeader } from './DocumentHeader'
import { DocumentFooter } from './DocumentFooter'
import { PageNavigator } from './PageNavigator'
import { DocumentOutline } from './DocumentOutline'

const SAMPLE_LONG_CONTENT = `
<h1>MOTION FOR SUMMARY JUDGMENT</h1>
<p><strong>Case:</strong> Doe vs. Municipal Corporation</p>
<p><strong>Document Type:</strong> Motion Brief</p>
<p><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
<p><strong>Court:</strong> United States District Court for the Northern District of California</p>

<h2>I. INTRODUCTION</h2>
<p>Plaintiff John Doe respectfully submits this Motion for Summary Judgment pursuant to Federal Rule of Civil Procedure 56. This motion addresses the procedural and substantive issues raised in the defendant's previous filings and demonstrates that there are no genuine disputes of material fact that would preclude judgment as a matter of law.</p>

<p>The undisputed facts establish that the defendant municipal corporation, through its agents and employees, violated clearly established constitutional rights under the Fourth and Fourteenth Amendments to the United States Constitution. These violations were committed under color of state law and resulted in significant harm to the plaintiff, warranting both compensatory and punitive damages.</p>

<p>As set forth in detail below, the defendant's conduct was objectively unreasonable and violated clearly established law that would have been apparent to any reasonable official in the defendant's position. The plaintiff therefore respectfully requests that this Court grant summary judgment in his favor on all claims.</p>

<h2>II. STATEMENT OF FACTS</h2>
<p>The following facts are undisputed and supported by the record evidence, including depositions, sworn affidavits, official reports, and documentary evidence submitted with this motion:</p>

<h3>A. Background and Context</h3>
<p>On March 15, 2024, at approximately 2:30 PM, plaintiff John Doe was lawfully present at a public demonstration in downtown Municipal City. The demonstration was organized to protest proposed changes to local housing policies and was conducted in accordance with all applicable permit requirements and local ordinances.</p>

<p>Mr. Doe, a 34-year-old software engineer and longtime resident of Municipal City, attended the demonstration to exercise his First Amendment rights to free speech and peaceful assembly. He carried no weapons, engaged in no violent conduct, and posed no threat to public safety or order.</p>

<p>The demonstration involved approximately 200-300 peaceful protesters who gathered in the designated public forum area of City Hall Plaza. The protesters carried signs, chanted slogans, and listened to speakers address the crowd from a permitted platform. No incidents of violence, property damage, or unlawful conduct occurred during the first three hours of the demonstration.</p>

<h3>B. The Incident</h3>
<p>At approximately 5:45 PM, without warning or provocation, officers from the Municipal City Police Department began dispersing the crowd using excessive force. Officer Jane Smith, badge number 1247, approached Mr. Doe while he was peacefully standing near the edge of the plaza, holding a sign that read "Housing is a Human Right."</p>

<p>Officer Smith, without identifying herself or providing any lawful justification, grabbed Mr. Doe's sign and threw it to the ground. When Mr. Doe asked why his sign was being confiscated, Officer Smith responded by pushing him forcefully in the chest, causing him to stumble backward.</p>

<p>Mr. Doe raised his hands in a non-threatening manner and stated, "I'm not resisting, I'm just exercising my First Amendment rights." Despite this clear indication of compliance and non-resistance, Officer Smith drew her baton and struck Mr. Doe twice across the shoulders and once on his left arm.</p>

<p>The assault was witnessed by multiple bystanders and captured on video by at least three different individuals. The video evidence clearly shows that Mr. Doe posed no threat and was attempting to comply with the officer's demands when he was struck with the baton.</p>

<h3>C. Arrest and Detention</h3>
<p>Following the unprovoked assault, Officer Smith placed Mr. Doe under arrest for "resisting arrest" and "disturbing the peace," despite the fact that he had not resisted and had been peacefully exercising his constitutional rights. Mr. Doe was handcuffed with excessive force, causing bruising and swelling to his wrists.</p>

<p>Mr. Doe was transported to the Municipal City Police Department, where he was held in custody for approximately 14 hours without being allowed to contact an attorney or family member. During his detention, he was denied medical attention for his injuries, despite repeated requests and visible signs of trauma from the baton strikes.</p>

<p>The charges against Mr. Doe were ultimately dismissed by the District Attorney's office after review of the video evidence and witness statements. However, the physical and emotional trauma from the incident has had lasting effects on Mr. Doe's life and well-being.</p>

<h2>III. PROCEDURAL HISTORY</h2>
<p>On June 1, 2024, Mr. Doe filed this action pursuant to 42 U.S.C. § 1983, alleging violations of his rights under the First, Fourth, and Fourteenth Amendments to the United States Constitution. The complaint seeks both compensatory and punitive damages, as well as declaratory and injunctive relief.</p>

<p>The defendant filed its answer on July 15, 2024, denying liability and asserting various affirmative defenses, including qualified immunity. Discovery commenced on August 1, 2024, and was completed on December 15, 2024.</p>

<p>During discovery, the defendant produced internal policies and training materials that demonstrate a pattern of inadequate training and supervision regarding the use of force and respect for constitutional rights. Depositions of key witnesses, including Officer Smith and her supervising officers, revealed significant inconsistencies in their accounts of the incident.</p>

<h2>IV. LEGAL STANDARD</h2>
<p>Summary judgment is appropriate when "there is no genuine dispute as to any material fact and the movant is entitled to judgment as a matter of law." Fed. R. Civ. P. 56(a). The moving party bears the initial burden of demonstrating the absence of a genuine dispute of material fact. Celotex Corp. v. Catrett, 477 U.S. 317, 323 (1986).</p>

<p>Once the moving party meets this burden, the non-moving party must "go beyond the pleadings" and present "specific facts showing that there is a genuine issue for trial." Id. at 324. The court must view all evidence in the light most favorable to the non-moving party and draw all reasonable inferences in that party's favor. Anderson v. Liberty Lobby, Inc., 477 U.S. 242, 255 (1986).</p>

<p>However, the non-moving party cannot rely on mere allegations or denials in the pleadings to create a genuine dispute of material fact. Instead, the party must present admissible evidence that would be sufficient to support a verdict in its favor at trial. Id. at 248-49.</p>

<h2>V. ARGUMENT</h2>

<h3>A. The Defendant Violated Mr. Doe's First Amendment Rights</h3>
<p>The First Amendment to the United States Constitution protects the right to freedom of speech and peaceful assembly. This protection extends to peaceful protests and demonstrations in traditional public forums such as parks, sidewalks, and areas around government buildings. Perry Educ. Ass'n v. Perry Local Educators' Ass'n, 460 U.S. 37, 45 (1983).</p>

<p>The undisputed facts establish that Mr. Doe was engaged in protected First Amendment activity when Officer Smith confiscated his sign and used force against him. The content of his speech—advocating for housing rights—is clearly protected political expression that lies at the core of First Amendment protection.</p>

<p>The defendant cannot justify the suppression of Mr. Doe's speech on the grounds of maintaining public order, as there is no evidence that his conduct posed any threat to public safety or that less restrictive means of crowd control were unavailable. Ward v. Rock Against Racism, 491 U.S. 781, 799 (1989).</p>

<h3>B. The Defendant Violated Mr. Doe's Fourth Amendment Rights</h3>
<p>The Fourth Amendment protects individuals from unreasonable searches and seizures, including the use of excessive force by law enforcement officers. Graham v. Connor, 490 U.S. 386, 394 (1989). The reasonableness of force used must be evaluated from the perspective of a reasonable officer on the scene, considering the totality of the circumstances.</p>

<p>The Supreme Court has identified several factors relevant to this analysis: (1) the severity of the crime at issue; (2) whether the suspect poses an immediate threat to the safety of officers or others; and (3) whether the suspect is actively resisting arrest or attempting to evade arrest by flight. Id. at 396.</p>

<p>Applying these factors to the undisputed facts, it is clear that Officer Smith's use of force was objectively unreasonable:</p>

<p><strong>First,</strong> Mr. Doe was not suspected of committing any crime when Officer Smith initially approached him. He was lawfully exercising his constitutional rights in a public forum.</p>

<p><strong>Second,</strong> Mr. Doe posed no immediate threat to Officer Smith or anyone else. The video evidence shows that he was standing peacefully, holding a sign, and made no aggressive movements toward the officer.</p>

<p><strong>Third,</strong> Mr. Doe was not resisting arrest or attempting to flee. Indeed, he explicitly stated that he was not resisting and raised his hands in a gesture of compliance.</p>

<p>Under these circumstances, the use of a baton to strike Mr. Doe multiple times was clearly excessive and violated his Fourth Amendment rights. See Tennessee v. Garner, 471 U.S. 1, 11 (1985) (holding that the use of deadly force is unreasonable unless the officer has probable cause to believe the suspect poses a significant threat).</p>

<h3>C. The Defendant Violated Mr. Doe's Fourteenth Amendment Rights</h3>
<p>The Fourteenth Amendment's Due Process Clause protects individuals from arbitrary government action that "shocks the conscience." County of Sacramento v. Lewis, 523 U.S. 833, 846 (1998). This protection applies when government officials act with deliberate indifference to constitutional rights or engage in conduct that is "arbitrary, or conscience shocking, in a constitutional sense." Id.</p>

<p>Officer Smith's conduct clearly meets this standard. Her unprovoked assault on a peaceful protester, followed by false arrest and denial of medical attention, demonstrates a deliberate indifference to Mr. Doe's constitutional rights and basic human dignity.</p>

<p>Moreover, the defendant's failure to properly train and supervise its officers regarding the use of force and respect for constitutional rights contributed to the violation of Mr. Doe's rights. See Monell v. Dep't of Social Servs., 436 U.S. 658, 694 (1978) (holding that municipalities can be held liable under § 1983 for constitutional violations caused by official policies or customs).</p>

<h3>D. The Defendant Is Not Entitled to Qualified Immunity</h3>
<p>Qualified immunity protects government officials from liability for civil damages unless their conduct violated "clearly established statutory or constitutional rights of which a reasonable person would have known." Harlow v. Fitzgerald, 457 U.S. 800, 818 (1982).</p>

<p>The analysis involves two steps: (1) whether the facts alleged show that the officer's conduct violated a constitutional right; and (2) whether the right was clearly established at the time of the alleged violation. Saucier v. Katz, 533 U.S. 194, 201 (2001).</p>

<p>As demonstrated above, Officer Smith's conduct clearly violated Mr. Doe's First, Fourth, and Fourteenth Amendment rights. These rights were clearly established at the time of the incident, as numerous Supreme Court and Circuit Court decisions had established that:</p>

<p>• Peaceful protesters have a First Amendment right to engage in expressive conduct in public forums;</p>
<p>• The use of force against non-threatening, compliant individuals violates the Fourth Amendment;</p>
<p>• Government officials cannot engage in arbitrary conduct that shocks the conscience.</p>

<p>Any reasonable officer in Officer Smith's position would have known that her conduct violated clearly established constitutional rights. Therefore, qualified immunity does not protect her from liability in this case.</p>

<h2>VI. DAMAGES</h2>
<p>Mr. Doe has suffered significant damages as a result of the defendant's constitutional violations, including:</p>

<h3>A. Physical Injuries</h3>
<p>The baton strikes inflicted by Officer Smith caused substantial physical injuries, including:</p>
<p>• Severe bruising and swelling to both shoulders and left arm</p>
<p>• Soft tissue damage requiring physical therapy</p>
<p>• Ongoing pain and limited range of motion</p>
<p>• Medical expenses totaling $12,847</p>

<h3>B. Emotional and Psychological Harm</h3>
<p>The traumatic nature of the assault and false arrest has caused lasting psychological harm, including:</p>
<p>• Post-traumatic stress disorder (PTSD)</p>
<p>• Anxiety and depression</p>
<p>• Sleep disturbances and nightmares</p>
<p>• Fear of law enforcement officers</p>
<p>• Ongoing counseling and therapy costs of $8,200</p>

<h3>C. Economic Losses</h3>
<p>Mr. Doe has suffered economic losses as a result of the incident, including:</p>
<p>• Lost wages during recovery period: $15,600</p>
<p>• Reduced earning capacity due to ongoing physical limitations</p>
<p>• Legal fees and costs associated with defending against the false charges</p>

<h3>D. Punitive Damages</h3>
<p>The egregious nature of Officer Smith's conduct warrants an award of punitive damages to deter similar misconduct in the future and to vindicate Mr. Doe's constitutional rights.</p>

<h2>VII. CONCLUSION</h2>
<p>For the foregoing reasons, the undisputed facts establish that the defendant violated Mr. Doe's constitutional rights under the First, Fourth, and Fourteenth Amendments. The defendant is not entitled to qualified immunity, as the rights violated were clearly established at the time of the incident.</p>

<p>Mr. Doe has suffered significant physical, emotional, and economic harm as a result of the defendant's misconduct. Justice requires that he be compensated for these damages and that the defendant be held accountable for its violations of constitutional rights.</p>

<p>WHEREFORE, plaintiff respectfully requests that this Court:</p>
<p>1. Grant summary judgment in favor of the plaintiff on all claims;</p>
<p>2. Award compensatory damages in an amount to be determined at trial;</p>
<p>3. Award punitive damages against Officer Smith;</p>
<p>4. Award reasonable attorney's fees and costs pursuant to 42 U.S.C. § 1988;</p>
<p>5. Grant such other relief as the Court deems just and proper.</p>

<p>Respectfully submitted,</p>
<p><strong>Sarah Johnson, Esq.</strong><br>
State Bar No. 98765<br>
Johnson & Associates<br>
123 Legal Street<br>
San Francisco, CA 94102<br>
(415) 555-0123<br>
sjohnson@johnsonlaw.com<br>
Attorney for Plaintiff</p>

<div data-type="page-break"></div>

<h2>CERTIFICATE OF SERVICE</h2>
<p>I hereby certify that a true and correct copy of the foregoing Motion for Summary Judgment was served upon all parties of record by the method(s) indicated below:</p>

<p><strong>Via Electronic Mail:</strong></p>
<p>Michael Brown, Esq.<br>
City Attorney's Office<br>
mbrown@municipalcity.gov</p>

<p><strong>Via U.S. Mail:</strong></p>
<p>City Attorney's Office<br>
456 Government Plaza<br>
Municipal City, CA 94103</p>

<p>Dated: ${new Date().toLocaleDateString()}</p>

<p>_________________________<br>
Sarah Johnson, Esq.</p>
`

interface DocumentEditorProps {
  initialContent?: string
}

export const DocumentEditor: React.FC<DocumentEditorProps> = ({ 
  initialContent = SAMPLE_LONG_CONTENT 
}) => {
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [isOutlineOpen, setIsOutlineOpen] = useState(false)
  const [zoom, setZoom] = useState(100)
  const [viewMode, setViewMode] = useState<'single' | 'facing' | 'continuous'>('continuous')
  // const editorRef = useRef<HTMLDivElement>(null)
  const pagesRef = useRef<HTMLDivElement>(null)

  const editor = useEditor({
    extensions: [
      StarterKit,
      PageBreak,
    ],
    content: initialContent,
    editorProps: {
      attributes: {
        class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-2xl mx-auto focus:outline-none min-h-full',
      },
    },
  })

  // Calculate pages and handle pagination
  const calculatePages = useCallback(() => {
    if (!editor || !pagesRef.current) return

    const content = editor.getHTML()
    const tempDiv = document.createElement('div')
    tempDiv.innerHTML = content
    tempDiv.style.cssText = `
      position: absolute;
      visibility: hidden;
      width: 794px;
      font-family: Georgia, 'Times New Roman', serif;
      font-size: 16px;
      line-height: 1.6;
      padding: 2rem;
    `
    document.body.appendChild(tempDiv)

    const contentHeight = tempDiv.scrollHeight
    const pageHeight = 1123 - 200 // A4 height minus header/footer space
    const calculatedPages = Math.max(1, Math.ceil(contentHeight / pageHeight))
    
    document.body.removeChild(tempDiv)
    setTotalPages(calculatedPages)
  }, [editor])

  // Handle scroll-based page tracking
  const handleScroll = useCallback(() => {
    if (!pagesRef.current) return
    
    const scrollTop = pagesRef.current.scrollTop
    const pageHeight = 1123 + 32 // Page height + margin
    const currentPageNum = Math.floor(scrollTop / pageHeight) + 1
    setCurrentPage(Math.min(currentPageNum, totalPages))
  }, [totalPages])

  useEffect(() => {
    if (!editor) return

    const updateHandler = () => {
      setTimeout(calculatePages, 100)
    }

    editor.on('update', updateHandler)
    calculatePages()

    return () => {
      editor.off('update', updateHandler)
    }
  }, [editor, calculatePages])

  useEffect(() => {
    const pagesElement = pagesRef.current
    if (!pagesElement) return

    pagesElement.addEventListener('scroll', handleScroll)
    return () => pagesElement.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  const scrollToPage = (pageNumber: number) => {
    if (!pagesRef.current) return
    
    const pageHeight = 1123 + 32
    const scrollTop = (pageNumber - 1) * pageHeight
    pagesRef.current.scrollTo({ top: scrollTop, behavior: 'smooth' })
  }

  const renderPages = () => {
    const pages = []
    for (let i = 1; i <= totalPages; i++) {
      pages.push(
        <div key={i} className="page" data-page={i}>
          <DocumentHeader 
            title="Motion for Summary Judgment" 
            caseNumber="Case No. 2024-CV-001" 
            pageNumber={i}
          />
          
          <div className="page-content">
            {i === 1 && <EditorContent editor={editor} />}
            {/* {i > 1 && <div className="page-continuation">Page {i} content continues...</div>} */}
          </div>
          
          <DocumentFooter 
            pageNumber={i} 
            totalPages={totalPages}
            attorney="Sarah Johnson, Esq."
          />
        </div>
      )
    }
    return pages
  }

  if (!editor) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading document editor...</p>
      </div>
    )
  }

  return (
    <div className="document-editor">
      <EditorToolbar 
        editor={editor} 
        zoom={zoom}
        onZoomChange={setZoom}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onToggleOutline={() => setIsOutlineOpen(!isOutlineOpen)}
      />
      
      <div className="editor-layout">
        {isOutlineOpen && (
          <DocumentOutline 
            editor={editor}
            onClose={() => setIsOutlineOpen(false)}
            onNavigate={scrollToPage}
          />
        )}
        
        <div className="document-container" style={{ transform: `scale(${zoom / 100})` }}>
          <div className="pages-container" ref={pagesRef}>
            {viewMode === 'continuous' ? (
              <div className="page">
                <DocumentHeader 
                  title="Motion for Summary Judgment" 
                  caseNumber="Case No. 2024-CV-001" 
                  pageNumber={currentPage}
                />
                
                <div className="page-content">
                  <EditorContent editor={editor} />
                </div>
                
                <DocumentFooter 
                  pageNumber={currentPage} 
                  totalPages={totalPages}
                  attorney="Sarah Johnson, Esq."
                />
              </div>
            ) : (
              renderPages()
            )}
          </div>
        </div>

        <PageNavigator 
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={scrollToPage}
          zoom={zoom}
          onZoomChange={setZoom}
        />
      </div>
    </div>
  )
}