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
INK=colors.HexColor('#111111')
FS=10
base=ParagraphStyle('b',fontName='Cam',fontSize=FS,leading=FS*1.36,textColor=INK)
bul=ParagraphStyle('bul',parent=base,leftIndent=9,bulletIndent=0,spaceAfter=2)
sec=ParagraphStyle('sec',parent=base,fontName='Cam-B',fontSize=11.5,leading=14,spaceBefore=11,spaceAfter=1)
name=ParagraphStyle('n',parent=base,fontName='Cam-B',fontSize=22,leading=26,alignment=1)
ctr=ParagraphStyle('c',parent=base,alignment=1,fontSize=9.6,leading=12.5)
right=ParagraphStyle('r',parent=base,alignment=2)
def L(url,text): return '<u><a href="%s" color="#111111">%s</a></u>'%(url,text)
def row(l,r,gap=0):
    t=Table([[Paragraph(l,base),Paragraph(r,right)]],colWidths=[None,28*mm])
    t.setStyle(TableStyle([('LEFTPADDING',(0,0),(-1,-1),0),('RIGHTPADDING',(0,0),(-1,-1),0),('TOPPADDING',(0,0),(-1,-1),gap),('BOTTOMPADDING',(0,0),(-1,-1),0.5),('VALIGN',(0,0),(-1,-1),'TOP')]));return t
def S(t):
    return [Paragraph('%s<font size="9.2">%s</font>'%(t[0],t[1:].upper()),sec),HRFlowable(width='100%',thickness=0.7,color=INK,spaceAfter=4)]
def B(t): return Paragraph(t,bul,bulletText='\u2022')
s=[]
s+=[Paragraph('Daksh Garg',name),
 Paragraph('New Delhi, India | +91 8076934841 | %s | %s'%(L('mailto:dgav3105@gmail.com','dgav3105@gmail.com'),L('https://thedgarg31.github.io','thedgarg31.github.io')),ctr),
 Paragraph('%s | %s | %s'%(L('https://www.linkedin.com/in/daksh-garg-a81a54287/','linkedin.com/in/daksh-garg-a81a54287'),L('https://github.com/thedgarg31','github.com/thedgarg31'),L('https://leetcode.com/u/thedgarg31/','leetcode.com/u/thedgarg31')),ctr)]
s+=S('Education')
s+=[row('<b>Amity University</b>, Noida \u2013 <i>B.Tech, CSE (Data Science); CGPA 8.2/10</i>','2023 \u2013 2027'),
    row('<b>Indian Institute of Technology Madras</b> \u2013 <i>BS in Data Science and Applications (Diploma Level)</i>','2023 \u2013 Present'),
    row('<b>Aadharshila Vidyapeeth</b>, Delhi \u2013 <i>Senior Secondary (CBSE), Class XII; 90%</i>','2023')]
s+=S('Experience')
s+=[row('<b>Research Intern \u2013 Robotics and AI</b>, Eastern International University (EIU), Binh Duong, Vietnam','May \u2013 Jul 2026'),
 B('Built a <b>vision-guided grasping pipeline</b> for a Kassow 7-DOF arm: <b>YOLO11s</b> + RealSense D435 into <b>ROS2 Humble</b>'),
 B('Mapped 2D detections to <b>3D robot-frame coordinates</b> with depth and <b>Tsai hand\u2013eye calibration</b>'),
 B('Trained a <b>Soft Actor-Critic</b> reaching policy in MuJoCo: <b>99/99 goals, 2.59 cm mean error</b>; paper in preparation'),
 row('<b>Software Engineering Intern</b>, WINNIIO AB (LifeAtlas Platform), Remote, Sweden','May \u2013 Jul 2026',gap=6),
 B('Built a <b>7-node LangGraph pipeline</b> behind <b>FastAPI</b> that always returns 3 recommendations, even if the LLM fails'),
 B('Grew the pytest suite <b>from 21 to 164 passing tests</b> (63/63 integration); fixed HTTP 500 and rate-limit bugs'),
 B('Built an <b>HMAC-SHA256 verified webhook</b> (PRs %s, %s, %s); <b>rated 9.5/10, ranked 2nd of 32 interns</b>'%(L('https://github.com/LifeAtlas/lpi-platform/pull/33','#33'),L('https://github.com/LifeAtlas/lpi-platform/pull/42','#42'),L('https://github.com/LifeAtlas/lpi-platform/pull/53','#53'))),
 row('<b>Open Source</b> (JWOC, GSSoC): 3 merged PRs \u2013 namel3ss (%s, %s), CinderPeak C++ CI (%s)'%(L('https://github.com/namel3ss-Ai/namel3ss/pull/24','#24'),L('https://github.com/namel3ss-Ai/namel3ss/pull/40','#40'),L('https://github.com/SharonIV0x86/CinderPeak/pull/35','#35')),'2025 \u2013 2026',gap=6)]
