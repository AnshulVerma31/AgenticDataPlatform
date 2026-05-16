#!/usr/bin/env python3
"""Create editable PowerPoint files from the two input images."""

from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE
import os

# ============================================================
# SLIDE 1: Enterprise Tech Cost Grid (fully editable)
# ============================================================

prs = Presentation()
prs.slide_width = Inches(16)
prs.slide_height = Inches(9)

slide = prs.slides.add_slide(prs.slide_layouts[6])  # blank layout

# Helper functions
def add_box(slide, left, top, width, height, text, fill_color=None, font_size=9, bold=False, border_color=RGBColor(0, 0, 0)):
    shape = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left, top, width, height)
    shape.line.color.rgb = border_color
    shape.line.width = Pt(1)
    if fill_color:
        shape.fill.solid()
        shape.fill.fore_color.rgb = fill_color
    else:
        shape.fill.background()
    tf = shape.text_frame
    tf.word_wrap = True
    tf.margin_left = Pt(4)
    tf.margin_right = Pt(4)
    tf.margin_top = Pt(2)
    tf.margin_bottom = Pt(2)
    tf.vertical_anchor = MSO_ANCHOR.MIDDLE
    p = tf.paragraphs[0]
    p.alignment = PP_ALIGN.CENTER
    run = p.add_run()
    run.text = text
    run.font.size = Pt(font_size)
    run.font.bold = bold
    return shape

def add_text(slide, left, top, width, height, text, font_size=8, bold=False, align=PP_ALIGN.LEFT):
    txBox = slide.shapes.add_textbox(left, top, width, height)
    tf = txBox.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.alignment = align
    run = p.add_run()
    run.text = text
    run.font.size = Pt(font_size)
    run.font.bold = bold
    return txBox

TEAL = RGBColor(0, 128, 128)
LIGHT_TEAL = RGBColor(180, 220, 220)
LIGHT_BLUE = RGBColor(200, 225, 240)
ORANGE = RGBColor(255, 200, 150)
GREEN = RGBColor(200, 235, 200)

# --- BUDGET: Investment Waterfall (top center) ---
add_text(slide, Inches(4.5), Inches(0.1), Inches(3), Inches(0.3), "BUDGET: Investment Waterfall", font_size=11, bold=True, align=PP_ALIGN.CENTER)
add_box(slide, Inches(4.8), Inches(0.4), Inches(2.8), Inches(0.4), "Total IT Budget · $1,000 MM/yr · fixed", fill_color=LIGHT_TEAL, font_size=9, bold=True)
add_text(slide, Inches(5.5), Inches(0.8), Inches(1.5), Inches(0.25), "budget ceiling", font_size=7, align=PP_ALIGN.CENTER)
add_box(slide, Inches(4.8), Inches(1.05), Inches(2.8), Inches(0.4), "IT Run Cost · Y1: $838 MM", fill_color=LIGHT_TEAL, font_size=9, bold=True)
add_box(slide, Inches(4.5), Inches(1.6), Inches(3.4), Inches(0.45), "Mandatory Transformation Investment\nCompliance + Tech Upgrade · $80 MM/yr", fill_color=TEAL, font_size=8, bold=True)

# --- Business IT Investment (top right) ---
add_box(slide, Inches(9.5), Inches(0.8), Inches(2.2), Inches(0.45), "Business IT Investment\nY1: $102 MM", fill_color=LIGHT_TEAL, font_size=9, bold=True)

# --- EBITDA Lift (top right corner) ---
add_box(slide, Inches(12), Inches(0.1), Inches(3.5), Inches(0.5), "EBITDA Lift · $299 MM cumulative\nY1 $96 MM → Y5 $15 MM", fill_color=LIGHT_TEAL, font_size=9, bold=True)

# --- Friction-Adjusted Initial ROI ---
add_box(slide, Inches(12), Inches(1.2), Inches(1.8), Inches(0.4), "Friction-Adjusted Initial ROI\n1.7×", fill_color=LIGHT_TEAL, font_size=8)

# --- Investment Return Half-Life ---
add_box(slide, Inches(14.2), Inches(1.2), Inches(1.5), Inches(0.4), "Investment Return Half-Life\n$55 MM", fill_color=LIGHT_TEAL, font_size=8)

