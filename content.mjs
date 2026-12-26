// Source content stays separate from presentation. Only explicitly selected
// public fields are emitted to the browser by scripts/build.mjs.
export const company = {
  name: 'Shadowroot Security Technology', location: 'Zambia',
  email: 'shadowrootsec@gmail.com', whatsapp: '260979501830', phone: '+260 979 501 830',
  tagline: 'Engineering trust into technology.',
  source: 'Owner-supplied business brief and contact confirmation',
  reviewed: '2026-12-07', legalStatus: 'pre-incorporation',
};

export const services = [
  {
    id: 'software-engineering', name: 'Software Engineering', short: 'Software that fits.',
    headline: 'Software built around <em>your business.</em>',
    description: 'Websites, applications and digital platforms shaped around practical business needs. Clear experiences on the surface. Considered engineering underneath.',
    image: 'engineering-systems.webp', icon: 'development', eyebrow: 'DESIGN + ENGINEERING',
    goal: 'Build a website or application', recommendation: 'Bring your business online or build a tool around the way you work. Start with a clear scope, a useful customer journey and an agreed delivery plan.',
    offerings: ['Website design & development', 'Corporate websites', 'Web & mobile applications', 'E-commerce applications', 'Business management tools', 'SaaS product development', 'Software integrations', 'Application improvements & maintenance'],
    outcomes: [
      ['A clearer digital presence', 'A website that explains what you do, feels like your brand and makes the next step easy.'],
      ['Tools that fit the work', 'Business software scoped around your workflows, users and information.'],
      ['A practical handover', 'Agreed source, account, documentation and maintenance arrangements from the beginning.'],
    ],
    scope: 'We begin with the users, requirements and existing systems. The proposal defines deliverables, dependencies, acceptance criteria and ownership. Hosting, external licences and ongoing support are identified separately.',
    faq: [['Can you work with an existing website?', 'Yes. We first review its goals, technology, access and limitations, then agree which parts to keep, improve or replace.'], ['Do you offer fixed packages?', 'We quote against an agreed scope. This keeps the price connected to the actual work and makes third-party or recurring costs clear.']],
    eligibility: 'project-scoped', public: true,
  },
  {
    id: 'cybersecurity', name: 'Cybersecurity', short: 'Trust, by design.',
    headline: 'Security starts <em>before deployment.</em>',
    description: 'Security considerations belong in the way software is planned, built and maintained. Start a conversation about your needs and the appropriate, authorized scope.',
    image: 'security-boundaries.webp', icon: 'security', eyebrow: 'RESPONSIBLE ENGINEERING',
    goal: 'Understand business security needs', recommendation: 'Discuss your systems and concerns so we can identify an appropriate next step. Assessments start at ZMW 1,000 and managed cybersecurity at ZMW 750 per month, within an agreed authorised scope.',
    offerings: ['Security requirements in software projects', 'Careful access & permissions design', 'Privacy-conscious application planning', 'Secure handover considerations', 'Cybersecurity assessments from ZMW 1,000', 'Managed cybersecurity from ZMW 750 / month'],
    outcomes: [
      ['Start with the requirements', 'Discuss sensitive information, access needs and the boundaries of the project.'],
      ['Keep actions accountable', 'Document who can approve changes and what systems are within the agreed scope.'],
      ['Be clear about availability', 'An enquiry is a scope discussion. It does not authorize scanning, testing or access to any system.'],
    ],
    scope: 'Availability depends on the scope and any applicable licensing, authorization, competence and operational requirements. Assessments and managed cybersecurity require written scope, system-owner authorisation and agreed delivery/coverage responsibilities. An enquiry does not start monitoring or authorise testing.',
    faq: [['Can I request a scan from this website?', 'No. This website provides no scanning tools. Any active testing requires an eligible provider, explicit written authorization and a defined scope.'], ['Does an enquiry authorize a security engagement?', 'No. We first discuss the need, applicable requirements and whether the work can be offered. A separate agreement and approvals would be required.']],
    eligibility: 'authorised-scope', regulatedServicesAvailable: false, public: true,
  },
  {
    id: 'ai-automation', name: 'AI & Automation', short: 'Make work flow.',
    headline: 'Intelligent systems.<br><em>Accountable decisions.</em>',
    description: 'Connect information, reduce repetitive steps and give your team more room to focus. Useful automation keeps people in control.',
    image: 'controlled-intelligence.webp', icon: 'automation', eyebrow: 'WORKFLOWS + INTELLIGENCE',
    goal: 'Automate repetitive work', recommendation: 'Map the steps that take time, identify the right connections and decide where human review belongs. Begin with one useful, testable workflow.',
    offerings: ['Workflow mapping & automation', 'AI business assistants', 'Enquiry handling workflows', 'Document & knowledge workflows', 'Reporting automation', 'Email workflow integration', 'App & software integrations', 'Human approval systems'],
    outcomes: [
      ['A more useful flow', 'Find repeated handoffs and connect approved tools around the work that matters.'],
      ['Bounded assistance', 'Define what the system can access, what it may do and when a person must approve.'],
      ['A measured rollout', 'Test against real scenarios, explain limitations and agree how to pause or recover a workflow.'],
    ],
    scope: 'We agree permitted actions, information handling, dependencies, review points and acceptance tests. AI output can be inaccurate; the people responsible for the business keep control of consequential decisions.',
    faq: [['Do we need AI for every automation?', 'No. Many workflows work best with straightforward rules and integrations. We choose the simplest suitable approach.'], ['Can an assistant act without review?', 'Only within an explicitly agreed scope. Sensitive actions and binding decisions need appropriate approval and oversight.']],
    eligibility: 'project-scoped', public: true,
  },
  {
    id: 'cloud-infrastructure', name: 'Cloud & Infrastructure', short: 'A stronger foundation.',
    headline: 'The foundation behind<br><em>your digital business.</em>',
    description: 'Bring domains, hosting, business email and technical care into a practical plan, with clear ownership, responsibilities and renewal terms.',
    image: 'cloud-foundations.svg', icon: 'hosting', eyebrow: 'HOSTING + EMAIL + OPERATIONS',
    goal: 'Set up hosting, a domain or email', recommendation: 'Build a clear picture of your domain, hosting, email and support needs. We can then agree the setup, third-party costs and ongoing responsibilities.',
    offerings: ['Domain & renewal management', 'DNS configuration', 'Business email setup', 'Website hosting management', 'Cloud deployment', 'SSL configuration', 'Technical maintenance', 'Migration & backup planning'],
    outcomes: [
      ['Connected essentials', 'A domain, website and business email configuration planned together.'],
      ['Clear responsibilities', 'Know what the hosting provider supplies and what maintenance or support covers.'],
      ['A considered exit', 'Agree account ownership, access, renewal and transfer arrangements from the start.'],
    ],
    scope: 'Hosting, maintenance, warranty and support are distinct services. Resource limits, backup responsibilities, provider dependencies, term and recurring costs are agreed in the proposal. Universal uptime or unlimited usage is not promised.',
    faq: [['Is business email included with hosting?', 'Only if it is explicitly included in the selected plan. Mailboxes and third-party licence costs are scoped separately when needed.'], ['Who owns the domain?', 'Ownership, administrative access and transfer arrangements are recorded in the project agreement. Client-owned domains and data should remain clearly identified.']],
    eligibility: 'project-scoped', public: true,
  },
  {
    id: 'consulting-creative', name: 'Consulting & Creative', short: 'Clarity, then direction.',
    headline: 'Technology decisions.<br><em>Real business objectives.</em>',
    description: 'Turn a broad idea into a clear next step. Bring business thinking, user experience and visual design into the same conversation.',
    image: 'strategy-pathways.svg', icon: 'development', eyebrow: 'STRATEGY + DESIGN',
    goal: 'Plan a technology or design direction', recommendation: 'Start with your business objective, current challenges and audience. Build a practical roadmap before committing to the technology.',
    offerings: ['Technology consulting', 'Digital transformation planning', 'Business process analysis', 'Implementation roadmaps', 'UI & UX design', 'Graphic design', 'Digital branding', 'Digital experience direction'],
    outcomes: [
      ['The right problem', 'Understand the people, business goals and constraints behind the request.'],
      ['A coherent experience', 'Connect brand expression, content and usability rather than treating each in isolation.'],
      ['A useful next step', 'An agreed brief, direction or roadmap that helps you make a considered decision.'],
    ],
    scope: 'The engagement defines the research, workshops, design deliverables and revision rounds. Any implementation, content creation, printing or third-party purchases are agreed separately.',
    faq: [['Can you help before I know what to build?', 'Yes. A discovery or consulting conversation can help translate the business need into a practical brief.'], ['Can you design without developing?', 'Yes. We can discuss a design-focused scope with clear deliverables and handover requirements.']],
    eligibility: 'project-scoped', public: true,
  },
];

