from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib import colors
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.fonts import addMapping
from reportlab.platypus import SimpleDocTemplate, Paragraph, Table, TableStyle, Spacer, HRFlowable
W='C:/Windows/Fonts/'
pdfmetrics.registerFont(TTFont('Cam',W+'cambria.ttc',subfontIndex=0))
pdfmetrics.registerFont(TTFont('Cam-B',W+'cambriab.ttf'))
pdfmetrics.registerFont(TTFont('Cam-I',W+'cambriai.ttf'))
pdfmetrics.registerFont(TTFont('Cam-BI',W+'cambriaz.ttf'))
pdfmetrics.registerFontFamily('Cam',normal='Cam',bold='Cam-B',italic='Cam-I',boldItalic='Cam-BI')
INK=colors.HexColor('#111111'); MUT=colors.HexColor('#333333')
base=ParagraphStyle('b',fontName='Cam',fontSize=8.6,leading=10.6,textColor=INK)
bul=ParagraphStyle('bul',parent=base,leftIndent=8,bulletIndent=0,spaceAfter=0.4)
sec=ParagraphStyle('sec',parent=base,fontName='Cam-B',fontSize=9.6,spaceBefore=4.5,spaceAfter=1)
name=ParagraphStyle('n',parent=base,fontName='Cam-B',fontSize=21,leading=24,alignment=1)
ctr=ParagraphStyle('c',parent=base,alignment=1,fontSize=8.3,leading=10)
right=ParagraphStyle('r',parent=base,alignment=2)
def L(url,text): return '<u><a href="%s" color="#111111">%s</a></u>'%(url,text)
def row(l,r):
    t=Table([[Paragraph(l,base),Paragraph(r,right)]],colWidths=[None,48*mm])
    t.setStyle(TableStyle([('LEFTPADDING',(0,0),(-1,-1),0),('RIGHTPADDING',(0,0),(-1,-1),0),('TOPPADDING',(0,0),(-1,-1),0),('BOTTOMPADDING',(0,0),(-1,-1),0.2),('VALIGN',(0,0),(-1,-1),'TOP')]));return t
def S(t):
    return [Paragraph('%s<font size="8.1">%s</font>'%(t[0],t[1:].upper()),sec),HRFlowable(width='100%',thickness=0.7,color=INK,spaceAfter=1.5)]
def B(t): return Paragraph(t,bul,bulletText='\u2022')
s=[]
s+=[Paragraph('Daksh Garg',name),
 Paragraph('New Delhi, India | +91 8076934841 | %s | %s'%(L('mailto:dgav3105@gmail.com','dgav3105@gmail.com'),L('https://thedgarg31.github.io','thedgarg31.github.io')),ctr),
 Paragraph('%s | %s | %s'%(L('https://www.linkedin.com/in/daksh-garg-a81a54287/','linkedin.com/in/daksh-garg-a81a54287'),L('https://github.com/thedgarg31','github.com/thedgarg31'),L('https://leetcode.com/u/thedgarg31/','leetcode.com/u/thedgarg31')),ctr)]
s+=S('Education')
s+=[row('<b>Amity University</b>','Noida, India'),row('<i>B.Tech in Computer Science and Engineering (Data Science); CGPA: 8.2/10</i>','<i>2023 \u2013 2027</i>'),
    row('<b>Indian Institute of Technology Madras</b>','India'),row('<i>BS in Data Science and Applications; Diploma Level</i>','<i>2023 \u2013 Present</i>'),
    row('<b>Aadharshila Vidyapeeth</b>','Delhi, India'),row('<i>Senior Secondary (CBSE), Class XII; 90%</i>','<i>2023</i>')]
s+=S('Experience')
s+=[row('<b>Research Intern \u2013 Robotics and AI</b>','May \u2013 Jul 2026'),row('<i>Eastern International University (EIU)</i>','<i>Binh Duong, Vietnam</i>'),
 B('Built a <b>vision-guided grasping pipeline for a Kassow 7-DOF arm</b>: <b>YOLO11s</b> on Intel RealSense D435 frames, passing object positions to <b>ROS2 Humble</b> control nodes'),
 B('Converted 2D detections into <b>3D (X, Y, Z) coordinates</b> (5x5 depth ROI, deque smoothing) and used <b>Tsai hand\u2013eye calibration (30 checkerboard poses)</b> to express them in the robot base frame'),
 B('Trained a <b>Soft Actor-Critic</b> reaching policy in MuJoCo (simulation): <b>99/99 goals reached, 2.59 cm mean error</b>; co-writing a research manuscript (in preparation)'),
 row('<b>Software Engineering Intern</b>','May \u2013 Jul 2026'),row('<i>WINNIIO AB (LifeAtlas Platform)</i>','<i>Remote, Sweden</i>'),
 B('Built a <b>7-node LangGraph pipeline</b> (fetch, classify, reason, validate, enrich, fallback, finalise) behind a <b>FastAPI</b> endpoint that always returns 3 recommendation cards, even when the LLM or Supabase fails'),
 B('Grew the pytest suite <b>from 21 to 164 passing tests</b> with <b>63/63 integration tests</b>; fixed a wrong HTTP 422 constant (500 errors) and a rate-limit leak (429s mid-suite)'),
 B('Implemented an <b>HMAC-SHA256 verified webhook</b> with constant-time checks and DB-level deduplication (PRs %s, %s, %s); <b>rated 9.5/10, ranked 2nd of 32 interns</b>'%(L('https://github.com/LifeAtlas/lpi-platform/pull/33','#33'),L('https://github.com/LifeAtlas/lpi-platform/pull/42','#42'),L('https://github.com/LifeAtlas/lpi-platform/pull/53','#53'))),
 row('<b>Open Source Contributor</b>','2025 \u2013 2026'),row('<i>JGEC Winter of Code (JWOC), GirlScript Summer of Code (GSSoC)</i>','<i>Remote</i>'),
 B('namel3ss: deterministic empty states for lists and tables (%s, merged) and a badge UI component with parser, manifest and tests (%s, merged)'%(L('https://github.com/namel3ss-Ai/namel3ss/pull/24','PR #24'),L('https://github.com/namel3ss-Ai/namel3ss/pull/40','PR #40'))),
 B('CinderPeak (C++ graph library): GitHub Actions CI and pre-commit hooks (%s, merged)'%L('https://github.com/SharonIV0x86/CinderPeak/pull/35','PR #35'))]
