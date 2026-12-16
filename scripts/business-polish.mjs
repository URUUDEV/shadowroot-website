export function businessOutcomes(p) {
  const choices=[['Get your business online','A clear website that explains your offer and helps customers contact you.','software-engineering','development'],['Organise the work','An application built around your team, customers and everyday processes.','software-engineering','hosting'],['Reduce repetitive tasks','Connect your tools and introduce useful automation with people in control.','ai-automation','automation']];
  return `<section class="business-outcomes section-shell section-space" id="expertise"><div class="section-intro"><div><span class="eyebrow">BUILT AROUND YOUR BUSINESS</span><h2>What would you<br>like to <em>improve?</em></h2></div><p>Websites, business software and practical automation for small and growing businesses in Zambia.</p></div><div class="business-choice-grid">${choices.map(([name,copy,id,icon])=>`<a class="business-choice" href="${p.link('services/'+id)}"><img src="${p.asset('icon-'+icon+'.svg')}" width="32" height="32" alt=""><h3>${name}</h3><p>${copy}</p><span>Explore the service <span aria-hidden="true">↗</span></span></a>`).join('')}</div><div class="business-next"><a class="text-link" href="${p.link('services')}">All services, including cloud, security planning and consulting <span aria-hidden="true">↗</span></a><a class="text-link" href="${p.link('start-a-project/ideas')}">Help me shape an idea <span aria-hidden="true">↗</span></a></div></section>`;
}
export function compactEngagements(p, names) {
 return `<section class="business-engagements section-shell section-space"><div class="business-proof-intro"><span class="eyebrow">BUSINESS RELATIONSHIPS</span><h2>A conversation.<br><em>A considered next step.</em></h2><p>Every engagement starts with understanding the business and agreeing the scope.</p></div><div><ul class="business-client-list">${names.map(name=>`<li>${name}</li>`).join('')}</ul><p class="business-proof-note">Names shared with permission. Project details and outcomes remain in review.</p><a class="text-link" href="${p.link('work')}">Engagements & exploration <span aria-hidden="true">↗</span></a></div></section>`;
}
const fit={
 'software-engineering':['Businesses building a website or a tool around their daily work.','Your main goal, intended users, existing website or workflow, and any content you already have.'],
 'cybersecurity':['Teams clarifying security requirements and the appropriate consultation scope.','A high-level description of the system, your concerns and who can approve the scope. Leave credentials and confidential incident evidence out.'],
 'ai-automation':['Teams repeating manual tasks across documents, messages or business tools.','The steps involved, tools in use, an example using non-sensitive data and where a person must approve an action.'],
 'cloud-infrastructure':['Businesses planning deployment, hosting, access or ongoing maintenance.','The application or website, current provider if any, access ownership and support needs. Leave passwords out.'],
 'consulting-creative':['Business owners deciding what to build, improve or communicate.','The business problem, audience, existing material and decisions you need help making.'],
};
export function serviceFit(service,p){const[who,prepare]=fit[service.id];return `<section class="section-shell section-space service-fit"><div><span class="eyebrow">IS THIS YOUR NEXT STEP?</span><h2>Start with<br><em>the business need.</em></h2><p>${who}</p></div><div class="service-fit-plan"><h3>What to bring</h3><p>${prepare}</p><h3>How we work together</h3><p>Discuss the need → agree a written scope → build and review → hand over.</p><p class="field-help">Your proposal confirms deliverables, timing, responsibilities and costs before work is agreed.</p><a class="text-link" href="${p.link('about')}#engineering-process">Our delivery approach <span aria-hidden="true">↗</span></a></div></section>`;}
export function polishDocument(html){
 // Keep exploration available as a secondary preference without competing
 // with the primary navigation or reducing mobile header space.
 const mode=html.match(/<button type="button" class="mode-toggle"[\s\S]*?<\/button>/)?.[0];
 if(mode){html=html.replace(mode,'');html=html.replace('<div class="footer-bottom">',`<div class="footer-preferences"><span>Explore another side of Shadowroot</span>${mode}</div><div class="footer-bottom">`);}
 return html;
}