export const products = [
  {id:'virtual-ink',name:'Virtual Ink',category:'DESIGN + PRINT PLATFORM',status:'In development',image:'virtual-ink-experience.webp',headline:'From a design idea<br>to <em>something tangible.</em>',description:'A Shadowroot product in development exploring a connected design, print and order experience.',detail:'A visual direction for a connected print experience: from choosing a product and placing artwork to reviewing orders and following delivery. The product is in development; these screens illustrate the intended journey.',directions:['Choose and personalise a product','Preview artwork and text placement','Review a design and order details','Follow a connected order journey'],boundary:'The product is not open for purchases through this site. Interface prices and delivery dates are illustrative; confirmed availability, pricing and order arrangements will be announced separately.',source:'Owner-confirmed Shadowroot product in development; supplied product visuals',verified:'identity-and-development-status'},
  {id:'uruu-os',name:'URUU OS',category:'MULTI-TENANT BUSINESS PLATFORM',status:'In development',image:'engineering-systems.webp',headline:'One workspace.<br><em>Many businesses.</em>',description:'A business platform direction connecting sales, stock, customer records and service operations across independent organisations.',detail:'Previously developed under the Dube Man name, URUU OS brings business workflows into an organisation-scoped workspace. Local source explores inventory, sales, customers, printing and internet-café operations. Current access and module availability are confirmed with the product team.',directions:['Organisation-scoped workspaces','Sales and inventory workflows','Customer and service operations','Shared operational visibility'],boundary:'This is a product in development. A showcase does not establish production readiness, operational coverage or verified tenant-isolation guarantees. Access and available modules are confirmed separately.',source:'Owner-confirmed URUU OS identity and uruu.enterprises address; named local Dube Man sources',verified:'owner-confirmed-product-direction'},
  {id:'site-guard-ai',name:'Site Guard AI',category:'SECURITY TECHNOLOGY',status:'Research & development',image:'security-boundaries.webp',headline:'Explore a more<br><em>considered defence.</em>',description:'A security technology project exploring intelligent approaches to website security.',detail:'A research and development direction exploring ways to make website security information more useful for human review. Available features and usage requirements will be set out as the product scope develops.',directions:['Website security research','Clear information for human review','Defined assessment boundaries','Responsible product development'],boundary:'This is not a public scanning service or a promise of production protection. No automated testing, exhaustive detection or regulatory approval is represented here.',source:'Owner-supplied business brief; functionality awaiting review',verified:'reported-project-direction'},
  {id:'shadowroot-os',name:'Shadowroot OS',category:'INTERNAL OPERATING PLATFORM',status:'Foundation stage',image:'controlled-intelligence.webp',headline:'A connected office.<br><em>Human accountability.</em>',description:'An internal platform direction for coordinating people, projects, documentation and AI-assisted operations.',detail:'Shadowroot OS is being shaped as a secure digital office. The planned direction brings together client relationships, engineering, approvals and operational information without exposing internal systems through the public website.',directions:['Projects & client relationships','Documents & approval workflows','Engineering coordination','Bounded AI-assisted operations'],boundary:'Website enquiries are received in Shadowroot OS for team review through a signed server-side connection. The wider platform areas described here remain in development. There is no public client portal.',source:'Owner-supplied business brief',verified:'foundation-stage-direction'},
];

