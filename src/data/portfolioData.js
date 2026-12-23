/**
 * Centralized resume & portfolio content for Vasanthakumar V.
 * Edit this file to update any text, contact info, experience, projects,
 * education, internships, certifications, or languages.
 *
 * All content strictly matches Vasanthakumar_V_Resume.pdf.
 */

export const portfolioData = {
  personal: {
    name: 'Vasanthakumar V',
    shortName: 'VV',
    designation: 'Mechanical Design Engineer',
    specialization: 'CAD / CAM / CAE',
    fullTitle: 'Mechanical Design Engineer | CAD / CAM / CAE',
    location: 'Tamil Nadu, India',
    email: 'vasanthrvn8121@gmail.com',
    phone: '+91 90806 62078',
    phoneHref: 'tel:+919080662078',
    emailHref: 'mailto:vasanthrvn8121@gmail.com',
    photoUrl: '/images/profile.webp',
    resumeUrl: '/resume/resume.pdf',
    resumeFileName: 'Vasanthakumar_V_Resume.pdf',
    availabilityNote: 'Available for Mechanical Design, CAD/CAM/CAE & Engineering Roles',
    heroIntro:
      'Adaptable and detail-oriented Mechanical Design Engineer with strong foundational skills in 3D CAD modeling, GD&T, structural FEA/CFD simulation, and workshop maintenance across automotive, aerospace, and industrial machinery domains.',
  },

  summary: {
    paragraphs: [
      'Adaptable and detail-oriented Mechanical Design Engineer with strong foundational skills in 3D CAD modeling, GD&T, structural FEA/CFD simulation, and workshop maintenance. Proficient across key engineering tools including SolidWorks, CATIA V5, Siemens NX, Creo, AutoCAD, and ANSYS Workbench.',
      'Eager to quickly learn new tools, processes, and design domains across automotive, aerospace, or industrial machinery sectors. Committed to creating accurate fabrication drawings, supporting shop-floor manufacturing, and contributing to engineering teams.',
    ],
    highlights: [
      {
        label: 'Primary Focus',
        value: '3D CAD Modeling, GD&T & FEA/CFD',
      },
      {
        label: 'Target Sectors',
        value: 'Automotive, Aerospace & Industrial Machinery',
      },
      {
        label: 'Current Role',
        value: 'Design Engineer — CADD School Chennai',
      },
      {
        label: 'Education',
        value: 'B.E. Mechanical Engineering (CGPA: 8.22 / 10)',
      },
    ],
  },

  skillGroups: [
    {
      id: 'design-modeling',

      title: 'Design & Modeling',
      subtitle: 'Core mechanical design, detailing, and kinematic engineering workflows.',
      iconKey: 'design',
      items: [
        { name: '3D Parametric Part & Assembly Design' },
        { name: 'GD&T & Fit Tolerancing' },
        { name: '2D Manufacturing & Detail Drawings' },
        { name: 'Reverse Engineering & Kinematics' },
      ],
    },
    {
      id: 'cad-cam-cae',

      title: 'CAD / CAM / CAE Software',
      subtitle: 'Industry-standard authoring, simulation, and manufacturing toolkits.',
      iconKey: 'software',
      categories: [
        {
          label: 'CAD',
          tools: [
            'SolidWorks',
            'CATIA V5',
            'Siemens NX',
            'Creo',
            'AutoCAD',

          ],
        },
        {
          label: 'Simulation',
          tools: ['ANSYS Workbench (Static)', 'ANSYS Fluent (CFD)'],
        },
        {
          label: 'CAM & Tools',
          tools: ['Mastercam', 'NX CAM', 'MS Office Suite', 'SP3D'],
        },
      ],
    },
    {
      id: 'manufacturing-quality',

      title: 'Manufacturing & Quality',
      subtitle: 'Shop-floor metrology, fixture integration, and continuous improvement.',
      iconKey: 'manufacturing',
      items: [
        { name: 'Inspection with Metrology Tools' },
        { name: 'Assembly Fixture Integration' },
        { name: 'Root Cause & Scrap Reduction' },
        { name: 'Preventive Maintenance & Safety' },
      ],
    },
  ],

  experiences: [
    {
      id: 'cadd-school-chennai',
      role: 'Design Engineer',
      company: 'CADD School Chennai',
      period: 'Feb 2026 – Present',
      location: 'Chennai, India',
      isCurrent: true,
      responsibilities: [
        'Design parametric 3D parts and complex multi-component assemblies for client engineering projects using SolidWorks, CATIA V5, and Siemens NX.',
        'Produce production-ready 2D manufacturing drawings with exact dimensioning, GD&T callouts, and standard tolerance fits.',
        'Perform structural static FEA simulations on load-bearing components and jigs in ANSYS Workbench, optimizing mesh density and constraints.',
        'Train junior engineers and technical staff in surface modeling, sheet metal design, assembly modeling, and CAM toolpath preparation.',
      ],
      tools: ['SolidWorks', 'CATIA V5', 'Siemens NX', 'ANSYS Workbench', 'GD&T', 'CAM'],
    },
    {
      id: 'tnstc-trichy',
      role: 'Junior Engineer',
      company: 'TNSTC Trichy',
      period: 'Jun 2022 – Jul 2023',
      location: 'Trichy, India',
      isCurrent: false,
      responsibilities: [
        'Inspected and maintained heavy vehicle systems including braking, steering, and suspension assemblies to ensure full roadworthiness and safety compliance.',
        'Managed spare parts inventory and usage schedules, reducing storage costs by tracking component wear and replacement lifecycles.',
        'Planned maintenance workshop schedules and vehicle dispatch timings to maximize fleet uptime for daily transit operations.',
      ],
      tools: ['Heavy Vehicle Systems', 'Preventive Maintenance', 'Inventory Scheduling'],
    },
    {
      id: 'sep-india',
      role: 'Maintenance Team Technician',
      company: 'Sep India Pvt Ltd',
      period: 'Mar 2021 – May 2022',
      location: 'Hosur,India',
      isCurrent: false,
      responsibilities: [
        'Conducted first-piece and routine batch inspections using precision tools (vernier calipers, micrometers, dial indicators) to meet dimensional standards.',
        'Teamed with production operators to troubleshoot assembly issues and conduct root cause analysis, reducing scrap and material waste.',
        'Assisted in setting up semi-automated assembly fixtures, speeding up workstation assembly time and improving worker ergonomics.',
      ],
      tools: ['Vernier Calipers', 'Micrometers', 'Dial Indicators', 'Root Cause Analysis'],
    },
  ],

  project: {
    title: 'Design, Modeling & Structural FEA Analysis of Vehicle Chassis',
    software: ['SolidWorks', 'ANSYS Workbench'],
    focusTags: [
      '3D CAD Modeling',
      'Mesh Refinement',
      'Static Stress & Deflection Analysis',
      'Weight & Rigidity Optimization',
    ],
    overview:
      'Complete 3D modeling and linear static structural finite element analysis of a ladder and space-frame vehicle chassis—evaluating mesh refinement, Von-Mises stress concentrations, deformation contours, safety factors, and weight-versus-rigidity optimization.',
    stages: [
      {
        step: '01',
        title: 'Design & Modeling',
        description:
          'Constructed a complete 3D ladder and space-frame chassis in SolidWorks, defining cross-member positioning, structural gussets, and suspension mounting points.',
      },
      {
        step: '02',
        title: 'Mesh Refinement',
        description:
          'Imported CAD geometry into ANSYS Workbench and applied fine tetrahedral solid meshing around high-stress weld joints and load areas.',
      },
      {
        step: '03',
        title: 'Static Stress & Deflection Analysis',
        description:
          'Simulated linear static structural tests under maximum static vehicle payload, pure bending, and torsional loading conditions.',
      },
      {
        step: '04',
        title: 'Weight & Rigidity Optimization',
        description:
          'Evaluated Von-Mises stress concentrations and deformation contours to calculate safety factors, resizing profile thicknesses to reduce unnecessary weight while preserving structural rigidity.',
      },
    ],
    schematicNote:
      'Conceptual CAD / FEA workflow schematic diagram created for visual illustration only — not an actual project photograph or simulation screenshot.',
  },

  education: [
    {
      id: 'be-mechanical',
      degree: 'Bachelor of Engineering (B.E.) in Mechanical Engineering',
      institution: 'Anjalai Ammal Mahalingam Engineering College',
      location: 'Thiruvarur, Tamil Nadu',
      period: '2023 – 2026',
      scoreLabel: 'CGPA',
      scoreValue: '8.22 / 10',
    },
    {
      id: 'dme-mechanical',
      degree: 'Diploma in Mechanical Engineering (DME)',
      institution: 'Valivalam Desikar Polytechnic College',
      location: 'Nagapattinam, Tamil Nadu',
      period: '2016 – 2019',
      scoreLabel: 'Aggregate',
      scoreValue: '72.0%',
    },
  ],

  internships: [
    {
      id: 'rt-engineering',
      role: 'CNC Machining & CAM Integration Trainee',
      organization: 'RT Engineering',
      period: 'July 2025',
      description:
        'Trained on production CNC machine setup, tool selection, part inspection procedures, and integrated Mastercam CAD-to-CAM generation for mill and lathe workflows.',
      focus: ['CNC Setup', 'Tool Selection', 'Mastercam CAD-to-CAM', 'Mill & Lathe Workflows'],
    },
    {
      id: 'saravana-welding',
      role: 'Structural Fabrication & Inspection Intern',
      organization: 'Saravana Welding Works',
      period: 'Jul 2024 – Aug 2024',
      description:
        'Acquired practical knowledge of industrial welding operations, joint edge preparation, weld defect visual inspection, and reading structural fabrication blueprints.',
      focus: ['Industrial Welding', 'Joint Edge Preparation', 'Visual Inspection', 'Fabrication Blueprints'],
    },
  ],

  certifications: [
    {
      id: 'nats',
      title: 'National Apprenticeship Training Scheme (NATS) Certified',

    },
    {
      id: 'tool-design',
      title: 'Advanced Tool Design & Manufacturing Certification',

    },
    {
      id: 'ceda',
      title: 'Career Essentials in Data Analysis (CEDA)',

    },
    {
      id: 'ms-office',
      title: 'Microsoft Office Suite for Engineering Documentation',

    },
  ],

  languages: [
    {
      name: 'Tamil',
      proficiency: 'Native / Bilingual',
      code: 'TA',
    },
    {
      name: 'English',
      proficiency: 'Professional Working Proficiency',
      code: 'EN',
    },
  ],

  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Project', href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ],
};
