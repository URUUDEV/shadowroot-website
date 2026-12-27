// Public presentation rules only. No learner profiling or enrolment decisions.
export const learningGoals = [
  {id:'everyday',label:'Feel confident with everyday digital work',course:'digital-essentials',reason:'Begin with files, email, spreadsheets and safer account habits.'},
  {id:'website',label:'Build a website for a small business',course:'web-foundations',reason:'Practise a responsive business page, accessible forms and Git.'},
  {id:'workflow',label:'Save time with automation and responsible AI',course:'automation-ai',reason:'Start with one repetitive task, sample data and human approval.'},
];

export function recommendPathway(goal){return learningGoals.find(item=>item.id===goal)||null;}

export function matchesResource(resource,topic='all',query=''){
  const terms=String(query).trim().toLocaleLowerCase('en').split(/\s+/).filter(Boolean);
  const haystack=[resource.title,resource.owner,resource.note,resource.topic].join(' ').toLocaleLowerCase('en');
  return (topic==='all'||resource.topic===topic)&&terms.every(term=>haystack.includes(term));
}
