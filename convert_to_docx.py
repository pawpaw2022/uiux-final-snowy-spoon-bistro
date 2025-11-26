#!/usr/bin/env python3
"""
Convert writeup.txt to formatted .docx file with proper headings and formatting
"""

from docx import Document
from docx.shared import Pt, RGBColor, Inches
from docx.enum.text import WD_ALIGN_PARAGRAPH
import re

def convert_txt_to_docx(input_file, output_file):
    doc = Document()
    
    # Set default font
    style = doc.styles['Normal']
    font = style.font
    font.name = 'Calibri'
    font.size = Pt(11)
    
    with open(input_file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    lines = content.split('\n')
    
    i = 0
    in_bullet_list = False
    in_numbered_list = False
    
    while i < len(lines):
        line = lines[i].strip()
        
        # Skip separator lines (====)
        if line.startswith('='):
            i += 1
            continue
        
        # Skip empty lines between sections
        if not line:
            if i < len(lines) - 1 and not lines[i+1].strip().startswith('='):
                doc.add_paragraph()
            i += 1
            continue
        
        # Main title (first substantial line)
        if i == 0 or (i < 3 and not any(c.isdigit() for c in line.split('.')[0] if '.' in line)):
            if not re.match(r'^\d+\.', line):
                title = doc.add_heading(line, level=0)
                title.alignment = WD_ALIGN_PARAGRAPH.CENTER
                i += 1
                continue
        
        # Major section headers (numbered sections like "1. PROJECT OVERVIEW")
        if re.match(r'^\d+\.\s+[A-Z][A-Z\s]+$', line):
            heading = doc.add_heading(line, level=1)
            in_bullet_list = False
            in_numbered_list = False
            i += 1
            continue
        
        # Subsection headers (like "Persona 1:", "SCREEN 1:", "AI FEATURE 1:")
        if re.match(r'^(Persona|SCREEN|AI FEATURE)\s+\d+:', line, re.IGNORECASE):
            heading = doc.add_heading(line, level=2)
            in_bullet_list = False
            in_numbered_list = False
            i += 1
            continue
        
        # Subsection labels (lines ending with colon, short, not starting with dash/number)
        if (line.endswith(':') and 
            not line.startswith('-') and 
            not re.match(r'^\d+\.', line) and
            len(line) < 60 and
            not line.startswith('SCREEN') and
            not line.startswith('Persona') and
            not line.startswith('AI FEATURE')):
            para = doc.add_paragraph()
            run = para.add_run(line)
            run.bold = True
            run.font.size = Pt(12)
            in_bullet_list = False
            in_numbered_list = False
            i += 1
            continue
        
        # Bullet points (lines starting with "-")
        if line.startswith('-'):
            bullet_text = re.sub(r'^-\s*', '', line)
            # Remove quotes if present
            bullet_text = bullet_text.strip('"').strip("'")
            para = doc.add_paragraph(bullet_text, style='List Bullet')
            in_bullet_list = True
            in_numbered_list = False
            i += 1
            continue
        
        # Numbered lists (lines starting with number and period, not section headers)
        if re.match(r'^\d+\.\s+', line) and len(line.split('.')[0]) < 3:
            numbered_text = re.sub(r'^\d+\.\s+', '', line)
            # Check if it's a continuation (indented)
            if line.startswith('   ') or line.startswith('\t'):
                # Continuation of previous item
                para = doc.add_paragraph(numbered_text)
                para.style = 'List Number'
            else:
                para = doc.add_paragraph(numbered_text, style='List Number')
            in_numbered_list = True
            in_bullet_list = False
            i += 1
            continue
        
        # Indented content (continuation of previous item, like sub-bullets)
        if (line.startswith('   ') or line.startswith('\t')) and (in_bullet_list or in_numbered_list):
            indent_text = line.lstrip()
            para = doc.add_paragraph(indent_text)
            para.paragraph_format.left_indent = Inches(0.25)
            i += 1
            continue
        
        # Regular paragraphs
        if line:
            para = doc.add_paragraph(line)
            in_bullet_list = False
            in_numbered_list = False
            i += 1
        else:
            i += 1
    
    # Save document
    doc.save(output_file)
    print(f"Successfully converted to {output_file}")
    print(f"File saved at: {output_file}")

if __name__ == "__main__":
    input_file = "submission/writeup.txt"
    output_file = "submission/writeup.docx"
    try:
        convert_txt_to_docx(input_file, output_file)
    except Exception as e:
        print(f"Error: {e}")
        import traceback
        traceback.print_exc()