s+=S('Projects')
s+=[row('<b>Low-Latency Order Book &amp; Matching Engine</b> | <i>C++20, CMake, GoogleTest, Google Benchmark</i> (solo)',L('https://github.com/thedgarg31/orderbook-engine','GitHub')),
 B('<b>What/why:</b> a limit order book built to learn low-latency design: <b>price-time priority</b>, partial fills, IOC/FOK, <b>O(1) cancel/modify</b>'),
 B('<b>How:</b> flat price-level arrays, intrusive FIFO lists, open-addressing id map and a preallocated pool (<b>zero heap allocations</b> on the hot path)'),
 B('<b>Result:</b> <b>16.4M mixed ops/s</b>, <b>111 ns p50 / 351 ns p99</b> per limit order on a shared CI runner; differential test (5 seeds x 20,000 ops) and ASan/UBSan in CI'),
 row('<b>EssayLens \u2013 Interpretable AI-Writing Detection</b> | <i>Python, scikit-learn, FastAPI, React</i> (solo)',L('https://github.com/thedgarg31/essaylens-ai-detector','GitHub')),
 B('<b>What/why:</b> detects AI-written admissions essays with a model a person can audit, not an opaque score; <b>9 measurable features</b> + logistic regression'),
 B('<b>Result:</b> <b>84.0% test accuracy</b> (N=300) and <b>86.2% \u00b1 3.5% leave-one-prompt-out</b> accuracy (leakage-free splits); <b>357 tests</b>; limitations documented'),
 row('<b>ONE FOR ALL \u2013 Voice Agent (OFA Labs)</b> | <i>Next.js, LangGraph, Pipecat, Gradium, Deepgram</i> (team)',L('https://github.com/thedgarg31/one-for-all-web','GitHub')),
 B('<b>What/why:</b> voice assistant (Gradium x TensorTonic Voice Challenge) that plans and runs spoken tasks in the user\u2019s own Chrome, <b>pausing for approval before any consequential action</b>'),
 B('<b>My part:</b> voice pipeline (Pipecat, Gradium, Deepgram Nova-3 for Hindi-English) with LangGraph as orchestrator; <b>17 routes, 29 API contracts, 94-test Playwright suite</b>; Caps Lock extension (%s)'%L('https://github.com/OFA-Labs/one-for-all-web/pull/9','PR #9')),
 row('<b>PaperDoc \u2013 Explainable Maternal-Health AI</b> | <i>NumPy, NSGA-II, React, Express, MongoDB</i> (team of three)',L('https://github.com/thedgarg31/paperdoc','GitHub')),
 B('<b>What/why:</b> distils a neural network (NumPy, from scratch) into a fuzzy rulebook small enough to print on one A4 card for health workers without phone signal'),
 B('<b>My part:</b> Mamdani fuzzy engine, React frontend, Express API, MongoDB and PDF cards; NSGA-II trade-off between rule count and teacher agreement. Educational prototype, not clinically validated')]
s+=S('Technical Skills')
for k,v in [('Languages','Python, C++, Java, JavaScript/TypeScript, SQL | <b>Databases</b>: PostgreSQL, Supabase, MongoDB'),
 ('AI/ML','Machine Learning, LLM Agents, LangGraph, NLP, PyTorch, scikit-learn, Reinforcement Learning (SAC)'),
 ('Backend','FastAPI, Node.js, Express.js, REST APIs, Webhooks (HMAC) | <b>Frontend</b>: React, Next.js'),
 ('Robotics','ROS2 Humble, MuJoCo, Intel RealSense D435, OpenCV, YOLO, Hand–eye calibration'),
 ('Cloud and Tools','Docker, Linux, Git, GitHub Actions (CI/CD), pytest, Playwright, CMake, GoogleTest')]:
    s.append(Paragraph('<b>%s</b>: %s'%(k,v),base))
s+=S('Achievements and Certifications')
s+=[Paragraph('<b>Amazon ML Summer School 2025</b>: Selected participant | <b>KOSME Korea Business Culture Programme</b>: selected among the top 51 of 200 participants for certification',base),
 Paragraph('<b>Hackathons</b>: PSB Hackathon Series 2026 (participant); Samsung EnnovateX; Gradium x TensorTonic Voice Challenge; CyberCup',base),
 Paragraph('<b>Certifications</b>: Hands-on AI for Real-World Applications (IIT Kharagpur); Python for Data Science (NPTEL, IIT Madras); Generative AI Agents Workshop (IIT Bombay); DSA in C++ (Coding Ninjas)',base),
 Paragraph('<b>Spoken languages</b>: English and Hindi (fluent); French, Sanskrit and Korean (elementary)',base)]
d=SimpleDocTemplate('Daksh_Garg_Resume.pdf',pagesize=A4,leftMargin=13*mm,rightMargin=13*mm,topMargin=9*mm,bottomMargin=8*mm,title='Daksh Garg - Resume',author='Daksh Garg')
d.build(s)
