import type {
  RiasecDimension,
} from "../types";

export type DimensionDetail = {
  motivations: string;
  workStyle: string;
  environment: string;
  strengths: string[];
  risks: string[];
  skills: string[];
  fields: string[];
  roles: string[];
};

export const DIMENSION_DETAILS: Record<RiasecDimension, DimensionDetail> = {
  R: {
    motivations: "Realistic interests involve tangible objects, tools, physical systems, natural environments, and practical activities. Motivation may come from understanding real-world conditions, solving concrete problems, and observing verifiable results. Interest may also extend to how equipment operates, how materials behave, and whether solutions work in practice.",
    workStyle: "This interest may favour observation, hands-on activity, testing, and practical feedback. Examples include examining equipment, observing field conditions, adjusting methods, and checking whether improvements work. Practical interests can coexist with theoretical analysis, technical research, and teamwork.",
    environment: "Work settings may be engaging when tasks and objects are clear, results can be observed, necessary tools and practice opportunities are available, and safety standards are respected. Fit depends on daily activities rather than industry labels.",
    strengths: [
      "Practical problem-solving: interest in real constraints and workable solutions",
      "Tools and systems: curiosity about equipment, materials, spatial relationships, and processes",
      "Implementation: willingness to turn plans into usable outcomes",
      "Experiential learning: interest in improving through action, observation, and feedback",
    ],
    risks: [
      "Acting too early: when analysis or safety assessment is required, clarify conditions, risks, and acceptance criteria first",
      "Underusing theory or communication: complex systems and teamwork require principles, records, data, and feedback",
      "Missing recurring root causes: repeated faults call for pattern tracking, causal investigation, and verification of lasting improvements",
    ],
    skills: [
      "Technical literacy: understand relevant tools, equipment, and system limitations",
      "Safety and quality control: follow appropriate standards and operating requirements",
      "Equipment or field methods: develop practical observation, testing, and recording methods",
      "Operational troubleshooting: identify abnormalities, investigate causes, and evaluate results",
      "Project execution: turn plans into implementable, verifiable outcomes",
    ],
    fields: [
      "Engineering and technical operations: system operation, troubleshooting, and implementation",
      "Construction and infrastructure: materials, structures, site conditions, and delivery",
      "Environmental fieldwork: field investigation, sampling, and monitoring",
      "Manufacturing and maintenance: production, maintenance, quality checks, and improvement",
      "Agriculture and natural resources: practical management of equipment, land, and resources",
    ],
    roles: [
      "Engineering technician: testing, technical operation, and maintenance support",
      "Field operations specialist: site operations, workflows, and problem resolution",
      "Environmental field officer: field investigation, monitoring, and data collection",
      "Construction project coordinator: site progress, materials, and quality coordination",
      "Technical service specialist: inspection, support, and troubleshooting",
      "Quality and maintenance planner: quality checks, maintenance plans, and improvements",
    ],
  },
  I: {
    motivations: "Investigative interests involve complex questions, evidence, data, patterns, and explanations. Motivation may come from defining a problem, gathering and evaluating evidence, comparing explanations, and developing a better understanding of how a phenomenon or system works. Such interests can appear in science, technology, policy, social research, or business analysis.",
    workStyle: "This interest may favour defining questions, gathering evidence, comparing explanations, identifying patterns, and testing conclusions. When information is incomplete, different hypotheses may be explored while considering whether the evidence is sufficient for action. Interest does not establish actual analytical ability.",
    environment: "Work settings may be engaging when evidence is valued, questions are welcomed, relevant information and analysis time are available, and careful reasoning is encouraged. Fit also depends on connecting investigation with practical goals, collaboration, and decision needs.",
    strengths: [
      "Problem analysis: interest in breaking complex situations into investigable questions",
      "Evidence evaluation: attention to data quality, reasoning, and competing explanations",
      "Pattern recognition: curiosity about relationships, regularities, and underlying causes",
      "Independent learning: interest in building understanding through sustained inquiry and practice",
    ],
    risks: [
      "Analysis versus action: when evidence is sufficient for a current decision, further investigation may delay progress; define decision criteria and time limits",
      "Depth versus communication: when an audience needs a clear conclusion, excessive technical detail may weaken the message; distinguish findings, evidence, and uncertainty",
      "Curiosity versus task goals: when an interesting question moves beyond the actual objective or available resources, revisit priorities and required deliverables",
    ],
    skills: [
      "Research design: define questions, methods, variables, and evidence standards",
      "Data analysis: organise and interpret information while recognising data limitations",
      "Critical reasoning: compare hypotheses and identify weak or incomplete arguments",
      "Scientific and professional communication: explain findings, evidence, limitations, and actions",
      "Modelling and problem definition: structure complex questions for investigation and testing",
    ],
    fields: [
      "Science and research: formulate questions, design investigations, and test evidence",
      "Data and analytics: use data to understand patterns and practical problems",
      "Technology and systems: investigate mechanisms, system behaviour, and technical faults",
      "Health and laboratory sciences: apply structured investigation, testing, and analysis",
      "Environmental and geospatial analysis: study environmental change and spatial patterns",
    ],
    roles: [
      "Research analyst: define questions, gather evidence, and develop findings",
      "Data analyst: organise data, identify patterns, and inform decisions",
      "Environmental scientist: investigate environmental questions and interpret data",
      "Geospatial analyst: analyse geographic information and spatial relationships",
      "Business intelligence analyst: investigate business metrics and performance patterns",
      "Research and development specialist: test hypotheses and evaluate technical approaches",
    ],
  },
  A: {
    motivations: "Artistic interests involve original ideas, artistic expression, imagination, design, storytelling, aesthetic exploration, and creative activities. Motivation may come from exploring possibilities, developing personal expression, and giving ideas, feelings, or experiences a distinctive form. These interests may appear in traditional art and non-commercial creation as well as design, media, technology, and other exploratory work.",
    workStyle: "This interest may favour exploring different forms of expression, developing alternative concepts, connecting ideas across domains, and refining work through creation, experimentation, and feedback. Creative activity may also require planning, technical practice, revision, and collaboration. Interest does not establish creative ability.",
    environment: "Work settings may be engaging when original thinking, multiple forms of expression, and reasonable experimentation are supported, with opportunities to develop work, exchange ideas, and receive feedback. Fit depends on the activity, autonomy, and support available; necessary standards do not automatically prevent creativity.",
    strengths: [
      "Original concepts: interest in exploring different ideas, perspectives, and forms",
      "Cross-domain connections: curiosity about relationships among experiences and materials",
      "Expressive exploration: interest in written, visual, sonic, performative, or other media",
      "Creative iteration: willingness to develop work through experiments, feedback, and revision",
    ],
    risks: [
      "Exploration versus completion: when possibilities keep expanding but delivery is required, define milestones, selection criteria, and scope",
      "Creative freedom versus necessary constraints: when technical, safety, collaboration, or audience requirements apply, distinguish unhelpful restrictions from useful standards",
      "Personal expression versus context of use: when work serves an audience or practical aim, use feedback to test clarity, suitability, and effect",
    ],
    skills: [
      "Creative ideation: develop original concepts, compare directions, and explain intentions",
      "Creative production: develop medium-specific techniques, materials, and workflows",
      "Storytelling and expression: communicate ideas and experiences through suitable structures and media",
      "Visual and multimedia communication: select forms that fit content and audience",
      "Concept development and iteration: refine work through sketches, prototypes, experiments, and feedback",
    ],
    fields: [
      "Arts and creative practice: visual, literary, sonic, performative, and other expression",
      "Design and creative industries: concept generation, visual design, and production",
      "Media and communications: storytelling, content creation, and multimedia expression",
      "Architecture and spatial design: spatial concepts, experience, and design exploration",
      "Digital products and interactive experiences: digital narratives, interaction, and experience design",
    ],
    roles: [
      "Visual artist: create and present original work through suitable media",
      "Content designer: organise information and develop effective expression",
      "Creative producer: coordinate concepts, production, and presentation",
      "Product or experience designer: explore user contexts and design interactions",
      "Writer or editor: develop written work, narrative structures, and expression",
      "Visual communication designer: communicate through imagery, typography, and visual systems",
    ],
  },
  S: {
    motivations: "Social interests involve activities that help others learn, develop, solve problems, or receive support. These may include education, guidance, knowledge sharing, service, collaboration, and improving understanding between people. Motivation may come from meaningful interaction and contributing to another person's development or a shared goal. Such interests do not require an outgoing or highly talkative personality.",
    workStyle: "This interest may favour understanding needs, explaining information, sharing knowledge, offering support, and solving problems collaboratively. Work may involve recognising different participants' goals and using clear communication and appropriate cooperation. Interest does not establish empathy, communication competence, or professional counselling ability.",
    environment: "Work settings may be engaging when respect, collaboration, support, and people's development are valued, with clear service goals, reasonable professional boundaries, and necessary support. Fit depends on the interaction tasks and working conditions rather than team size or frequency of social activity.",
    strengths: [
      "Supporting development: interest in helping others learn, understand problems, or access resources",
      "Communication and knowledge sharing: interest in explaining information and improving understanding",
      "Collaboration and coordination: willingness to contribute to shared goals and coordinated work",
      "Understanding service needs: attention to what support is appropriate for the actual situation",
    ],
    risks: [
      "Support versus professional boundaries: when needs exceed available time, responsibilities, or expertise, clarify limits and refer or coordinate appropriately",
      "Collaboration versus task priorities: when extensive communication affects delivery, clarify goals, responsibilities, and priorities",
      "Helping intentions versus outcomes: when support is ineffective, verify actual needs, seek feedback, and adapt the approach rather than simply increasing effort",
    ],
    skills: [
      "Listening and needs clarification: understand problems, context, and actual support requirements",
      "Communication and explanation: share information clearly and confirm mutual understanding",
      "Guidance and knowledge sharing: adapt explanations or instruction to the learner's goals and experience",
      "Collaboration and coordination: clarify responsibilities, navigate disagreements, and support shared work",
      "Professional boundaries and service evaluation: recognise limits, refer appropriately, and evaluate outcomes",
    ],
    fields: [
      "Education and learning support: teaching, training, guidance, and development",
      "Health and social services: health education, service coordination, and appropriate support",
      "Human resources and organisational development: staff learning, development, and collaboration",
      "Public and community services: public information, community support, and programme coordination",
      "Customer education and service support: explanations, customer training, and problem resolution",
    ],
    roles: [
      "Learning and training coordinator: organise learning activities and support programme delivery",
      "Education support specialist: assist with guidance, resources, and learning progress",
      "Human resources development specialist: support training, development, and feedback",
      "Community programme coordinator: understand needs and coordinate services and participants",
      "Customer training specialist: explain products or services and support their use",
      "Health education specialist: provide educational support within appropriate qualifications and responsibilities",
    ],
  },
  E: {
    motivations: "Enterprising interests involve influencing others, advancing ideas, gaining support, coordinating resources, participating in decisions, and pursuing goals. Motivation may come from proposing directions, communicating value, organising action, and turning ideas into observable progress. These interests may appear in business, entrepreneurship, project leadership, organisational management, public affairs, and other activities involving influence and coordination. They do not establish extroversion or leadership ability.",
    workStyle: "This interest may favour proposing goals or plans, communicating persuasively, negotiating, and coordinating people toward action. Decision-related activities may involve evaluating opportunities, comparing options, and taking appropriate responsibility for progress. Interest does not establish sales, negotiation, commercial judgement, or people-management competence.",
    environment: "Work settings may be engaging when people can propose ideas, influence direction, coordinate resources, advance goals, and observe outcomes. Clear responsibilities, appropriate decision authority, reliable information, and effective collaboration can support this interest. Fit depends on daily tasks rather than managerial titles or entrepreneurial status.",
    strengths: [
      "Goal advancement: interest in organising action and monitoring progress toward objectives",
      "Influence and persuasion: interest in presenting viewpoints, explaining value, and gaining support",
      "Resource and people coordination: willingness to connect participants and resources for shared tasks",
      "Opportunity and decision exploration: interest in comparing options and advancing practical choices",
    ],
    risks: [
      "Goal advancement versus decision validation: when action requires evidence, risk assessment, or trade-offs, clarify decision criteria and test key assumptions",
      "Influence goals versus stakeholder needs: when interests, authority, or priorities differ, seek feedback, respect boundaries, and develop workable agreements",
      "Short-term results versus long-term impact: when immediate targets may affect quality, trust, or lasting value, evaluate downstream costs and consequences",
    ],
    skills: [
      "Communication and persuasion: explain goals, value, reasoning, and supporting evidence",
      "Negotiation and interest alignment: understand different needs and build actionable agreements",
      "Leadership and team coordination: clarify tasks, responsibilities, feedback, and collaboration",
      "Business and strategic judgement: evaluate opportunities, resources, competition, risks, and long-term effects",
      "Project and goal management: plan execution, coordinate delivery, track outcomes, and adapt",
    ],
    fields: [
      "Entrepreneurship and business development: identify opportunities and advance business plans",
      "Business growth and client relationships: communicate value, build partnerships, and pursue objectives",
      "Marketing and brand development: understand needs, plan communication, and coordinate campaigns",
      "Project and organisational management: align people, resources, responsibilities, and delivery",
      "Public affairs and partnership development: engage stakeholders and advance shared initiatives",
    ],
    roles: [
      "Business development specialist: investigate partnerships and advance proposals",
      "Entrepreneurial project lead: test opportunities, coordinate resources, and implement plans",
      "Marketing manager: set objectives, coordinate activities, and evaluate outcomes",
      "Project manager: organise tasks, coordinate stakeholders, and deliver objectives",
      "Partnership manager: develop relationships, align interests, and pursue shared goals",
      "Public affairs coordinator: engage stakeholders and coordinate organisational initiatives",
    ],
  },
  C: {
    motivations: "Conventional interests involve organising, classifying, checking, and managing information, data, records, and workflows. Motivation may come from establishing clear structures, using appropriate procedures, maintaining accuracy, and making complex activities manageable, traceable, and verifiable. These interests may appear in data governance, information systems, operations support, and quality management, not only administrative or clerical work.",
    workStyle: "This interest may favour organising information, checking records, maintaining data consistency, and using checklists, templates, systems, or review processes to reduce omissions. It may also involve clarifying steps, coordinating handovers, and improving workflows. Such preferences do not exclude innovation, independent judgement, or complex problem-solving.",
    environment: "Work settings may be engaging when task expectations are clear, information and processes are organised, and results can be checked and traced. Reliable systems, defined responsibilities, appropriate standards, and effective handovers can support this interest. Fit depends on actual information and process activities rather than whether work is repetitive or simple.",
    strengths: [
      "Information organisation: interest in structuring information and records for effective use",
      "Accuracy and verification: attention to consistency, completeness, and discrepancies",
      "Process coordination: interest in task steps, responsibilities, and handovers",
      "Records and improvement: willingness to maintain reliable records and refine procedures",
    ],
    risks: [
      "Established processes versus changing conditions: when business or technical requirements change, review whether existing procedures remain suitable and improve them within authorised limits",
      "Detailed checking versus overall priorities: when time or resources are limited, adjust review depth according to error impact, task importance, and acceptance standards",
      "Following procedures versus independent judgement: when rules do not cover exceptions or requirements conflict, document issues, clarify the purpose of the rules, and escalate appropriately",
    ],
    skills: [
      "Data and information management: collect, classify, maintain, and retrieve accurate information",
      "Records and document management: maintain clear, complete, and traceable records",
      "Process and operations coordination: understand workflows, responsibilities, handovers, and progress",
      "Quality checks and discrepancy detection: verify results against standards and document exceptions",
      "Digital tools and process improvement: use spreadsheets, business systems, or appropriate automation to improve reliability",
    ],
    fields: [
      "Finance and accounting operations: financial records, reconciliation, and information accuracy",
      "Data and information management: information maintenance, classification, and data quality",
      "Administration and business operations: documents, scheduling, records, and coordination",
      "Quality and compliance support: standards checks, quality records, and issue tracking",
      "Supply chain and logistics coordination: orders, inventory records, deliveries, and workflows",
    ],
    roles: [
      "Financial operations specialist: organise financial data, reconcile records, and follow up processes",
      "Data management specialist: maintain data, verify consistency, and support quality",
      "Administrative operations coordinator: organise schedules, documents, and workflows",
      "Quality control specialist: check results against standards and follow up exceptions",
      "Supply chain coordinator: manage order, inventory, and delivery information",
      "Business process specialist: maintain process documentation and support improvements",
    ],
  },
};
