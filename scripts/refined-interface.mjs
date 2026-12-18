import catalogue from '../commercial/catalogue.json' with {type:'json'};
import {money} from '../commercial/estimate.mjs';
const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const arrow = '<span aria-hidden="true">↗</span>';

function refinedHome(p) {
  const startingPrice = money(catalogue.packages.find(item => item.id === 'digital-starter').minMinor);
  return `
  <section class="hero section-shell refined-hero" id="home" aria-labelledby="hero-title" data-refined-hero data-cinematic data-scene-state="static">
    <div class="refined-hero-copy">
      <p class="eyebrow">INDEPENDENT TECHNOLOGY STUDIO · ZAMBIA</p>
      <h1 id="hero-title">Strong foundations.<br><em>For your next stage.</em></h1>
      <p class="refined-lead">Websites, business software and thoughtful automation for small and growing businesses.</p>
      <div class="refined-actions"><a class="button button-lime" href="${p.link('pricing')}">Explore pricing ${arrow}</a><button type="button" class="refined-text-action" data-open-brief>Talk about your project ${arrow}</button></div>
      <p class="refined-hero-note">Website packages from ${startingPrice}. Scope agreed before work begins.</p>
    </div>
    <div class="refined-hero-art" aria-hidden="true"><img src="${p.asset('root-system.svg')}" alt="" width="700" height="760" decoding="async"></div>
  </section>
  <section class="refined-services section-shell refined-section" id="expertise" aria-labelledby="refined-services-title">
    <div class="refined-section-heading"><p class="eyebrow">WHAT WE DO</p><h2 id="refined-services-title">Useful technology.<br><em>Built around your business.</em></h2><a class="refined-text-action" href="${p.link('services')}">View all services ${arrow}</a></div>
    <div class="refined-service-list">
      ${[
        ['01','Websites & digital experiences','A clear, considered website that helps people understand your offer and get in touch.','software-engineering'],
        ['02','Business software','Tools that fit the way your team works, from enquiries and bookings to everyday operations.','software-engineering'],
        ['03','Automation & connected tools','Reduce repetitive work with practical integrations and people in control.','ai-automation'],
      ].map(([number,title,copy,service])=>`<a class="refined-service" href="${p.link('services/'+service)}"><span class="refined-number" aria-hidden="true">${number}</span><div><h3>${title}</h3><p>${copy}</p></div>${arrow}</a>`).join('')}
    </div>
  </section>
  <section class="section-shell refined-relationships" aria-labelledby="refined-relationships-title"><div><p class="eyebrow" id="refined-relationships-title">NAMED ENGAGEMENTS</p><p>Shared with permission. Project details remain under review.</p></div><ul><li>Kiss Condoms</li><li>Evaregi Buildings</li><li>Prosperity Agencies</li></ul></section>
  <section class="section-shell refined-section refined-process" aria-labelledby="refined-process-title"><div class="refined-section-heading"><p class="eyebrow">A CONSIDERED WAY TO BUILD</p><h2 id="refined-process-title">Clear from the<br><em>first conversation.</em></h2><a class="refined-text-action" href="${p.link('about')}#engineering-process">Our approach ${arrow}</a></div><ol>${[
    ['Understand the need','We start with your business, your customers and the problem worth solving.'],
    ['Agree the plan','Scope, costs, responsibilities and delivery are confirmed before work begins.'],
    ['Build, review & hand over','We develop in agreed stages, review the work together and prepare the handover.'],
  ].map(([title,copy],index)=>`<li><span class="refined-number" aria-hidden="true">0${index+1}</span><h3>${title}</h3><p>${copy}</p></li>`).join('')}</ol></section>
  <section class="section-shell refined-section refined-academy" aria-labelledby="refined-academy-title"><figure><img src="${p.asset('academy-mentorship-cinema.webp')}" alt="Illustrative vision of a mentor helping an adult learner" width="1280" height="720" loading="lazy" decoding="async"><figcaption>Academy vision · generated illustration</figcaption></figure><div><p class="eyebrow">SHADOWROOT ACADEMY</p><h2 id="refined-academy-title">Build a skill.<br><em>Make it useful.</em></h2><p>Explore practical learning in digital essentials, web development and responsible automation.</p><p class="refined-small">Membership from K99/month. Programmes are in planning; register interest while availability and terms are confirmed.</p><a class="refined-text-action" href="${p.link('academy')}">Explore the Academy ${arrow}</a></div></section>
  <section class="section-shell refined-section refined-closing" id="contact" aria-labelledby="contact-title"><p class="eyebrow">LET’S START WITH THE BUSINESS NEED</p><h2 id="contact-title">What would you<br><em>like to move forward?</em></h2><div class="refined-actions"><button class="button button-lime" type="button" data-open-brief>Start a conversation ${arrow}</button><a class="refined-text-action" href="https://wa.me/260979501830" target="_blank" rel="noopener noreferrer">Chat on WhatsApp ${arrow}</a></div><p class="refined-small">A conversation, not a commitment.</p></section>`;
}