s+=S('Projects')
s+=[row('<b>Low-Latency Order Book &amp; Matching Engine</b> | <i>C++20, CMake, GoogleTest, Google Benchmark</i>',L('https://github.com/thedgarg31/orderbook-engine','GitHub')),
 B('Limit order book with <b>price-time priority</b>, <b>O(1) cancel</b>, zero hot-path allocations: <b>16.4M ops/s, 111 ns p50</b>'),
 B('Lock-free <b>SPSC queue</b> (ThreadSanitizer in CI); measured <b>11.4x</b> false-sharing and <b>7.9x</b> branch-misprediction costs'),
 row('<b>RL Market Maker on a C++ Order Book</b> | <i>C++20, pybind11, PyTorch, Stable-Baselines3</i>',L('https://github.com/thedgarg31/lob-rl-market-maker','GitHub'),gap=5),
 B('Trained a <b>Soft Actor-Critic</b> market maker against my own matching engine, in a market with informed traders'),
 B('On 50 held-out sessions: higher mean PnL than <b>Avellaneda\u2013Stoikov</b> (<b>617 vs 520 ticks</b>); A\u2013S kept a better Sharpe'),
 row('<b>EssayLens \u2013 Interpretable AI-Writing Detection</b> | <i>Python, scikit-learn, FastAPI, React</i>',L('https://github.com/thedgarg31/essaylens-ai-detector','GitHub'),gap=5),
 B('Detects AI-written essays with <b>9 auditable features</b>: <b>84.0%</b> test and <b>86.2%</b> leave-one-prompt-out accuracy'),
 B('Leakage-free splits by prompt, a FastAPI service with a React UI, and a <b>357-test</b> suite; limitations documented'),
 row('<b>ONE FOR ALL \u2013 Voice Agent + E-BRAIN Memory</b> | <i>LangGraph, Pipecat, FastAPI, MCP</i> (team)',L('https://github.com/thedgarg31/one-for-all-web','GitHub'),gap=5),
 B('Co-built a voice assistant that runs spoken tasks in the browser and <b>asks approval before risky actions</b>'),
 B('Co-built <b>E-BRAIN</b> memory: rule engine, Supabase <b>row-level security</b>, MCP tools; <b>84/84 acceptance checks</b>')]
s+=S('Technical Skills')
for k,v in [('Languages','C++, Python, Java, JavaScript/TypeScript, SQL, R'),
 ('Core CS','Data Structures and Algorithms, OOP, Operating Systems, DBMS, Computer Networks, Multithreading'),
 ('AI/ML and Robotics','PyTorch, scikit-learn, Reinforcement Learning, LLM Agents, LangGraph, ROS2, MuJoCo, OpenCV'),
 ('Backend and Tools','FastAPI, Node.js, React, Next.js, PostgreSQL, MongoDB, Docker, Linux, Git, GitHub Actions, CMake')]:
    s.append(Paragraph('<b>%s</b>: %s'%(k,v),base))
s+=S('Achievements and Certifications')
s+=[B('<b>Amazon ML Summer School 2025</b> (selected); <b>KOSME Korea Business Culture Programme</b> (top 51 of 200)'),
 B('<b>Hackathons</b>: Samsung EnnovateX 2025, Gradium x TensorTonic Voice Challenge, PSB Hackathons 2026, CyberCup'),
 B('<b>Certifications</b>: Hands-on AI (IIT Kharagpur), GenAI Agents (IIT Bombay), DSA in C++ (Coding Ninjas)')]
d=SimpleDocTemplate('Daksh_Garg_Resume.pdf',pagesize=A4,leftMargin=14*mm,rightMargin=14*mm,topMargin=15*mm,bottomMargin=10*mm,title='Daksh Garg - Resume',author='Daksh Garg')
d.build(s)