# --- ROI Quality Channel ---
add_text(slide, Inches(12.5), Inches(2.0), Inches(2), Inches(0.25), "ROI Quality Channel", font_size=9, bold=True)
add_box(slide, Inches(12.5), Inches(2.3), Inches(1.8), Inches(0.35), "Ideal Initial ROI · 6×", fill_color=GREEN, font_size=8)
add_box(slide, Inches(12.5), Inches(2.7), Inches(1.8), Inches(0.35), "Value Leakage · 30%", fill_color=ORANGE, font_size=8)
add_box(slide, Inches(12.5), Inches(3.1), Inches(2.2), Inches(0.35), "Engineering Deadweight Loss · 50%", fill_color=ORANGE, font_size=8)
add_box(slide, Inches(12.5), Inches(3.5), Inches(1.8), Inches(0.35), "Adoption Loss · 20%", fill_color=ORANGE, font_size=8)

# --- Application Portfolio (left) ---
add_text(slide, Inches(0.3), Inches(2.0), Inches(2.5), Inches(0.25), "Application Portfolio", font_size=10, bold=True)
add_box(slide, Inches(0.3), Inches(2.3), Inches(1.5), Inches(0.4), "Technical Debt Stock\n800K story points", font_size=8)
add_box(slide, Inches(2.0), Inches(2.3), Inches(1.5), Inches(0.4), "Clean Code Portfolio\n600K story points", font_size=8)
add_box(slide, Inches(0.8), Inches(2.9), Inches(1.5), Inches(0.4), "OS Image Count\n~47K images", font_size=8)

# --- Shared Labor Cost (center) ---
add_text(slide, Inches(4.0), Inches(3.8), Inches(3), Inches(0.25), "Shared Labor Cost", font_size=10, bold=True, align=PP_ALIGN.CENTER)
add_box(slide, Inches(4.0), Inches(4.1), Inches(3.2), Inches(0.45), "Fully-Loaded Labor Cost per FTE\n$100K/yr · inflates 3%/yr", fill_color=LIGHT_TEAL, font_size=9, bold=True)

# --- Run Cost Components Y1 (center-right) ---
add_text(slide, Inches(8.0), Inches(2.2), Inches(3), Inches(0.25), "Run Cost Components · Y1", font_size=10, bold=True)

run_costs = [
    ("App Maintenance Labor · $180 MM", 2.5),
    ("SaaS Application License · $35 MM", 2.9),
    ("Cloud & Hosting · $217 MM", 3.3),
    ("Network Carrier Fees · $60 MM", 3.7),
    ("Network Operations Labor & Port TCO · $105 MM", 4.1),
    ("End User Devices · $84 MM", 4.5),
    ("End User Helpdesk Labor · $29 MM", 4.9),
    ("Cybersecurity · $99 MM", 5.3),
    ("Management & Admin · $10 MM", 5.7),
]
for text, top in run_costs:
    add_box(slide, Inches(8.0), Inches(top), Inches(3.5), Inches(0.35), text, font_size=8)

# --- Mandatory Transformation Investment (bottom right) ---
add_box(slide, Inches(12.2), Inches(4.8), Inches(3.2), Inches(0.5), "Mandatory Transformation Investment\nCompliance + Tech Upgrade · $60 MM/yr", fill_color=LIGHT_TEAL, font_size=8, bold=True)

# --- T4T Drivers (bottom right) ---
add_text(slide, Inches(12.5), Inches(5.5), Inches(2.5), Inches(0.25), "T4T Drivers", font_size=9, bold=True)
add_box(slide, Inches(12.5), Inches(5.8), Inches(2.8), Inches(0.35), "Compliance Fraction of Debt\n5% of debt SPs per yr", font_size=8)
add_box(slide, Inches(12.5), Inches(6.2), Inches(2.8), Inches(0.35), "Technology Upgrade Fraction\n5% of debt SPs per yr", font_size=8)
add_box(slide, Inches(12.5), Inches(6.6), Inches(2.8), Inches(0.35), "Remediation Cost per SP\n$3,000 build cost × 50% effort", font_size=8)

