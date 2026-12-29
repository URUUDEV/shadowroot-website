// Editorial practice prompts for the public preview; no grading or learner records.
export const rootPractice={
 recognize:{
  example:'The fictional coding club keeps task notes in several chats. Members cannot tell which tasks still need attention.',
  question:'What is the most useful starting point?',
  options:[
   {id:'need',label:'Understand who needs task visibility and what success means.',feedback:'Start with the people and the problem. A useful result could be a clear task list with an understandable status.'},
   {id:'features',label:'Choose as many features as possible.',feedback:'More features can make a small problem harder to solve. First describe the people, the problem and one useful result.'},
   {id:'tools',label:'Pick a tool before speaking to the club.',feedback:'A tool is a means to an outcome. Understand the club’s task problem before deciding what to use.'},
  ],notePrompt:'In your own words, what should become easier for this fictional club?',
 },
 observe:{
  example:'A browser sends a request. The server checks the request and permissions, then reads or writes the records it is allowed to access.',
  question:'Where should permission to read a private task be checked?',
  options:[
   {id:'style',label:'In the colours and layout of the page.',feedback:'Presentation cannot enforce access to records. The server must check permission for each protected request.'},
   {id:'server',label:'On the server when the protected request is handled.',feedback:'The server checks who is making the request and which records they may access. Hiding a control in the browser is not an access check.'},
   {id:'label',label:'In a note asking visitors to be careful.',feedback:'Clear wording helps people, but it cannot enforce record permissions. A protected request needs a server-side access check.'},
  ],notePrompt:'Describe the journey from a browser request to a permitted record.',
 },
 operate:{
  example:'This static HTML sketch describes an interface. It does not save tasks or connect to a database.',
  code:'<h1>Club tasks</h1>\n<ul><li>Prepare a welcome session</li></ul>\n<label for="task">New task</label>\n<input id="task" type="text">\n<button type="button">Add task</button>',
  question:'What does this sample demonstrate?',
  options:[
   {id:'storage',label:'A task system with permanent storage.',feedback:'The sample is only markup. Saving tasks needs behavior and an appropriate storage design; an input and button do not provide it by themselves.'},
   {id:'account',label:'A working sign-in and private account.',feedback:'No identity or permission handling is present in this sketch. It shows a heading, task list and labelled input.'},
   {id:'interface',label:'The structure of a small task interface.',feedback:'The heading, list, labelled input and button describe the page. You would still need to define and test what the controls actually do.'},
  ],notePrompt:'What should happen when someone presses Add task, and what is still missing?',
 },
 secure:{
  example:'You are preparing a learning project and may ask an AI tool for help explaining an error.',
  question:'Which material is suitable for this public practice?',
  options:[
   {id:'customer',label:'An export of real customer records.',feedback:'Use fictional records for the exercise. A public learning project does not need customer information.'},
   {id:'sample',label:'Fictional tasks and an explanation with secrets removed.',feedback:'Sample data keeps the exercise useful. Review assisted suggestions and keep passwords, credentials and private records out of prompts and repositories.'},
   {id:'password',label:'A password so the tool can try the account.',feedback:'Do not share passwords in a learning prompt. Explain the problem using a small example with sensitive details removed.'},
  ],notePrompt:'List two things you would keep out of this learning project.',
 },
 test:{
  example:'The Add task button looks complete, but nobody has checked its behavior or tried using the page with a keyboard.',
  question:'Which check would tell you more about the result?',
  options:[
   {id:'looks',label:'Check only whether the button looks attractive.',feedback:'Appearance is one part of the result. Also check behavior, labels, keyboard use and what happens to entered information.'},
   {id:'assume',label:'Assume the input means tasks are saved.',feedback:'An input does not establish storage. Test the intended behavior and explain which parts are still a static sketch.'},
   {id:'behavior',label:'Try the intended action and explain what works and what is missing.',feedback:'Compare the result with the intended behavior. Check keyboard access, labels and failure cases, and distinguish the sketch from a working task system.'},
  ],notePrompt:'Write one behavior to check and one limitation to explain.',
 },
 transfer:{
  example:'A fictional book club wants to know which books are available and which have been borrowed.',
  question:'How could you transfer what you learned?',
  options:[
   {id:'adapt',label:'Revisit the users, records and actions for book lending.',feedback:'Keep the method and adapt the problem. A book, a borrower and a return are different from a task, so check the information, permissions and actions again.'},
   {id:'rename',label:'Rename TaskHub without reviewing the workflow.',feedback:'A familiar interface can help, but a different problem needs fresh observation. Book lending has its own records, actions and access needs.'},
   {id:'copy',label:'Copy the sample and call the new system finished.',feedback:'A sample is a starting point. Recognize the new problem, observe the workflow, operate with care, then test the adapted idea.'},
  ],notePrompt:'What would you reuse, and what would you need to rethink for a book club?',
 },
};

export function rootPracticeFeedback(missionId,optionId){
 if(!Object.hasOwn(rootPractice,missionId))return null;
 return rootPractice[missionId].options.find(option=>option.id===optionId)?.feedback??null;
}
