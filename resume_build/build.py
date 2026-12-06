from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Table, TableStyle, Spacer, HRFlowable
F,FB,FI='Helvetica','Helvetica-Bold','Helvetica-Oblique'
INK=colors.HexColor('#111111'); MUT=colors.HexColor('#444444')
base=ParagraphStyle('b',fontName=F,fontSize=8.7,leading=10.9,textColor=INK)
bul=ParagraphStyle('bul',parent=base,leftIndent=9,bulletIndent=0,spaceAfter=0.6)
sec=ParagraphStyle('sec',parent=base,fontName=FB,fontSize=9.6,spaceBefore=5.5,spaceAfter=1.5)
name=ParagraphStyle('n',parent=base,fontName=FB,fontSize=19,leading=22,alignment=1)
ctr=ParagraphStyle('c',parent=base,alignment=1,textColor=MUT,fontSize=8.4)
def row(l,r,bold=True,it=False):
    t=Table([[Paragraph(('<b>%s</b>'%l) if bold else l,base),Paragraph(r,ParagraphStyle('r',parent=base,alignment=2,textColor=MUT))]],colWidths=[None,52*mm])
    t.setStyle(TableStyle([('LEFTPADDING',(0,0),(-1,-1),0),('RIGHTPADDING',(0,0),(-1,-1),0),('TOPPADDING',(0,0),(-1,-1),0),('BOTTOMPADDING',(0,0),(-1,-1),0.3)]));return t
def S(t): return [Paragraph(t.upper(),sec),HRFlowable(width='100%',thickness=0.6,color=INK,spaceAfter=2)]
def B(t): return Paragraph(t,bul,bulletText='\u2022')
s=[]
s+=[Paragraph('Daksh Garg',name),
 Paragraph('New Delhi, India | +91 8076934841 | dgav3105@gmail.com | thedgarg31.github.io',ctr),
 Paragraph('linkedin.com/in/daksh-garg-a81a54287 | github.com/thedgarg31 | leetcode.com/u/thedgarg31',ctr)]
s+=S('Education')
s+=[row('Amity University, Noida','2023 \u2013 2027'),Paragraph('B.Tech in Computer Science and Engineering (Data Science); CGPA 8.2/10',base),
    row('Indian Institute of Technology Madras','2023 \u2013 Present'),Paragraph('BS in Data Science and Applications (Diploma level)',base),
    row('Aadharshila Vidyapeeth, Delhi','2023'),Paragraph('CBSE Class XII; 90%',base)]
s+=S('Experience')
s+=[row('Research Intern, Robotics and AI | Eastern International University, Binh Duong, Vietnam','May \u2013 Jul 2026'),
 B('Built a vision-guided grasping pipeline for a Kassow 7-DOF arm: YOLO11s on Intel RealSense D435 frames, 2D-to-3D localisation with a 5x5 depth ROI and deque smoothing, ROS2 Humble control nodes'),
 B('Ran Soft Actor-Critic experiments in MuJoCo (simulation); 2.59 cm mean reach error over 99 randomised goals. Co-writing a research report (in preparation)'),
 Spacer(1,2),
 row('Software Engineering Intern (Remote) | WINNIIO AB, LifeAtlas platform, Sweden','May \u2013 Jul 2026'),
 B('Built a 7-node LangGraph pipeline (fetch, classify, reason, validate, enrich, fallback, finalise) behind FastAPI that always returns 3 recommendation cards, even when the LLM or Supabase fails'),
 B('Grew the pytest suite from 21 to 164 tests (63/63 integration tests); fixed a wrong HTTP 422 constant and a rate-limit leak'),
 B('Implemented an HMAC-SHA256 verified webhook with constant-time checks and DB-level deduplication. Rated 9.5/10, ranked 2nd of 32 interns (PRs #33, #42, #53 in the team repository)'),
 Spacer(1,2),
 row('Open Source Contributor | JWOC, GSSoC and community projects','2025 \u2013 2026'),
 B('namel3ss: deterministic empty states for lists and tables (PR #24) and a badge UI component with parser, manifest and tests (PR #40), both merged'),
 B('CinderPeak (C++ graph library): GitHub Actions CI and pre-commit hooks (PR #35, merged)')]
s+=S('Projects')
s+=[row('Low-Latency Order Book and Matching Engine | C++20, CMake, GoogleTest, Google Benchmark','Solo'),
 B('Price-time priority, partial fills, IOC/FOK, O(1) cancel/modify; flat price ladders, intrusive FIFO lists, open-addressing id map, preallocated pool (no heap allocation on the hot path)'),
 B('16.4M mixed ops/s and 111 ns p50 / 351 ns p99 per limit order on a shared CI runner; differential test (5 seeds x 20,000 operations) and ASan/UBSan in CI'),
 Spacer(1,2),
 row('EssayLens: Interpretable AI-Writing Detection | Python, scikit-learn, FastAPI, React','Solo'),
 B('Logistic regression on 9 measurable features with leakage-free splits: 84.0% test accuracy and 86.2% \u00b1 3.5% leave-one-prompt-out; 357 tests; limitations documented'),
 Spacer(1,2),
 row('ONE FOR ALL: Voice Agent | Next.js, LangGraph, Pipecat, Playwright','Team'),
 B('Voice assistant that plans and runs tasks in the user\u2019s browser and pauses for approval before consequential actions. My part: voice pipeline and a Caps Lock extension (PR #9, merged)'),
 Spacer(1,2),
 row('PaperDoc: Explainable Maternal-Health AI | NumPy, NSGA-II, React, Express','Team of three'),
 B('Distils a neural network into a printable fuzzy rulebook (rules vs agreement trade-off via NSGA-II). My part: fuzzy engine, frontend, API and PDF cards')]
s+=S('Technical Skills')
sk=[('Languages','Python, C++, Java, JavaScript/TypeScript, SQL, Rust'),
 ('AI/ML','PyTorch, TensorFlow, scikit-learn, LangGraph, LangChain, NLP, reinforcement learning (SAC)'),
 ('Backend and data','FastAPI, Flask, Django, Node.js, REST APIs, PostgreSQL, Supabase, MongoDB'),
 ('Robotics and vision','ROS2 Humble, MuJoCo, Intel RealSense, OpenCV, YOLO'),
 ('Tools','Docker, Linux, Git, GitHub Actions, pytest, Playwright, CMake, AWS')]
for k,v in sk: s.append(Paragraph('<b>%s:</b> %s'%(k,v),base))
s+=S('Achievements, Certifications and Languages')
s+=[Paragraph('Amazon ML Summer School 2025 (selected). KOSME Korea Business Culture Programme: selected among the top 51 of 200 participants for certification.',base),
 Paragraph('Hackathons: PSB Hackathon Series 2026 (participant), Samsung EnnovateX, Gradium x TensorTonic Voice Challenge, CyberCup.',base),
 Paragraph('Hands-on AI for Real-World Applications (IIT Kharagpur); Python for Data Science (NPTEL, IIT Madras); Generative AI Agents (IIT Bombay); DSA in C++ (Coding Ninjas).',base),
 Paragraph('English and Hindi (fluent); French, Sanskrit and Korean (elementary).',base)]
d=SimpleDocTemplate('Daksh_Garg_Resume.pdf',pagesize=A4,leftMargin=14*mm,rightMargin=14*mm,topMargin=11*mm,bottomMargin=10*mm,title='Daksh Garg - Resume',author='Daksh Garg')
d.build(s)
