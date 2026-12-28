import { starterQuickChoices } from './project-starting-points.mjs';
import { company, services } from '../content.mjs';
import { academyCourses, membershipFee } from '../academy/catalogue.mjs';
import { enquiryGuidance } from './enquiry-guidance.mjs';

// The presentation has three stages; field names and the signed intake contract
// stay identical. Answers are kept in the current page, never local storage.
export function renderDiscovery(p, inline = false) {
  const stages = ['Your needs', 'Your details', 'Review & send'];
  const reviewRow = (key,label) => `<div data-review-row="${key}"><dt>${label}</dt><dd data-review-value="${key}"></dd></div>`;
  const body = `<div data-discovery class="discovery" data-step="0">
    <span class="eyebrow"><span class="professional-label">A GOOD PLACE TO START</span><span class="explorer-label">PROJECT INITIALIZATION / PUBLIC ENQUIRY</span></span>
    <h2 id="discovery-title">A good idea.<br><em>A clear next step.</em></h2>
    <p class="dialog-intro">Tell us what you have in mind. Review your brief, then choose how to send it.</p>
    <p class="enquiry-context-chip" data-enquiry-context></p>
    <div class="enquiry-availability" data-availability="checking"><p data-availability-note role="status" aria-live="polite">You can prepare a brief and share it through WhatsApp or email.</p></div>
    <noscript><p class="field-help">Please enable JavaScript for the guided brief, or contact us directly on <a href="https://wa.me/${company.whatsapp}" target="_blank" rel="noopener noreferrer">WhatsApp</a> or <a href="mailto:${company.email}">email</a>.</p></noscript>
    <ol class="discovery-progress" aria-label="Project enquiry stages">${stages.map((label, i) => `<li data-progress="${i}" aria-label="${i + 1}. ${label}"${i === 0 ? ' aria-current="step"' : ''}><span>${label}</span></li>`).join('')}</ol>
    <p class="discovery-announcement sr-only" role="status" aria-live="polite"></p>
    <section class="enquiry-confirmation" data-enquiry-confirmation hidden aria-labelledby="enquiry-confirmation-title"><span class="receipt-mark" aria-hidden="true">✓</span><span class="eyebrow">RECEIVED BY SHADOWROOT OS</span><h3 id="enquiry-confirmation-title">Your enquiry is with our team.</h3><p data-confirmation-contact></p><div class="receipt-reference" data-confirmation-reference-group hidden><span data-confirmation-reference-label>Enquiry reference</span><strong data-confirmation-reference></strong></div><button class="inline-button" type="button" data-copy-reference hidden>Copy enquiry reference</button><p class="field-help" data-reference-copy-status role="status"></p><p class="field-help">Keep a copy of your brief for follow-up. Scope, pricing and timing will be agreed separately.</p></section>
    <section class="enquiry-estimate" data-enquiry-estimate hidden aria-labelledby="enquiry-estimate-title"><span class="eyebrow">YOUR ESTIMATE IS ATTACHED</span><h3 id="enquiry-estimate-title" data-enquiry-estimate-title></h3><p class="field-help">Your scope and goal are included. Review everything before sending.</p><details><summary>View estimate details</summary><pre data-enquiry-estimate-text></pre></details><button class="inline-button" type="button" data-remove-enquiry-estimate>Remove estimate</button><p class="field-help" data-enquiry-estimate-status role="status"></p></section>
    <form class="discovery-form" method="post" action="/api/submissions" novalidate>
      <div class="enquiry-trap" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div>
      <div class="enquiry-error-summary" data-enquiry-errors hidden tabindex="-1" aria-labelledby="enquiry-errors-title"><h3 id="enquiry-errors-title">Check these details</h3><ul data-enquiry-error-list></ul></div>
      <fieldset data-wizard-step="0">
        <legend>What do you have in mind?</legend>
        ${starterQuickChoices()}
        <div class="form-row"><label>Enquiry type<select name="submissionType" required><option value="GENERAL_INQUIRY">General enquiry</option><option value="SECURITY_ASSESSMENT">Security assessment enquiry</option><option value="INCIDENT_RESPONSE">Incident response enquiry</option><option value="PARTNERSHIP">Partnership enquiry</option></select></label>
        <label>What can we help with?<select name="service" required><option value="">Choose a service</option>${services.map(s => `<option value="${s.id}">${s.name}</option>`).join('')}<option value="academy">Shadowroot Academy</option><option value="not-sure">Let’s work it out together</option></select></label></div>
        <div data-academy-choice data-membership-fee="${membershipFee}" hidden><label>Programme of interest<select name="academyCourse"><option value="">Help me choose a programme</option>${[['entry','Entry pathways in planning'],['planned','Proposed next-step outlines']].map(([stage,label])=>`<optgroup label="${label}">${academyCourses.filter(course=>course.stage===stage).map(course=>`<option value="${course.id}" data-course-name="${course.name.replaceAll('&','&amp;')}" data-course-stage="${course.stage}">${course.name.replaceAll('&','&amp;')}</option>`).join('')}</optgroup>`).join('')}</select></label><p class="field-help">For adults 18+. Starting membership offer: ZMW ${membershipFee}/month; benefits and course inclusion are still being defined. This is interest registration only.</p></div>
        <p class="field-help" data-incident-note hidden>This is an initial enquiry channel, with no guaranteed response time. Please do not send passwords, evidence files or confidential incident details.</p>
        <div class="brief-related-services" data-brief-related hidden><p>Related areas in this enquiry</p><div data-brief-related-list></div><button class="inline-button" type="button" data-clear-brief-related>Use the primary service only</button></div>
        <label>Subject<input name="subject" minlength="3" maxlength="200" required placeholder="A clear title for your enquiry"></label>
        <label><span data-objective-label>What would you like to achieve?</span><textarea name="objective" rows="3" minlength="10" maxlength="1800" required aria-describedby="objective-help" placeholder="Tell us what you want to build, improve or learn."></textarea></label>
        <p class="field-help" id="objective-help" data-objective-help>Describe the main problem and what a useful result would look like. A short explanation is enough.</p>
      </fieldset>
      <fieldset data-wizard-step="1" hidden>
        <legend>How can we reach you?</legend>
        <label>Your name<input name="name" autocomplete="name" minlength="2" maxlength="120" placeholder="Full name" required></label>
        <div class="form-row"><label>Email address<input name="email" type="email" autocomplete="email" maxlength="254" placeholder="you@example.com" required></label><label><span data-phone-label>Phone</span> <span data-phone-optional>(optional)</span><input name="phone" type="tel" autocomplete="tel" maxlength="40" placeholder="For example, +260 97 950 1830" aria-describedby="enquiry-phone-help"></label></div>
        <div class="form-row"><label>Business or organisation <span>(optional)</span><input name="business" maxlength="160" autocomplete="organization" placeholder="Your organisation"></label><label>Preferred contact<select name="channel"><option value="email">Email</option><option value="whatsapp">WhatsApp</option></select></label></div>
        <p class="field-help" id="enquiry-phone-help" data-phone-help>Choose how you’d prefer the team to contact you. Email is required for every enquiry.</p>
        <details class="brief-options"><summary>Add project context <span>Optional</span></summary><div class="brief-options-content">
          <div class="form-row"><label>Desired timeline<select name="timeline"><option>Let’s discuss a realistic timeline</option><option>As soon as practical</option><option>Within 1–3 months</option><option>Within 3–6 months</option><option>Exploring for a future project</option><option>Academy programme dates when confirmed</option></select></label><label>Budget or constraints <span>(optional)</span><input name="budget" maxlength="200" placeholder="A range, limit or other constraint"></label></div>
          <label>Industry <span>(optional)</span><input name="industry" maxlength="100" placeholder="Your area of business"></label>
          <label>Current systems or experience <span>(optional)</span><textarea name="existing" rows="2" maxlength="1000" placeholder="What do you already use? Academy enquiries: tell us about your coding experience."></textarea></label>
          <label>Features or requirements <span>(optional)</span><textarea name="requirements" rows="2" maxlength="1200" placeholder="Features, connections, learning goals or other requirements."></textarea></label>
        </div></details>
        <p class="field-help">Please do not include passwords, financial credentials or confidential documents. No booking, payment or enrolment is created.</p>
        <p class="field-help enquiry-length-note" data-message-budget hidden role="status"></p>
      </fieldset>
      <fieldset data-wizard-step="2" hidden>
        <legend>Review your brief</legend>
        <p class="review-intro" data-review-intro>Check your details below. <strong>Nothing has been submitted.</strong></p>
        <div class="review-edit-actions" data-review-edits><button class="inline-button" type="button" data-edit-step="0">Edit your needs</button><button class="inline-button" type="button" data-edit-step="1">Edit contact details</button></div>
        <div class="enquiry-review-grid"><section aria-labelledby="review-project-title"><h3 id="review-project-title">Your project</h3><dl>${reviewRow('service','Service')}${reviewRow('subject','Subject')}${reviewRow('objective','What you want to achieve')}${reviewRow('timeline','Timeline')}${reviewRow('budget','Budget or constraints')}</dl></section><section aria-labelledby="review-contact-title"><h3 id="review-contact-title">Your contact details</h3><dl>${reviewRow('name','Name')}${reviewRow('business','Organisation')}${reviewRow('email','Email')}${reviewRow('phone','Phone')}${reviewRow('channel','Preferred contact')}</dl></section></div>
        <details class="enquiry-full-brief"><summary data-full-brief-label>Read the complete brief</summary><div class="brief-preview" data-brief-preview tabindex="0" role="region" aria-label="Complete enquiry brief"></div></details>
        <p class="field-help enquiry-length-note" data-review-message-budget hidden role="status"></p>
        <label class="enquiry-consent"><input type="checkbox" name="consent" required><span class="consent-copy">I agree that Shadowroot may store this brief and contact me about my enquiry. <a href="${p.link('privacy')}">Privacy information</a>.</span></label>
        <div class="send-options"><h3 class="sr-only" data-send-legend>Choose how to send</h3><p class="review-intro" data-send-intro>Your brief is ready. Choose WhatsApp or email below, then review and send it in your app.</p>
          <div class="os-intake-option" data-os-intake-option hidden>
            <div class="os-intake-heading"><svg class="os-intake-mark" width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M8 7h17l7 7v19H8V7Z" stroke="currentColor" stroke-width="1.5"/><path d="M25 7v8h7M13 20h14M13 25h9M13 30h5" stroke="currentColor" stroke-width="1.5"/></svg><div><span class="eyebrow">DIRECT TO OUR TEAM</span><h3>Submit to Shadowroot OS</h3></div></div>
            <p>Send your brief to our private enquiry workspace for the Shadowroot team to review. No account needed.</p>
            <button type="button" class="button button-lime" data-submit-enquiry aria-describedby="os-intake-help" hidden disabled>Submit to Shadowroot OS <span aria-hidden="true">↗</span></button>
            <p class="field-help" id="os-intake-help" data-submit-help hidden>You’ll receive a reference here after Shadowroot OS confirms your enquiry has been saved.</p>
          </div>
          <button type="button" class="inline-button" data-check-online hidden>Check online sending</button>
          <p class="submission-status" data-submission-status role="status" aria-live="polite" tabindex="-1"></p>
          <div class="enquiry-next" data-enquiry-next hidden><h3>What happens next</h3><ol><li>Your enquiry is saved for the Shadowroot team to review.</li><li>The team can contact you using the details you provided to clarify your needs.</li><li>Any scope, costs, timetable or course place will be agreed separately.</li></ol></div>
          <p class="draft-handoff-reference" data-handoff-reference></p>
          <div class="brief-result-actions"><a class="button button-lime" data-brief-whatsapp href="https://wa.me/${company.whatsapp}" target="_blank" rel="noopener noreferrer">Continue on WhatsApp</a><a class="button button-outline" data-brief-email href="mailto:${company.email}">Open email draft</a><button class="inline-button" type="button" data-download-brief>Download your brief</button><button class="inline-button" type="button" data-copy-brief>Copy your brief</button></div>
          <p class="form-note" data-handoff-help>Your app opens a draft for you to send. A draft reference is not a receipt. If the full draft does not open, copy or download it.</p>
        </div>
      </fieldset>
      <div class="wizard-controls"><button class="button button-outline" type="button" data-wizard-back hidden>Back</button><span data-step-label>Step 1 of 3</span><button class="button button-lime" type="submit" data-wizard-next>Continue</button></div>
      <p class="wizard-privacy">Your answers stay here until you choose to send. <a href="${p.link('privacy')}">How your information is handled</a>.</p>
    </form>
  </div><script type="application/json" id="enquiry-guidance">${JSON.stringify(enquiryGuidance).replace(/</g,'\\u003c')}</script>`;
  return inline ? `<div class="discovery-inline">${body}</div>` : `<dialog id="brief-dialog" class="brief-dialog discovery-dialog" aria-labelledby="discovery-title"><button class="dialog-close" type="button" aria-label="Close project brief" data-close-dialog>×</button>${body}</dialog>`;
}