# --- App Maintenance Gearing (bottom left) ---
add_text(slide, Inches(0.3), Inches(6.5), Inches(2.5), Inches(0.25), "App Maintenance Gearing", font_size=9, bold=True)
add_box(slide, Inches(0.3), Inches(6.8), Inches(2.5), Inches(0.35), "Debt Maintenance FTE Gearing", font_size=8)
add_text(slide, Inches(0.3), Inches(7.2), Inches(3), Inches(0.4), "556 SPs per FTE and Clean Maintenance FTE Gearing\n1,667 SPs per FTE", font_size=7)

# --- SaaS License Drivers (bottom center-left) ---
add_text(slide, Inches(3.5), Inches(6.5), Inches(2.5), Inches(0.25), "SaaS License Drivers", font_size=9, bold=True)
add_box(slide, Inches(3.5), Inches(6.8), Inches(2.2), Inches(0.35), "Total End User Seats\n70,000 · grows 2%/yr", font_size=8)
add_box(slide, Inches(3.5), Inches(7.2), Inches(2.2), Inches(0.35), "SaaS License Rate\n$5,000 per seat per yr", font_size=8)

# --- Cloud & Hosting Drivers (bottom center) ---
add_text(slide, Inches(6.5), Inches(6.5), Inches(3), Inches(0.25), "Cloud & Hosting Drivers", font_size=9, bold=True)
add_box(slide, Inches(6.5), Inches(6.8), Inches(1.8), Inches(0.45), "Application Density\n30 SPs per OS Image\n$2,500 per image per yr", font_size=7)
add_box(slide, Inches(8.5), Inches(6.8), Inches(2.0), Inches(0.45), "Cloud Compute Rate\nDBMS Image Share & Premium\ni images per FTE", font_size=7)
add_box(slide, Inches(6.5), Inches(7.4), Inches(1.8), Inches(0.45), "DBMS Image Share & Premium\n10% of images at $6K/image", font_size=7)
add_box(slide, Inches(8.5), Inches(7.4), Inches(1.8), Inches(0.45), "Cloud Ops Gear\n100 images per FTE", font_size=7)

# --- Annotations ---
add_text(slide, Inches(1.0), Inches(1.2), Inches(2.8), Inches(0.4), "new investment generates clean SPs\n→ raises future maintenance costs", font_size=7)
add_text(slide, Inches(3.5), Inches(3.2), Inches(3), Inches(0.3), "3%/yr inflation grows all labor-based\ncosts → squeezes future investment", font_size=7)
add_text(slide, Inches(8.5), Inches(0.5), Inches(2.5), Inches(0.3), "larger investment → more lift +", font_size=7)
add_text(slide, Inches(11.8), Inches(0.7), Inches(3.5), Inches(0.3), "higher return quality → more lift + slower return decay → more lift +", font_size=7)

output1 = os.path.join(os.path.dirname(os.path.abspath(__file__)), "output", "Enterprise_Tech_Cost_Grid.pptx")
os.makedirs(os.path.dirname(output1), exist_ok=True)
prs.save(output1)
print(f"Created: {output1}")

# ============================================================
# SLIDE 2: Gemini Generated Image (embedded as image)
# ============================================================

prs2 = Presentation()
prs2.slide_width = Inches(16)
prs2.slide_height = Inches(9)

slide2 = prs2.slides.add_slide(prs2.slide_layouts[6])  # blank

img_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), "input", "Gemini_Generated_Image_n8hkuqn8hkuqn8hk.png")
if os.path.exists(img_path):
    # Add the image centered on the slide
    pic = slide2.shapes.add_picture(img_path, Inches(0.5), Inches(0.5), width=Inches(15))
    print(f"Added image to slide: {img_path}")
else:
    add_text(slide2, Inches(2), Inches(4), Inches(12), Inches(1), "Image file not found: " + img_path, font_size=14)

output2 = os.path.join(os.path.dirname(os.path.abspath(__file__)), "output", "Gemini_Generated_Image.pptx")
prs2.save(output2)
print(f"Created: {output2}")

print("\nDone! Both PowerPoint files are in the output/ folder.")
