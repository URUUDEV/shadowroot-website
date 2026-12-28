import commercialCatalogue from '../commercial/catalogue.json' with {type:'json'};

export const membershipFee=commercialCatalogue.packages.find(item=>item.id==='academy-membership').minMinor/100;
export const academyPolicy={audience:'Adults 18+ · Beginners and small-business teams',delivery:'Hybrid online and in-person learning is planned. Locations, timetable, instructors and support remain to be confirmed.',offer:'Starting membership offer; benefits and course inclusion are still being defined.',status:'Course outlines in planning · Interest registration only'};

// Proposed curriculum, not a timetable, enrolment entitlement or qualification.
export const academyCourses=[
 {id:'digital-essentials',name:'Digital Essentials for Work',stage:'entry',topic:'business',weeks:4,level:'Start with the essentials',service:'A foundation for every service',services:['consulting-creative'],
  outcome:'Organise everyday digital work with files, email, documents, spreadsheets and safer account habits.',
  project:'Create a tidy digital workspace, a simple business budget and an account-safety checklist using sample information.',
  preparation:'No prior technical experience is assumed in this proposed outline. Tell us which everyday tasks feel unfamiliar.',
  equipment:'Suggested: access to a computer for practice, an email account and internet connectivity.',
  modules:[['A useful digital workspace','Organise files, folders and simple backups.'],['Communicate clearly','Practise useful email, documents and online collaboration.'],['Work with numbers','Build a small sample budget and check basic spreadsheet formulas.'],['Safer everyday habits','Practise account protection and recognising suspicious messages.']]},
 {id:'web-foundations',name:'Web Builder Foundations',stage:'entry',topic:'build',weeks:8,level:'Build your first website',service:'Software Engineering',services:['software-engineering','cloud-infrastructure','cybersecurity'],
  outcome:'Create a responsive business page, practise accessible forms and explain the work with Git history and a README.',
  project:'Build a responsive website for a fictional local business, with clear content, an accessible enquiry form and a documented handover.',
  preparation:'Comfort with files and a web browser is useful. Digital Essentials is a possible starting point.',
  equipment:'Suggested: a computer, internet access and a code editor. Hosting or third-party account costs are not confirmed as included.',
  modules:[['Structure the content','Plan a small business page and write meaningful HTML.'],['Make it readable','Practise responsive layout, typography and accessible controls.'],['Add useful interaction','Build a small interaction and handle basic validation states.'],['Explain and share the work','Use Git, document decisions and prepare a deployment checklist.']]},
 {id:'automation-ai',name:'Automation & Responsible AI',stage:'entry',topic:'business',weeks:4,level:'Make everyday work flow',service:'AI & Automation',services:['ai-automation'],
  outcome:'Map a repetitive task and prototype an automation with sample data, validation and human approval.',
  project:'Design a sample enquiry-to-task workflow with a human approval step, failure handling and a recovery checklist.',
  preparation:'Comfort with documents or basic spreadsheets and describing a work process is useful.',
  equipment:'Suggested: a computer and internet. AI/provider accounts, credits and any associated costs are separate considerations.',
  modules:[['Choose a useful task','Map the current workflow and decide what should stay under human control.'],['Handle information carefully','Use fictional data and define inputs, outputs and checks.'],['Prototype the flow','Practise a small automation and review AI-assisted output.'],['Plan for failure','Add approval, exception handling and a clear handover.']]},
 {id:'secure-builder-foundations',name:'Secure Builder Foundations',stage:'planned',topic:'build',weeks:8,services:['software-engineering','cybersecurity'],
  outcome:'Connect software development, responsible AI-assisted coding and security-aware thinking through one guided project.',
  project:'Plan and build a fictional TaskHub application, with clear requirements, access rules, tests and handover notes.',
  preparation:'Web Builder Foundations or comparable practice is recommended for this draft next-step outline.',
  equipment:'Suggested: a computer, code editor and practice repository. Final tools and delivery arrangements remain unconfirmed.',
  modules:[['Foundations that matter','Understand project structure, development tools and maintainable habits.'],['Build something useful','Develop the TaskHub sample against clear requirements.'],['Use AI with judgement','Review assisted changes and keep decisions accountable.'],['Think beyond the demo','Practise access checks, testing, documentation and deployment planning.']]},
 {id:'cloud-networking',name:'Cloud & Networking Foundations',stage:'planned',topic:'systems',services:['cloud-infrastructure'],
  outcome:'Understand how a small organisation connects its devices and services, then document a practical infrastructure plan.',
  project:'Prepare a fictional small-office network diagram, service inventory and backup/recovery checklist.',
  preparation:'Everyday computer confidence is useful. Earlier networking or cloud experience is not assumed in this outline.',
  equipment:'Suggested: a computer and an isolated practice environment. Cloud accounts or lab costs require separate confirmation.',
  modules:[['See the system','Identify devices, connections and the purpose of common services.'],['Plan the connections','Document a small network and basic troubleshooting steps.'],['Explore cloud deployment','Map a sample service to hosting, access and configuration needs.'],['Prepare for recovery','Create a backup, update and recovery checklist.']]},
 {id:'security-first-engineering',name:'Security-first Engineering',stage:'planned',topic:'systems',services:['cybersecurity','software-engineering'],
  outcome:'Turn security and privacy requirements into practical checks for a sample software project.',
  project:'Create a security requirements pack and verification checklist for a fictional business application.',
  preparation:'Web foundations or experience reading a simple application is recommended. This is a defensive learning outline.',
  equipment:'Suggested: a computer and an isolated sample application. No live customer systems or confidential records are needed.',
  modules:[['Define the boundaries','Identify information, users, permissions and likely misuse cases.'],['Handle data deliberately','Practise validation, access checks and careful logging.'],['Verify the controls','Review sample workflows and document functional/security checks.'],['Prepare a useful handover','Explain limitations, update responsibilities and recovery steps.']]},
 {id:'design-digital-business',name:'Design & Digital Business',stage:'planned',topic:'build',services:['consulting-creative'],
  outcome:'Shape a clear customer journey and a readable interface around a real business goal.',
  project:'Prepare a small business service-page prototype and a concise content/handover guide.',
  preparation:'No coding experience is assumed in this proposed outline. Bring a fictional business idea to explore.',
  equipment:'Suggested: a computer for prototype work. Final design tools and any account costs will be confirmed.',
  modules:[['Start with the customer','Describe a goal, a customer need and a useful next action.'],['Make the information clear','Practise content structure, typography and readable layouts.'],['Prototype the journey','Create a small accessible interface and review it with feedback.'],['Connect design to delivery','Document content, assets and a practical implementation brief.']]},
 {id:'ecommerce-business-operations',name:'E-commerce & Business Operations',stage:'planned',topic:'business',services:['software-engineering','consulting-creative'],
  outcome:'Understand how product information, orders, stock and customer communication fit together in a small online business.',
  project:'Plan a fictional shop catalogue and an order-to-delivery workflow using sample orders and payment states.',
  preparation:'Basic digital and spreadsheet confidence is useful. A live shop or real payment account is not required for the outline.',
  equipment:'Suggested: a computer and sample product information. Any future platform or payment-provider costs are not included by default.',
  modules:[['Describe the products','Organise a useful catalogue with clear customer information.'],['Follow an order','Map order, stock and delivery states.'],['Plan payment handling','Distinguish payment requests from verified receipts using sample states.'],['Care for the customer','Prepare communication, returns and information-handling checklists.']]},
 {id:'business-data-spreadsheets',name:'Business Data & Spreadsheets',stage:'planned',topic:'business',services:['consulting-creative','ai-automation'],
  outcome:'Organise sample business information into a workbook that can be checked, explained and maintained.',
  project:'Create a fictional stock and cash-flow workbook with validation, a useful chart and a short decision note.',
  preparation:'Everyday computer confidence is recommended. Digital Essentials can provide a useful foundation.',
  equipment:'Suggested: a computer and a spreadsheet tool. Final software choices and licensing arrangements remain unconfirmed.',
  modules:[['Start with tidy information','Define columns, units and consistent sample records.'],['Check the calculations','Practise formulas, validation and clear assumptions.'],['Show what matters','Choose a simple chart or summary for a business question.'],['Make it maintainable','Add a checking routine, access guidance and handover notes.']]},
 {id:'git-team-development',name:'Git & Team Development',stage:'planned',topic:'build',services:['software-engineering'],
  outcome:'Collaborate on a small sample project with understandable changes, review notes and documentation.',
  project:'Prepare a fictional team repository with a README, a small change proposal and a review/handover checklist.',
  preparation:'Basic file handling is useful. A small code or documentation project provides practice material.',
  equipment:'Suggested: a computer, Git and a practice repository. Do not use private client code or credentials in public exercises.',
  modules:[['Explain the repository','Organise the project and write a useful README.'],['Make a clear change','Practise commits and branches with a small sample task.'],['Review together','Describe a change request, feedback and checks.'],['Leave a good handover','Record decisions, open work and recovery steps.']]},
];

