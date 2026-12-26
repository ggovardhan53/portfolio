export const PORTFOLIO_DATA = {
  brand: {
    monogram: 'G.N.',
    name: 'Govardhan Naidu S R',
    studioName: 'AI/ML · IoT · DESIGN',
    role: 'B.E. Artificial Intelligence & Machine Learning | AI/ML, IoT & Graphic Design',
    location: 'Bengaluru, India',
    availability: 'Open to Internships & Roles',
    email: 'ggovardhan53@gmail.com',
    reelDuration: 'PATENT 202541122395 A',
    heroEyebrow: 'B.E. AI & ML (2027) · COMPUTER VISION · EMBEDDED IOT · DESIGN',
    heroTitleLine1: 'Govardhan',
    heroTitleLine2: 'Naidu S R',
    heroTitleLine3: 'AI, IoT & Design.',
    heroSubtitle:
      'AI & Machine Learning undergraduate at New Horizon College of Engineering, Bengaluru. Co-inventor on published Indian Patent No. 202541122395 A, building Multi-Agent RL simulations, OpenCV/OCR safety prototypes, and Adobe Photoshop brand visuals.',
  },

  stats: [
    { label: 'Published Patent & Filings', value: '02' },
    { label: 'RL Swarm Speedup', value: '+15%' },
    { label: 'Curated Portfolio Works', value: '14' },
    { label: 'B.E. AI & ML (NHCE)', value: '2027' },
  ],

  projects: [
    {
      id: 'ai-pro-helmet',
      index: '01',
      title: 'AI-PRO-HELMET // Smart Safety Helmet',
      category: 'Embedded IoT & Computer Vision',
      year: '2026',
      client: 'Indian Patent Pub. No. 202541122395 A',
      sculptureType: 'chronos',
      accentColor: '#e5be53',
      coverImage: '/assets/portfolio/helmet-proto-safe.jpg',
      summary:
        'Integrated Raspberry Pi 4 and Arduino Uno safety prototype combining MQ-3 alcohol and IR helmet-wear ignition interlock, camera-based drowsiness alerts, and OpenCV + Tesseract OCR speed-limit recognition.',
      challenge:
        'Unify real-time rider impairment sensing, optical drowsiness detection, and reliable speed-limit sign OCR on constrained embedded hardware during 50/70 km/h test scenarios.',
      execution:
        'Engineered Pi Camera Module 3 NoIR capture with Hough Circle Transform + pytesseract multi-frame sign-locking, paired with Arduino Uno MQ-3/IR sensor interlocks, RF wireless (RH_ASK/SPI), and bench PWM control.',
      tools: ['Raspberry Pi 4', 'OpenCV', 'Tesseract OCR', 'Arduino Uno'],
      specs: {
        patent: 'Pub. No. 202541122395 A',
        hardware: 'RPi 4 + Arduino Uno + MQ-3/IR',
        vision: 'Hough Circle + pytesseract OCR',
        testing: '50/70 km/h + Bench PWM',
      },
      gallery: [
        {
          src: '/assets/portfolio/helmet-proto-safe.jpg',
          title: 'Bench Prototype — Helmet: Yes / Alcohol: No',
          caption: 'Arduino Uno, 16x2 I2C LCD, RF link, and DC motor ignition interlock.',
        },
        {
          src: '/assets/portfolio/helmet-proto-alert.jpg',
          title: 'Impairment Interlock — Helmet: Yes / Alcohol: Yes',
          caption: 'MQ-3 alcohol threshold trigger locking motor ignition on the bench rig.',
        },
        {
          src: '/assets/portfolio/helmet-architecture.jpg',
          title: 'ECOASTER × AI-PRO-HELMET Architecture',
          caption: 'Alcohol, Fatigue/Sleep, and Crash detection flow into emergency alert & ignition.',
        },
      ],
    },
    {
      id: 'emotiswarm-ml',
      index: '02',
      title: 'EMOTISWARM-ML // Multi-Agent Swarm RL',
      category: 'Reinforcement Learning & 3D Sim',
      year: '2026',
      client: 'AI Research Simulation',
      sculptureType: 'aether',
      accentColor: '#f3d37a',
      summary:
        '3D Python/Plotly multi-agent Q-Learning simulation modeling internal emotional states (fear, excitement, trust, frustration) against rational-only baselines across resource and danger zones.',
      challenge:
        'Evaluate whether biologically inspired emotional state feedback accelerates collective exploration and hazard avoidance compared to purely rational Q-Learning policies.',
      execution:
        'Built an interactive 3D WebGL environment in Python, NumPy, and Plotly tracking multi-agent trajectories, reward convergence, and state transitions—achieving 10–15% faster learning and higher adaptability.',
      tools: ['Python', 'Q-Learning RL', 'NumPy', 'Plotly 3D WebGL'],
      specs: {
        algorithm: 'Multi-Agent Q-Learning',
        benchmark: '10–15% Faster Convergence',
        states: 'Fear · Excitement · Trust · Frustration',
        visuals: 'Interactive 3D WebGL Telemetry',
      },
      gallery: [],
    },
    {
      id: 'photoshop-portfolio',
      index: '03',
      title: 'COMMERCIAL DESIGN // Retouching & Matte Art',
      category: 'Graphic Design & Photo Retouching',
      year: '2025–2026',
      client: 'Ravi Natya Sudha, Seshu Costumes & Portfolio',
      sculptureType: 'solis',
      accentColor: '#cfa23a',
      coverImage: '/assets/portfolio/design-orange-ad.jpg',
      summary:
        'Commercial product ad manipulation posters, night-landscape digital matte paintings, double-sided client visiting cards, gaming key-art thumbnails, and before/after photo retouching showcases.',
      challenge:
        'Deliver cohesive print-ready brand collateral and high-impact digital composites with realistic lighting integration, clean subject extraction, and cinematic color grading.',
      execution:
        'Crafted double-sided print collateral with multi-subject cutouts, QR code integration, and custom typography for Ravi Natya Sudha and Seshu Costumes alongside product ads and before/after retouching sets.',
      tools: ['Adobe Photoshop', 'Matte Painting', 'Color Grading', 'Print Collateral'],
      specs: {
        volume: '15+ Design Deliverables',
        clients: 'Ravi Natya Sudha · Seshu Costumes',
        showcases: 'Before/After Retouch Sets',
        medium: 'Print Collateral + Digital Key Art',
      },
      gallery: [
        {
          src: '/assets/portfolio/design-orange-ad.jpg',
          title: 'Product Advertisement Composite',
          caption: 'High-speed splash composite, water droplets, and studio color grade.',
        },
        {
          src: '/assets/portfolio/design-matte-night.jpg',
          title: 'Night-Landscape Digital Matte Painting',
          caption: 'Atmospheric alpine peaks, crescent moon, mist, and lake reflection.',
        },
        {
          src: '/assets/portfolio/design-vc-front.jpg',
          title: 'Ravi Natya Sudha — Visiting Card (Front)',
          caption: 'Black & gold classical dance studio branding with QR code integration.',
        },
        {
          src: '/assets/portfolio/design-vc-back.jpg',
          title: 'Seshu Costumes — Visiting Card (Back)',
          caption: 'Multi-subject costume cutouts, location QR, and service catalog layout.',
        },
        {
          src: '/assets/portfolio/retouch-portrait.jpg',
          title: 'Before / After — Background & Color Grade',
          caption: 'Full subject extraction, mountain backdrop integration, and lens flare.',
        },
      ],
    },
    {
      id: 'patent-industrial-design',
      index: '04',
      title: 'COOLING HELMET // Patent & Industrial Design',
      category: 'IP Filings & Hardware Architecture',
      year: '2025–2026',
      client: 'New Horizon College of Engineering (NHCE)',
      sculptureType: 'nocturne',
      accentColor: '#ffd97d',
      coverImage: '/assets/portfolio/helmet-render-front.png',
      summary:
        'Co-inventor on Indian Patent Application No. 202541122395 A (Cooling-Enabled Helmet with Programmable Navigation Display and Warning Indicator) and AI-PRO-HELMET Form 2 & 6-view Industrial Design filings.',
      challenge:
        'Translate functional hardware modules—active cooling, programmable navigation display, and warning telemetry—into formal patent claims and 6-view industrial design documentation.',
      execution:
        'Authored technical architecture diagrams, multi-view shell concepts, and Form 2 Complete Specification documentation with NHCE (Nov–Dec 2025), achieving Indian Patent publication in January 2026.',
      tools: ['Form 2 Spec', '6-View Industrial Design', 'Embedded Systems', 'Technical Report'],
      specs: {
        filing1: 'App. No. 202541122395 A (Jan 2026)',
        filing2: 'Form 2 + 6-View Design (Nov 2025)',
        institution: 'New Horizon College of Engg.',
        role: 'Co-Inventor',
      },
      gallery: [
        {
          src: '/assets/portfolio/helmet-render-front.png',
          title: 'Front-3/4 Shell & HUD Visor Render',
          caption: 'Carbon-fiber outer shell concept with integrated holographic HUD visor.',
        },
        {
          src: '/assets/portfolio/helmet-render-back.png',
          title: 'Rear Shell & Cooling Vent Concept',
          caption: 'Rear aerodynamic exhaust vents and carbon spine architecture.',
        },
        {
          src: '/assets/portfolio/helmet-architecture.jpg',
          title: 'Safety Decision & Ignition Logic',
          caption: 'Multi-module fault tree for alcohol, drowsiness, and crash detection.',
        },
      ],
    },
  ],

  visualArchive: [
    {
      id: 'arch-helmet-safe',
      category: 'Hardware & Patent',
      title: 'AI-PRO-HELMET Bench Prototype (Safe State)',
      subtitle: 'Arduino Uno · 16x2 LCD ("Helmet: Yes / Alcohol: No") · RF & Motor Rig',
      src: '/assets/portfolio/helmet-proto-safe.jpg',
    },
    {
      id: 'arch-helmet-alert',
      category: 'Hardware & Patent',
      title: 'Alcohol Interlock Trigger Test',
      subtitle: 'MQ-3 Sensor Detection ("Helmet: Yes / Alcohol: Yes") Ignition Cutoff',
      src: '/assets/portfolio/helmet-proto-alert.jpg',
    },
    {
      id: 'arch-helmet-front',
      category: 'Hardware & Patent',
      title: 'Smart Helmet Front-3/4 Industrial Concept',
      subtitle: 'Carbon-Fiber Shell & Programmable HUD Visor Representation',
      src: '/assets/portfolio/helmet-render-front.png',
    },
    {
      id: 'arch-helmet-back',
      category: 'Hardware & Patent',
      title: 'Smart Helmet Rear Industrial Concept',
      subtitle: 'Active Cooling Exhaust & Structural Rear Spine',
      src: '/assets/portfolio/helmet-render-back.png',
    },
    {
      id: 'arch-helmet-flow',
      category: 'Hardware & Patent',
      title: 'ECOASTER × AI-PRO-HELMET Architecture',
      subtitle: 'Alcohol, Fatigue/Sleep & Crash Modules → Alert & Vehicle Ignition',
      src: '/assets/portfolio/helmet-architecture.jpg',
    },
    {
      id: 'arch-orange-ad',
      category: 'Graphic Design',
      title: 'Orange Juice Commercial Product Composite',
      subtitle: 'Adobe Photoshop · Liquid Splash Dynamics & Studio Lighting',
      src: '/assets/portfolio/design-orange-ad.jpg',
    },
    {
      id: 'arch-matte-night',
      category: 'Graphic Design',
      title: 'Midnight Alpine Digital Matte Painting',
      subtitle: 'Multi-Layer Environment Composite & Water Reflection',
      src: '/assets/portfolio/design-matte-night.jpg',
    },
    {
      id: 'arch-vc-front',
      category: 'Graphic Design',
      title: 'Ravi Natya Sudha — Print Visiting Card (Front)',
      subtitle: 'Black & Gold Client Brand Collateral · Custom Typography & QR',
      src: '/assets/portfolio/design-vc-front.jpg',
    },
    {
      id: 'arch-vc-back',
      category: 'Graphic Design',
      title: 'Seshu Costumes — Print Visiting Card (Back)',
      subtitle: 'Multi-Subject Cutouts · Location & Catalog QR Codes',
      src: '/assets/portfolio/design-vc-back.jpg',
    },
    {
      id: 'arch-thumb-yeti',
      category: 'Graphic Design',
      title: 'Super Yeti — Gaming Key-Art Thumbnail',
      subtitle: 'High-Contrast Character Composite & Stylized Title Treatment',
      src: '/assets/portfolio/design-thumb-yeti.jpg',
    },
    {
      id: 'arch-retouch-portrait',
      category: 'Photo Retouching',
      title: 'Traditional Portrait Backdrop Replacement',
      subtitle: 'Before / After · Subject Extraction & Mountain Atmosphere',
      src: '/assets/portfolio/retouch-portrait.jpg',
    },
    {
      id: 'arch-retouch-mountain',
      category: 'Photo Retouching',
      title: 'Alpine Snow Composite & Lighting Match',
      subtitle: 'Before / After · Hair Masking, Snowfall & Color Grading',
      src: '/assets/portfolio/retouch-mountain.jpg',
    },
    {
      id: 'arch-retouch-flower',
      category: 'Photo Retouching',
      title: 'Botanical Depth & Color Grading Study',
      subtitle: 'Before / After · Selective Exposure & Prism Highlights',
      src: '/assets/portfolio/retouch-flower.jpg',
    },
    {
      id: 'arch-retouch-night',
      category: 'Photo Retouching',
      title: 'Nocturnal Sky & Moon Atmosphere Edit',
      subtitle: 'Before / After · Night Sky Reconstruction & Warm Rim Balance',
      src: '/assets/portfolio/retouch-night-bike.jpg',
    },
  ],

  pipeline: [
    {
      step: '01',
      title: 'Programming & Data',
      description:
        'Core algorithmic prototyping, scientific computing, and interactive 3D telemetry visualization for ML experiments.',
      tags: ['Python', 'Embedded C / C++', 'NumPy', 'Plotly 3D WebGL'],
    },
    {
      step: '02',
      title: 'AI, ML & Vision',
      description:
        'Reinforcement learning agents, multi-agent coordination, classical & OCR computer vision pipelines for real-time detection.',
      tags: ['Q-Learning RL', 'OpenCV (Hough)', 'Tesseract OCR'],
    },
    {
      step: '03',
      title: 'IoT & Hardware',
      description:
        'End-to-end sensor fusion, ignition safety interlocks, camera modules, RF wireless telemetry, and PWM actuator control.',
      tags: ['Raspberry Pi 4', 'Arduino Uno', 'MQ-3 & IR', 'RF RH_ASK / SPI'],
    },
    {
      step: '04',
      title: 'Design & Retouching',
      description:
        'Commercial product composites, atmospheric matte painting, client print branding, and cinema-grade color correction.',
      tags: ['Adobe Photoshop', 'Matte Painting', 'Color Grading', 'Print Collateral'],
    },
  ],

  tools: [
    'Python',
    'Embedded C / Arduino C++',
    'NumPy',
    'Plotly (3D WebGL)',
    'Jupyter Notebook',
    'Q-Learning RL',
    'Multi-Agent Systems',
    'OpenCV (Hough Circle)',
    'Tesseract OCR',
    'Raspberry Pi 4 (NoIR Cam)',
    'Arduino Uno',
    'MQ-3 & IR Sensors',
    'RF Wireless (RH_ASK / SPI)',
    'Adobe Photoshop',
  ],

  recognition: [
    {
      year: 'Jan 2026',
      award: 'Indian Patent Application No. 202541122395 A (Published)',
      project: 'Cooling-Enabled Smart Helmet · Co-Inventor',
    },
    {
      year: '2025–2026',
      award: 'Graphic Designer & Photo Retoucher (Client & Portfolio)',
      project: 'Ravi Natya Sudha & Seshu Costumes',
    },
    {
      year: 'Nov 2025',
      award: 'AI-PRO-HELMET Form 2 & 6-View Industrial Design Filings',
      project: 'New Horizon College of Engineering',
    },
    {
      year: '2023–2027',
      award: 'B.E. in Artificial Intelligence & Machine Learning',
      project: 'NHCE, Bengaluru (Expected 2027)',
    },
  ],

  socials: [
    { label: 'GitHub', href: 'https://github.com/ggovardhan53' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/govardhan-naidu-s-r' },
  ],
};
