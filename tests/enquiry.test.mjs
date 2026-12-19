import {test} from 'node:test';
import assert from 'node:assert/strict';
import {contactPreferenceError,enquiryMessage,enquiryBrief,enquiryHandoff} from '../enquiry/brief.mjs';
const data={submissionType:'GENERAL_INQUIRY',service:'software-engineering',subject:'A useful business website',objective:'Make it easier for our customers to enquire.',name:'QA Customer',email:'qa@example.invalid',phone:'',business:'Local QA',timeline:'Let’s discuss a realistic timeline',channel:'email',industry:'Retail',existing:'A spreadsheet',requirements:'Keep a person in the approval process.',budget:'K4,000 ceiling'};

test('WhatsApp contact preference needs a usable number, while email leaves phone optional',()=>{
 assert.equal(contactPreferenceError(data),'');
 assert(contactPreferenceError({...data,channel:'whatsapp'}));
 for(const phone of ['call me','+260','+2601234567890123','123+456789'])assert(contactPreferenceError({...data,channel:'whatsapp',phone}));
 for(const phone of ['+260 97 950 1830','0979501830','+44 (20) 1234-5678'])assert.equal(contactPreferenceError({...data,channel:'whatsapp',phone}),'');
});
test('Visible brief, exported brief and submission message use the same complete answers and one attached estimate',()=>{
 const context=['Service: Software Engineering','Attached planning estimate:','Package: Professional · Initial estimate: K3,000'];
 const message=enquiryMessage(data,context),brief=enquiryBrief(data,context,'SR-DRAFT-LOCAL');
 assert(brief.includes(message));assert(message.includes(data.objective));assert(message.includes(data.requirements));assert(message.includes(data.budget));assert(message.includes('Preferred contact: Email'));
 assert.equal(message.split('Attached planning estimate:').length,2);assert(brief.includes(data.email));assert(!message.includes(data.email));
});
test('Only confirmed receipts produce short follow-up links, while downloaded records retain all details',()=>{
 const brief=enquiryBrief(data,[],'SR-DRAFT-LOCAL');
 assert.equal(enquiryHandoff(data,brief,'SR-DRAFT-LOCAL',false).text,brief);
 const received=enquiryBrief(data,[],'SR-DRAFT-LOCAL','SUB-QA-43');assert(received.startsWith('Receipt: SUB-QA-43'));assert(received.includes(data.objective));
 const followup=enquiryHandoff(data,received,'SR-DRAFT-LOCAL',true,'SUB-QA-43');assert(followup.text.includes('SUB-QA-43'));assert(!followup.text.includes(data.email));assert(!followup.text.includes(data.requirements));assert(!followup.text.includes('SR-DRAFT-LOCAL'));
 const duplicate=enquiryHandoff(data,brief,'SR-DRAFT-LOCAL',true);assert(!duplicate.text.includes('SUB-'));assert(duplicate.text.includes('submitted enquiry'));
});
test('Online message budget counts attached context and optional notes at the exact contract limit',()=>{
 const context=['Service: Software Engineering','Attached estimate: K3,000'];const overhead=enquiryMessage({...data,objective:''},context).length;
 const exact={...data,objective:'x'.repeat(5000-overhead)};assert.equal(enquiryMessage(exact,context).length,5000);assert.equal(enquiryMessage({...exact,requirements:exact.requirements+'x'},context).length,5001);
});