export const academy = {
  name:'Secure Builder Foundations',status:'Programme in planning',format:'Online',duration:'Proposed eight weeks',capacity:'Small pilot cohort',
  description:'Practical software development, responsible AI-assisted coding and security-first thinking, brought together through a guided project.',
  modules:[['Foundations that matter','Understand the web, development tools, project structure and the habits that make code easier to work with.'],['Build something useful','Explore full-stack development through a practical TaskHub project, with clear requirements and useful feedback.'],['Use AI with judgement','Practise AI-assisted coding while checking output, understanding changes and keeping decisions accountable.'],['Think beyond the demo','Explore security fundamentals, testing, documentation, deployment and a considered handover.']],
  availability:'Register interest. Dates, fee basis, prerequisites and instructor details will be confirmed before applications or payment open.',
  source:'Owner-supplied programme direction; schedule and fees unconfirmed',
};

export const engagements = ['Kiss Condoms','Evaregi Buildings','Prosperity Agencies'];

export const process = [
  ['Discover','Understand the business, people, existing systems and the problem worth solving.'],
  ['Define the scope','Agree requirements, deliverables, dependencies, ownership and acceptance criteria.'],
  ['Design','Shape a clear, accessible experience before committing the details to code.'],
  ['Build','Implement the agreed solution with maintainability and documentation in mind.'],
  ['Review and test','Check functionality and security considerations; document known limitations.'],
  ['Technical review','Arrange a suitable review of the implementation and resolve material findings.'],
  ['Client acceptance','Review the agreed deliverables together and record acceptance or remaining work.'],
  ['Authorize launch','Confirm deployment permission and the release plan before going live.'],
  ['Hand over','Provide the agreed documentation, account arrangements and operational essentials.'],
  ['Care and improve','Maintain and improve the work within the agreed support scope.'],
];

export const trust = [
  ['Security throughout','Consider access, privacy and security requirements during planning, development and handover.'],
  ['Human responsibility','AI can assist the work. People remain accountable for decisions, approvals and delivery.'],
  ['Clear ownership','Discuss client materials, project-specific deliverables, reusable components and third-party licences in the agreement.'],
  ['Useful verification','Agree acceptance criteria, test the important journeys and document limitations rather than promising perfection.'],
  ['Confidentiality with care','Limit access to what the engagement needs and agree how client information will be handled.'],
  ['Straightforward commercials','Define scope, fees, dependencies and recurring costs before making commitments.'],
];

export const contentPolicy = {source:'Owner brief, governance drafts, owner confirmations and supplied assets',reviewed:'2026-12-07',claims:'Conservative public descriptions; no inferred certification or implementation',engagementPermission:'Names only, explicitly confirmed by owner',founderPortrait:'Not published pending identity and caption confirmation',academyPayments:false,serverSubmission:false,analytics:false};