function navigation(route,p) {
  const links = [['pricing','Pricing'],['work','Work'],['academy','Academy'],['about','About']];
  const link = ([url,label]) => `<a href="${p.link(url)}"${route===url?' aria-current="page"':''}>${label}</a>`;
  const services = [['software-engineering','Websites & software'],['ai-automation','AI & automation'],['cloud-infrastructure','Hosting & infrastructure'],['cybersecurity','Security'],['consulting-creative','Consulting & design']];
  return `<header class="site-header header-v2 refined-header"><a class="supplied-wordmark wordmark" href="${p.link('')}" aria-label="Shadowroot home"><img src="${p.asset('shadowroot-wordmark-ui.webp')}" alt="Shadowroot Security Technology" width="2026" height="375"></a><nav class="desktop-nav" aria-label="Main navigation"><details class="nav-services" id="services-menu"><summary${route.startsWith('services')?' aria-current="page"':''}>Services <span class="nav-chevron" aria-hidden="true"></span></summary><div class="refined-service-menu">${services.map(([id,label])=>`<a href="${p.link('services/'+id)}">${label}${arrow}</a>`).join('')}<a class="refined-menu-all" href="${p.link('services')}">All services ${arrow}</a></div></details>${links.map(link).join('')}</nav><a class="header-estimate-link refined-header-cta" href="${p.link('start-a-project')}">Start a project ${arrow}</a><button class="menu-toggle" type="button" aria-label="Open navigation" aria-controls="mobile-nav" aria-expanded="false"><span></span><span></span></button></header><nav id="mobile-nav" class="mobile-nav refined-mobile-nav" aria-label="Mobile navigation" hidden>${link(['services','Services'])}${links.map(link).join('')}${link(['contact','Contact'])}<a class="refined-mobile-estimate" href="${p.link('quote')}">Build an estimate ${arrow}</a></nav>`;
}

function additionalPricing(p) {
  const groups = [['Software & automation',['software','enterprise','automation']],['Hosting, email & support',['cloud','email','care']],['Security & consulting',['security','consulting']],['Academy membership',['academy']]];
  return `<div class="service-price-list refined-price-categories">${groups.map(([title,categories])=>{
    const items=catalogue.packages.filter(item=>item.visible&&categories.includes(item.category));
    return `<details class="refined-price-category"><summary><span>${title}</span><span aria-hidden="true">+</span></summary><div>${items.map(item=>`<article><div><h3>${escape(item.name)}</h3><p>${escape(item.scope)}</p></div><div><strong data-recurring-minor="${item.minMinor}" data-period="${item.billing}">${money(item.minMinor)} / ${{ONCE:'once-off',MONTHLY:'month',ANNUAL:'year',HOURLY:'hour'}[item.billing]}</strong><a class="refined-text-action" href="${p.link('quote')}?package=${item.id}">Explore scope ${arrow}</a></div></article>`).join('')}</div></details>`;
  }).join('')}</div>`;
}

export function refineInterface(html,route,p) {
  html=html.replace('<body ', '<body data-interface="refined" ');
  html=html.replace(/<header class="site-header[^"]*">[\s\S]*?<\/header>\s*<nav id="mobile-nav"[\s\S]*?<\/nav>/,navigation(route,p));
  const control=html.match(/<button class="cinema-control"[^>]*>[\s\S]*?<\/button>/)?.[0]||'';
  html=html.replace(/<button class="cinema-control"[^>]*>[\s\S]*?<\/button>/g,'');
  if(route==='') html=html.replace(/<main id="main">[\s\S]*?<\/main>/,`<main id="main">${refinedHome(p)}</main>`);
  if(route==='pricing') html=html.replace(/<div class="service-price-list">[\s\S]*?<\/div>(?=<p class="commercial-note">Standalone recurring)/,additionalPricing(p));
  if(route==='services') html=html.replace(' data-pin-cluster','');
  html=html.replace(/<div class="mobile-contact-bar"[\s\S]*?<\/div>/,'').replace(/<a class="whatsapp-float"[\s\S]*?<\/a>/,'');
  html=html.replace(/<div class="footer-column"><span class="eyebrow">EXPLORE<\/span>([\s\S]*?)<\/div>/,(_,content)=>{
    const links=[...content.matchAll(/<a [\s\S]*?<\/a>/g)].map(match=>match[0]);
    const primary=links.filter(link=>/>(Services|Pricing &amp; packages|Pricing & packages|Selected engagements|Academy)<\/a>/.test(link));
    const more=links.filter(link=>!primary.includes(link));
    return `<div class="footer-column"><span class="eyebrow">EXPLORE</span>${primary.join('')}<details class="footer-more"><summary>More from Shadowroot</summary>${more.join('')}</details></div>`;
  });
  html=html.replace(/<div class="footer-preferences">([\s\S]*?)<\/div>/,(_,preferences)=>`<details class="refined-display-settings"><summary>Display preferences</summary><div class="refined-display-body">${control}<div class="footer-preferences">${preferences}</div></div></details>`);
  return html;
}