export const academyPilot=academyCourses.filter(course=>course.stage==='entry').map(course=>({...course,fee:membershipFee}));
export const plannedCourses=academyCourses.filter(course=>course.stage==='planned');
export const pathwayServices=Object.fromEntries(academyCourses.map(course=>[course.id,course.services]));
export const serviceNames={'consulting-creative':'Design & digital business','software-engineering':'Software engineering','cloud-infrastructure':'Cloud & infrastructure','cybersecurity':'Security-aware planning','ai-automation':'AI & automation'};
export const academyResources=[
 {title:'Web Development for Beginners',topic:'web',owner:'Microsoft',url:'https://github.com/microsoft/Web-Dev-For-Beginners',note:'Explore web fundamentals with a practical project approach.'},
 {title:'Introduction to GitHub',topic:'web',owner:'GitHub Skills',url:'https://github.com/skills/introduction-to-github',note:'Practise repositories, branches and collaboration.'},
 {title:'Generative AI for Beginners',topic:'ai',owner:'Microsoft',url:'https://github.com/microsoft/generative-ai-for-beginners',note:'Explore AI concepts and responsible application design. Provider costs may apply.'},
 {title:'OWASP Top 10',topic:'security',owner:'OWASP',url:'https://github.com/OWASP/Top10',note:'Understand common application risks and security-aware design.'},
];
