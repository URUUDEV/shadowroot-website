export const submissionLabels = {GENERAL_INQUIRY:'General enquiry', SECURITY_ASSESSMENT:'Security assessment enquiry', INCIDENT_RESPONSE:'Incident response enquiry', PARTNERSHIP:'Partnership enquiry'};

/** @param {Record<string,string>} data */
export function contactPreferenceError(data) {
  if (data.channel !== 'whatsapp') return '';
  const phone = (data.phone || '').trim();
  if (!phone) return 'Add the number we can use to contact you on WhatsApp.';
  const digits = phone.replace(/\D/g, '');
  if (!/^\+?[\d ()\-.]+$/.test(phone) || digits.length < 7 || digits.length > 15) return 'Use a phone number with 7–15 digits, including the country code where possible.';
  return '';
}

/** @param {Record<string,string>} data @param {string[]} context */
export function enquiryMessage(data, context = []) {
  return [data.objective, '', ...context,
    ...(data.industry ? ['Industry: ' + data.industry] : []),
    ...(data.existing ? ['', 'Current systems / experience:', data.existing] : []),
    ...(data.requirements ? ['', 'Requirements / goals:', data.requirements] : []),
    '', 'Timeline: ' + data.timeline,
    ...(data.budget ? ['Budget / constraints: ' + data.budget] : []),
    'Preferred contact: ' + (data.channel === 'whatsapp' ? 'WhatsApp' : 'Email')
  ].join('\n');
}

/** @param {Record<string,string>} data @param {string[]} context @param {string} draftReference @param {string} [receiptReference] */
export function enquiryBrief(data, context, draftReference, receiptReference = '') {
  return [
    ...(receiptReference ? ['Receipt: ' + receiptReference, ''] : []),
    data.service === 'academy' ? 'Hello Shadowroot Academy, I’d like to register interest.' : 'Hello Shadowroot, I’d like to discuss a project.',
    '', 'Draft reference: ' + draftReference,
    'Enquiry type: ' + submissionLabels[data.submissionType], 'Subject: ' + data.subject,
    'Name: ' + data.name, 'Email: ' + data.email,
    ...(data.phone ? ['Phone: ' + data.phone] : []), ...(data.business ? ['Organisation: ' + data.business] : []),
    '', 'Objective:', enquiryMessage(data, context)
  ].join('\n');
}

/** @param {Record<string,string>} data @param {string} brief @param {string} draftReference @param {boolean} received @param {string} [receiptReference] */
export function enquiryHandoff(data, brief, draftReference, received, receiptReference = '') {
  if (received) return {
    subject: 'Follow-up: ' + (receiptReference || data.subject),
    text: 'Hello Shadowroot, I’m following up on ' + (receiptReference ? 'enquiry ' + receiptReference : 'my submitted enquiry') + '.\nSubject: ' + data.subject,
  };
  return {subject:(data.service === 'academy' ? 'Academy interest' : 'Project enquiry') + ' — ' + draftReference, text:brief};
}
