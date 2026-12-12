// Editable English portfolio content. Source map: ../materials/网站内容与图片来源.md
// Replace image paths here, or overwrite the matching files in assets/projects/.
window.SITE_CONTENT = {
  draft: false,
  name: 'Boran (Bryan) Cao', shortName: 'Boran Cao', chineseName: '曹博然',
  role: 'PhD student in Fluid Mechanics and Flow Control · Beihang University',
  headline: 'Building experiments to understand fluid motion.',
  bio: 'My research focuses on unsteady aerodynamics and load alleviation. I study how to accurately sense unsteady flow structures around airfoils and understand how flow hysteresis shapes lift dynamics. My goal is to help aircraft fly more safely and smoothly.',
  journey: 'My path developed along two parallel strands: hands-on engineering through model aircraft, and scientific knowledge and tools through undergraduate projects. They first came together in my particle image velocimetry capstone and now inform my doctoral research in experimental fluid mechanics, where I connect apparatus development, flow measurements, and questions about flow physics and control.',
  // Compact journey diagram. Positions describe two foundations, not a strict timeline.
  journeySteps: [
    { id: 'flight', route: 'practice', kind: 'Interest', title: 'A love of flight', icon: 'plane', note: 'Model aircraft', projectId: 'magnus-rotor-wing' },
    { id: 'build', route: 'practice', kind: 'Skills', title: 'Design and build', icon: 'cube', note: 'CAD · Composite structures', projectId: 'cargo-drop-aircraft' },
    { id: 'test', route: 'practice', kind: 'Practice', title: 'Test and refine', icon: 'gauge', note: 'Flight tests · Iteration', projectId: 'canard-aircraft' },
    { id: 'foundations', route: 'learning', kind: 'Knowledge', title: 'Scientific foundations', icon: 'book', note: 'Aerodynamics · Mechanics', projectId: 'bio-inspired-fins' },
    { id: 'model', route: 'learning', kind: 'Tools', title: 'Model and compute', icon: 'chart', note: 'Simulation · Optimization', projectId: 'bio-inspired-fins' },
    { id: 'code', route: 'learning', kind: 'Skills', title: 'Code and analyse', icon: 'code', note: 'Python · Data analysis', projectId: 'machine-learning-coursework' },
    { id: 'integration', route: 'shared', kind: 'First integration', title: 'Particle image velocimetry platform', icon: 'chip', note: 'Hardware · Software · Measurement', period: 'Capstone · 2022–2023', projectId: 'low-cost-piv' },
    { id: 'research', route: 'shared', kind: 'Doctoral research', title: 'Experimental fluid mechanics', icon: 'waves', note: 'Flow physics · Sensing · Control', href: '#research' }
  ],
  biographyNote: 'I am pursuing a PhD in Fluid Mechanics and Flow Control at Beihang University, advised by Prof. Lihao Feng. Previously, I earned a BEng in Aircraft Design and Engineering from Northwestern Polytechnical University.',
  outsideLab: {
    paragraphs: [
      'I enjoy being outdoors, especially gravel cycling and birdwatching.',
      'I believe that interacting with our surroundings helps us understand the world more deeply and reflect on what we observe.'
    ],
    photos: [
      { image: 'assets/outside/gravel-cycling.jpg', caption: 'Gravel cycling', alt: 'A gravel bicycle carrying bags, leaning against a tree beside water.' },
      { image: 'assets/outside/birdwatching.jpg', caption: 'Birdwatching', alt: 'A long-tailed bird perched on a reed in warm light.' }
    ]
  },
  portrait: '', portraitAlt: '', email: 'Bryancao@buaa.edu.cn', cv: 'files/CV_Boran_Cao.pdf', profiles: [],
  interests: ['Experimental development', 'Active control', 'Flow measurement and sensing'],
  researchFocus: [
    { title: 'Experimental development', description: 'From a low-cost particle image velocimetry platform to gust–airfoil experiments, bringing hardware, acquisition software, and flow measurements together.' },
    { title: 'Active control experiments', description: 'Contributing to circulation-control experiments for gust load alleviation, with an interest in how actuation changes unsteady flows.' },
    { title: 'Measurement and sensing', description: 'Estimating unsteady lift from sparse surface-pressure measurements and examining how sensor placement affects performance across conditions.' }
  ],
  tracks: [
    {
      id: 'aeromodelling', label: 'Aeromodelling', title: 'Building and flying',
      pathTitle: 'Aeromodelling', shortDescription: 'Building and flying model aircraft developed my practical engineering skills.',
      subtitle: 'Aeromodelling and engineering practice',
      description: 'A love of model aircraft led me to build, test, and refine physical systems. These experiences developed the practical engineering foundation I later brought to unsteady aerodynamics.',
      foundation: 'A practical foundation', takeaway: 'Making ideas work in the physical world.',
      imageHint: 'Aircraft, construction and flight testing',
      pending: 'Model-aircraft projects will be added here, including the design challenge, my role, what was built and tested, and what I learned.'
    },
    {
      id: 'undergraduate', label: 'Undergraduate explorations', title: 'Exploring and learning',
      pathTitle: 'Undergraduate projects', shortDescription: 'Modeling, programming, and a particle image velocimetry capstone connected scientific tools with working experiments.',
      subtitle: 'Coursework and undergraduate research',
      description: 'Machine-learning coursework and aerodynamic design research introduced me to computational tools and modeling. My undergraduate capstone brought these foundations into a working particle image velocimetry platform, combining hardware, acquisition software, and flow measurements.',
      foundation: 'A conceptual foundation', takeaway: 'Learning to model, compute, and ask questions.',
      imageHint: 'Course projects and early investigations',
      pending: 'Selected course and undergraduate research projects will be added here, with the question explored, methods used, personal contribution, and lessons carried forward.'
    },
    {
      id: 'fluid-mechanics', label: 'Experimental fluid mechanics', title: 'Experimenting and understanding',
      pathTitle: 'Fluid mechanics and control', shortDescription: 'My doctoral work combines these foundations in gust experiments, flow sensing, and active control.',
      subtitle: 'Experimental fluid mechanics',
      description: 'In my doctoral research, engineering practice and conceptual knowledge come together and are tested through experiments. I am particularly drawn to developing experimental equipment and exploring active control, with the aim of understanding flow physics and designing better measurements and sensing methods.',
      foundation: 'Where the foundations meet', takeaway: 'Building experiments that connect physical questions with reliable observations.',
      imageHint: 'Experimental apparatus and flow measurements',
      pending: 'Experimental studies will be added here, with the physical question, apparatus and methods, my contribution, validation, and findings clearly distinguished from ongoing work.'
    }
  ],
  skills: [
    { id: 'design', title: 'Design and fabrication', description: 'Aircraft and apparatus design, CAD, composite wing construction, assembly, and 3D-printed parts. Design tools include CATIA and AutoCAD.' },
    { id: 'simulation', title: 'Modeling and simulation', description: 'Aerodynamic modeling with XFLR5, experience with ANSYS, and RBF-based surrogate modeling and parameter optimization in undergraduate research.' },
    { id: 'code', title: 'Programming and analysis', description: 'Python and MATLAB for data processing and aerodynamic modeling; PyQt5 for acquisition interfaces; PyTorch and scikit-learn in machine-learning coursework.' },
    { id: 'measurement', title: 'Measurement and experiments', description: 'Wind-tunnel experiments, surface-pressure measurements, ATI six-axis force sensing, particle image velocimetry, and synchronized acquisition. Building measurement systems and comparing estimates with measured loads.' },
    { id: 'control', title: 'Control and integration', description: 'Integrating acquisition, triggering, and actuation using LabVIEW, NI DAQ, CompactRIO, and FPGA; hardware–software integration in the particle image velocimetry capstone and experimental contributions to gust load control.' }
  ],
  // Real project records only. Schema and an unpublished example are in README.md.
  // track: optional narrative association; skillIds: skills supported by this project's evidence.
  // featured: true for selected current-research records shown near the top.
  projects: [
    {
      id: 'sparse-pressure-lift', track: 'fluid-mechanics', featured: true,
      contributionHighlights: ["conducted synchronized pressure–force experiments","developed sparse pressure-based lift estimates"],
      homepageDescription: 'I conducted synchronized pressure–force experiments and developed sparse pressure-based lift estimates. Comparing sensor layouts across gust conditions showed how chordwise coverage improves estimation at larger angles of attack.',
      title: 'Sensing unsteady lift with sparse pressure measurements',
      category: 'Experimental fluid mechanics · Doctoral research',
      status: '2024–present · First-author manuscript under review',
      description: 'How much of an airfoil’s unsteady loading can a small set of pressure sensors recover? I conducted periodic-gust experiments on a NACA 0015 airfoil, synchronized surface-pressure and force measurements, and developed pressure-based lift estimates. The study examines sensor placement and performance across operating conditions.',
      image: 'assets/projects/gust-pressure-response.png',
      imageAlt: 'Conceptual illustration based on the experimental airfoil model, with pale-blue periodic gust sheets arriving from the left and blue arrows showing the surface-pressure response.',
      imageCaption: 'Conceptual schematic: periodic gusts and surface-pressure response.',
      skillIds: ['measurement', 'code', 'control'], tools: ['Sparse sensing', 'Pressure and force'],
      details: [
        { label: 'My contribution', text: 'Conducted the periodic-gust experiments, developed sparse pressure-based lift estimation models, and compared sensor layouts and cross-condition performance. A subsequent campaign combined surface pressure, force, and particle image velocimetry measurements.' },
        { label: 'Study finding', text: 'The manuscript compares leading-edge and chordwise-distributed sensor layouts. At larger angles of attack, chordwise coverage improves transfer across gust conditions, showing why sensor placement matters beyond performance within a single condition.' }
      ],
      carriedForward: 'Connecting sensor placement and model performance to the flow being measured.',
      links: [{ label: 'View pressure-sensor layouts ↗', url: 'assets/projects/pressure-layouts.png' }, { label: 'View experimental platform ↗', url: 'assets/projects/gust-platform.jpg' }]
    },
    {
      id: 'circulation-control', track: 'fluid-mechanics', featured: true,
      contributionHighlights: ["I contributed to the experiments"],
      homepageDescription: 'Our team investigated trailing-edge blowing for gust load alleviation using force measurements and particle image velocimetry. I contributed to the experiments examining how actuation timing and blowing affect unsteady loads.',
      title: 'Gust load alleviation through circulation control',
      category: 'Experimental fluid mechanics · Collaborative research',
      status: 'Second-author manuscript under review',
      description: 'This collaborative study investigates airfoil gust load alleviation using upper- and lower-surface trailing-edge jets. The team combined force measurements and particle image velocimetry to examine the effects of blowing and phase modulation under sinusoidal and one-minus-cosine gusts. I contributed to the experimental work.',
      image: 'assets/projects/circulation-control-combined.svg',
      imageAlt: 'Circulation-control airfoil geometry and internal jet supply on the left, with streamlines around the airfoil on the right. Outer axes are cropped from the original flow image.',
      imageCaption: 'Team study: airfoil model (left) and streamlines (right).',
      skillIds: ['measurement', 'control'], tools: ['Particle Image Velocimetry', 'Active flow control'],
      details: [
        { label: 'My contribution', text: 'Second author; contributed to the experiments on circulation-control gust alleviation.' },
        { label: 'Team study', text: 'The experiments examine how actuation timing and blowing affect gust-induced loads. Force and flow-field measurements connect load alleviation with the aerodynamic response.' }
      ],
      carriedForward: 'Using controlled actuation alongside flow measurements to investigate unsteady aerodynamic behavior.', links: []
    },
    {
      id: 'low-cost-piv', track: 'undergraduate', featured: false,
      contributionHighlights: ["built the hardware","wrote the acquisition interface","carried out free-jet and pulsed-jet measurements"],
      title: 'Building a low-cost particle image velocimetry platform',
      category: 'Undergraduate capstone · Northwestern Polytechnical University',
      status: '2022–2023 · Completed',
      description: 'Could an industrial inspection camera support a practical particle image velocimetry system? For my capstone, I built the hardware, wrote the acquisition interface, and carried out free-jet and pulsed-jet measurements. The project brought mechanical design, optics, electronics, programming, and fluid mechanics into one working experiment.',
      image: 'assets/projects/piv-platform-design.png',
      imageAlt: 'CAD renderings of the particle image velocimetry experimental platform, control circuit board, and optical assembly.',
      imageCaption: 'Particle image velocimetry platform CAD overview, control board, and optical assembly.',
      skillIds: ['design', 'code', 'measurement', 'control'], tools: ['Python', 'PyQt5', 'Particle Image Velocimetry'],
      details: [
        { label: 'My contribution', text: 'Built the experimental hardware, developed a camera-acquisition GUI using Python and PyQt5, and performed the measurements. The apparatus incorporated motion stages, optical components, and custom control electronics.' },
        { label: 'Experiments and analysis', text: 'Used time-resolved particle image velocimetry to investigate free and pulsed jets. The thesis includes velocity-field analysis and dynamic mode decomposition of the jet measurements.' }
      ],
      carriedForward: 'A first integrated application of design, software, instrumentation, and flow analysis.', links: []
    },
    {
      id: 'evtol-exhibition-interior', featured: false,
      contributionHighlights: ["created the CATIA model","assembly and installation of the physical model"],
      title: 'An eVTOL exhibition mock-up interior',
      category: 'Industry project · 化羽先翔',
      status: '2023 · Completed',
      description: 'For eVTOL company 化羽先翔, I created the CATIA model of an exhibition mock-up interior and carried out the assembly and installation of the physical model. The project connected 3D modeling with hands-on construction for an exhibition display.',
      image: 'assets/projects/evtol-exhibition-interior.png',
      imageAlt: 'Cockpit instrument-panel interior of the eVTOL exhibition mock-up, with two large display panels and surrounding controls.',
      imageCaption: 'Exhibition mock-up cockpit panel, 2023. Photo retouched for presentation.',
      skillIds: ['design'], tools: ['CATIA', 'Assembly and installation'],
      details: [
        { label: 'My contribution', text: 'CATIA modeling of the exhibition mock-up interior, followed by physical model assembly and installation.' }
      ],
      carriedForward: 'Connecting CAD modeling with hands-on assembly and installation.', links: []
    },
    {
      id: 'bio-inspired-fins', track: 'undergraduate', featured: false,
      contributionHighlights: ["I led an undergraduate project","RBF neural-network component for viscous modeling","parameter optimization"],
      title: 'Exploring bio-inspired wing fins',
      category: 'National undergraduate innovation project · NWPU',
      status: '2021–2022 · Completed',
      description: 'I led an undergraduate project exploring wing-fin configurations for lift enhancement and stall delay. Within the team’s aerodynamic modeling workflow, I worked on an RBF neural-network component for viscous modeling and on parameter optimization, learning how approximate models can support design exploration.',
      image: 'assets/projects/bio-inspired-wing-section.png',
      imageAlt: 'Wing lattice model with a highlighted spanwise section and an enlarged airfoil cross-section.',
      imageCaption: 'Wing lattice model and airfoil-section detail.',
      skillIds: ['simulation', 'code'], tools: ['RBF networks', 'Parameter optimization'],
      details: [
        { label: 'My contribution', text: 'Project lead; worked on RBF-based modeling and final design-parameter optimization.' },
        { label: 'Team approach', text: 'The project combined a vortex-lattice and decambering approach with CFD-informed viscous modeling and optimization to explore wing-fin designs.' }
      ],
      carriedForward: 'Learning how model assumptions, surrogate predictions, and design parameters interact.', links: []
    },
    {
      id: 'machine-learning-coursework', track: 'undergraduate', featured: false,
      contributionHighlights: ["implemented preprocessing, model training, and evaluation"],
      title: 'Learning through machine-learning coursework',
      category: 'Undergraduate coursework · NWPU',
      status: '2021 · Completed',
      description: 'Three coursework investigations introduced me to neural networks and data-driven modeling: Sudoku, image-jigsaw reconstruction, and accident-claim classification. I implemented preprocessing, model training, and evaluation in Python notebooks, developing a practical foundation for later work with experimental data.',
      image: 'assets/projects/machine-learning.png',
      imageAlt: 'Training loss and accuracy curves plotted against epoch in the image-jigsaw coursework report.',
      imageCaption: 'Training history from the image-jigsaw coursework notebook.',
      skillIds: ['code'], tools: ['Python', 'PyTorch', 'scikit-learn'],
      details: [
        { label: 'Coursework scope', text: 'CNN-based Sudoku and image-jigsaw exercises, alongside classification experiments on an accident-claim dataset.' },
        { label: 'Practice', text: 'Prepared inputs, trained models, and examined evaluation results in documented notebooks. These projects established familiarity with machine-learning tools and workflows.' }
      ],
      carriedForward: 'A foundation in writing analysis code and evaluating data-driven models.', links: []
    },
    {
      id: 'prandtl-flying-wing', track: 'aeromodelling', featured: false,
      contributionHighlights: ["overall sizing, XFLR5 aerodynamic modeling, structural design, and flight testing"],
      title: 'A Prandtl-inspired flying wing',
      category: 'Aeromodelling · Beihang graduate course project',
      status: '2024 · Completed',
      description: 'Our team built a flying wing to explore bell-shaped lift distributions and coordinated turns. I carried out overall sizing, XFLR5 aerodynamic modeling, structural design, and flight testing. Onboard flight logs provided a way to examine the aircraft’s behavior beyond visual impressions.',
      image: 'assets/projects/prandtl-wing-design-build.png',
      imageAlt: 'Composite image showing two aerodynamic model views of the Prandtl-inspired flying wing alongside a photograph of the built aircraft.',
      imageCaption: 'Prandtl-inspired flying wing: aerodynamic modeling and the built aircraft.',
      skillIds: ['design', 'simulation', 'measurement'], tools: ['XFLR5', 'Flight testing'],
      details: [
        { label: 'My contribution', text: 'Estimated overall aircraft parameters, developed the XFLR5 model and structural design, and carried out test flights.' },
        { label: 'Flight observations', text: 'Flight behavior suggested a nearly neutrally damped Dutch-roll mode. Changes to yaw damping, sweep, and twist remain possible follow-up investigations; coordinated-turn benefits were not established by these tests.' }
      ],
      carriedForward: 'Relating aerodynamic design intent to stability and the behavior of a real aircraft.', links: []
    },
    {
      id: 'canard-aircraft', track: 'aeromodelling', featured: false,
      contributionHighlights: ["I designed a canard model aircraft","overall layout, aerodynamics, structure, propulsion selection, and flight testing"],
      title: 'Designing a canard sport aircraft',
      category: 'Aeromodelling · Northwestern Polytechnical University',
      status: '2022 · Completed',
      description: 'After working with conventional aircraft layouts, I wanted to explore a configuration in which the foreplane contributes positive lift for trim. I designed a canard model aircraft, covering overall layout, aerodynamics, structure, propulsion selection, and flight testing.',
      image: 'assets/projects/canard-design-flight.png',
      imageAlt: 'Composite image of the canard aircraft showing its structural CAD model, flight photograph, aerodynamic model, and a schematic of canard trim forces.',
      imageCaption: 'Canard aircraft: structural design, flight, aerodynamic modeling, and trim schematic.',
      skillIds: ['design', 'simulation', 'measurement'], tools: ['Aircraft design', 'CAD', 'Flight testing'],
      details: [
        { label: 'My contribution', text: 'Overall, aerodynamic, and structural design; propulsion-system selection and test flights.' },
        { label: 'Design question', text: 'Explored how a lifting foreplane changes the layout and trim considerations compared with the conventional aircraft I had previously built.' }
      ],
      carriedForward: 'Following a configuration choice through to structure, propulsion, and flight.', links: []
    },
    {
      id: 'cargo-drop-aircraft', track: 'aeromodelling', featured: false,
      contributionHighlights: ["As project lead and chief designer","overall and aerodynamic design","composite wing construction","competition flying"],
      title: 'A high-aspect-ratio cargo-drop aircraft',
      category: 'Aeromodelling · NWPU team competition',
      status: '2021 · Completed',
      description: 'The competition called for a model aircraft that could carry water-bag payloads and release them accurately within a five-minute mission. As project lead and chief designer, I worked on overall and aerodynamic design, composite wing construction, and competition flying, balancing payload, structural demands, and handling.',
      image: 'assets/projects/cargo-aircraft-flight.png',
      imageAlt: 'Yellow high-aspect-ratio model aircraft in flight with payload bags suspended beneath the fuselage.',
      imageCaption: 'Cargo-drop aircraft in flight with its payload.',
      skillIds: ['design', 'simulation', 'measurement'], tools: ['Composite fabrication', 'Flight testing'],
      details: [
        { label: 'My contribution', text: 'Led the project and overall design, performed aerodynamic design work, fabricated composite wing structures, and flew the aircraft in competition.' },
        { label: 'Engineering challenge', text: 'Developed a high-aspect-ratio aircraft around a 3.5 cc methanol engine, bringing aerodynamic calculations, structural design, fabrication, and mission requirements together.' }
      ],
      carriedForward: 'Engineering decisions had to survive both fabrication and a complete flight mission.', links: []
    },
    {
      id: 'magnus-rotor-wing', track: 'aeromodelling', featured: false,
      contributionHighlights: ["A classmate and I","We converted a high-wing model into a rotor-wing aircraft"],
      title: 'An early experiment with a Magnus-effect aircraft',
      category: 'Aeromodelling · Independent school-age project',
      status: '2014 · Completed',
      description: 'A classmate and I wondered whether a rotating cylinder could replace a conventional wing. We converted a high-wing model into a rotor-wing aircraft and achieved a short flight of about 20 seconds. The attempt sparked an early interest in connecting a physical effect with something we could build and test.',
      image: 'assets/projects/magnus-flight.jpg',
      imageAlt: 'Hand launch of the experimental model aircraft with a rotating cylindrical wing.',
      imageCaption: 'Rotor-wing aircraft during a test launch, 2014.',
      skillIds: ['design'], tools: ['Prototyping', 'Flight testing'],
      details: [
        { label: 'My contribution', text: 'Co-designed and modified the aircraft with a classmate, then conducted exploratory flight tests.' },
        { label: 'What happened', text: 'We observed lateral instability and tried conventional ailerons behind the cylinder, with little improvement. The flight duration is a personal recollection; these early tests did not establish the aerodynamic cause of the instability.' }
      ],
      carriedForward: 'Curiosity about flight became a habit of building, testing, and asking why.', links: []
    }
  ],
  // Publication fields: title, authors, venue, year, status, url.
  publications: [
    { projectId: 'sparse-pressure-lift', title: 'Unsteady Lift Estimation from Sparse Surface Pressure under Periodic Gusts', authors: 'Bo-Ran Cao and Li-Hao Feng', venue: 'Experiments in Fluids', status: 'Under review · First author' },
    { projectId: 'circulation-control', title: 'Experimental Study on Gust Load Alleviation of an Airfoil by Circulation Control', authors: 'Jiaxing Li, Boran Cao, Yutian Cao, and Lihao Feng', venue: 'AIAA Journal', status: 'Under review · Second author' }
  ],
  // Background records retained for editing; not rendered as a separate homepage section.
  experience: [
    { dates: 'Sep 2023–present', title: 'PhD programme in Fluid Mechanics and Flow Control', institution: 'Beihang University · School of Aeronautic Science and Engineering', homepageNote: 'Integrated master’s–doctoral programme · Supervisor: Prof. Lihao Feng', description: 'Integrated master’s–doctoral programme. Supervisor: Prof. Lihao Feng. Research on gust–airfoil interactions, unsteady aerodynamic loads, and flow sensing.' },
    { dates: 'Sep 2019–Jul 2023', title: 'BEng in Aircraft Design and Engineering', institution: 'Northwestern Polytechnical University', description: 'Aeromodelling team project lead; undergraduate research in aerodynamic design; capstone on a low-cost particle image velocimetry platform and free-jet experiments.' }
  ],
  honors: [
    { year: '2023', title: 'First-Class Scholarship for Incoming Graduate Students', organization: 'Beihang University' },
    { year: '2021', title: 'Individual First Prize and Team Championship', organization: 'China International Aircraft Design Challenge' },
    { year: '2021', title: 'First Prize · Second Structural Design Competition', organization: 'Northwestern Polytechnical University' },
    { year: '2020', title: 'National First Prize', organization: 'China International Aircraft Design Challenge' }
  ]
};
