// Teaching content adapted from the owner's Academy source, not an admissions rule.
export const rootTeaching={
 name:'ROOT',
 summary:'Recognize the problem, observe how it works, operate with care, then test and transfer what you learn.',
 steps:[
  {letter:'R',name:'Recognize',description:'Find a real problem.',prompt:'Who needs help, what is the problem and what would a useful result look like?'},
  {letter:'O',name:'Observe',description:'Understand how the system works.',prompt:'Follow the information, tools and people involved before choosing an approach.'},
  {letter:'O',name:'Operate',description:'Build and apply security.',prompt:'Practise a small solution with sample data, appropriate access and responsible AI use.'},
  {letter:'T',name:'Test & Transfer',description:'Check your work and reuse the idea.',prompt:'Check the result, explain its limits and apply the idea to a different problem.'},
 ],
 missions:[
  {id:'recognize',stage:'Recognize',title:'Find the real problem',description:'Identify the fictional coding club, its problem and what success looks like.'},
  {id:'observe',stage:'Observe',title:'How the web works',description:'Follow a request between a browser, backend and database.'},
  {id:'operate',stage:'Operate',title:'Build the first page',description:'Create HTML headings, a task list, input and button; preview the result.'},
  {id:'secure',stage:'Operate · Security',title:'Protect the user',description:'Choose fictional data, appropriate access and safe AI practices.'},
  {id:'test',stage:'Test',title:'Test and debug',description:'Check the page and distinguish an HTML interface from working storage.'},
  {id:'transfer',stage:'Transfer',title:'Apply the idea elsewhere',description:'Use the same ideas to sketch a fictional book-lending system.'},
 ],
 source:{repository:'URUUDEV/shadowroot-academy',commit:'9c199f396d8de8b6d63fdbb8fd1015c2187f8921',files:['app/page.tsx','lib/curriculum.ts']},
};
