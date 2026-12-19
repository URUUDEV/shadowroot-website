import {writeFile} from 'node:fs/promises';
const root=new URL('../assets/',import.meta.url);
const defs=`<defs><linearGradient id="paper" x2="1" y2="1"><stop stop-color="#f4eee1"/><stop offset="1" stop-color="#d5cbb7"/></linearGradient><linearGradient id="metal" x2="1" y2="1"><stop stop-color="#344b43"/><stop offset="1" stop-color="#142722"/></linearGradient><linearGradient id="edge" x2="0" y2="1"><stop stop-color="#92aa92"/><stop offset="1" stop-color="#496253"/></linearGradient><radialGradient id="light"><stop stop-color="#3d594c"/><stop offset="1" stop-color="#101d19"/></radialGradient><filter id="shadow" x="-50%" y="-50%" width="200%" height="220%"><feGaussianBlur stdDeviation="17"/></filter><pattern id="weave" width="32" height="32" patternUnits="userSpaceOnUse"><path d="m0 16 16-16 16 16-16 16Z" fill="none" stroke="#9e7051" stroke-width="1" opacity=".22"/></pattern></defs>`;
function art(name,title,description,body){return writeFile(new URL(name,root),`<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="900" viewBox="0 0 1440 900" role="img" aria-labelledby="title desc"><title id="title">${title}</title><desc id="desc">${description}</desc>${defs}${body}</svg>\n`);}
const slots=Array.from({length:6},(_,i)=>`<rect x="${790+i*53}" y="641" width="32" height="10" rx="4" fill="#b1c3a3" opacity="${.3+i*.08}"/>`).join('');
await art('studio-build-system.svg','A considered digital foundation','Original vector study of a modular digital workspace, drawn in charcoal, sage and copper.',`
<path fill="#101d19" d="M0 0h1440v900H0z"/><ellipse cx="1030" cy="420" rx="650" ry="590" fill="url(#light)"/><path d="M0 747h1440M1130 0v900" stroke="#bdd0bb" opacity=".07"/>
<ellipse cx="1000" cy="711" rx="340" ry="40" fill="#020806" opacity=".7" filter="url(#shadow)"/>
<g transform="translate(730 155)"><path d="m0 40 70-40h455l-70 40Z" fill="#52675a"/><path d="M0 40h455v412H0z" fill="url(#metal)"/><path d="m455 40 70-40v412l-70 40Z" fill="#14221c"/>
<rect x="23" y="64" width="408" height="323" rx="7" fill="#e9e4d8"/><path d="M23 90h408" stroke="#c9c5b7"/><circle cx="37" cy="77" r="3" fill="#a07152"/><circle cx="48" cy="77" r="3" fill="#a5b49b"/><circle cx="59" cy="77" r="3" fill="#c1c7b6"/>
<rect x="48" y="119" width="123" height="14" rx="3" fill="#263f33"/><rect x="48" y="146" width="203" height="6" rx="3" fill="#929f8b"/><rect x="48" y="162" width="167" height="6" rx="3" fill="#b5bbab"/>
<rect x="48" y="199" width="163" height="163" rx="4" fill="#d0d8c4"/><path d="m76 301 52-73 53 73Z" fill="#789477"/><path d="m100 327 53-76 32 47" stroke="#f2eee3" stroke-width="12" fill="none"/>
<g fill="#c4cab9"><rect x="239" y="203" width="168" height="7" rx="3"/><rect x="239" y="221" width="138" height="7" rx="3"/><rect x="239" y="252" width="168" height="7" rx="3"/><rect x="239" y="270" width="115" height="7" rx="3"/></g><rect x="239" y="314" width="118" height="33" rx="16" fill="#354f3d"/>
<path d="m183 452-18 49h133l-20-49" fill="#465c4d"/><path d="m142 501 168 0 20 12H122Z" fill="#849780"/>
</g>
<path d="m665 689 330-93 310 98-327 103Z" fill="#14251e"/><path d="m665 689 313 99v23l-313-100Z" fill="#07130e"/><path d="m978 788 327-94v24l-327 93Z" fill="#253c2c"/>
<path d="m695 683 296-79 280 91-294 83Z" fill="#405641"/><path d="m718 682 258 81m-206-95 259 80m-207-94 259 79m-207-94 260 78m-207-93 259 78" stroke="#73876b" stroke-width="1" opacity=".6"/>
<path d="M618 403h-49q-24 0-24 24v197q0 24 24 24h135" fill="none" stroke="#aa7f5d" stroke-width="3"/><circle cx="618" cy="403" r="6" fill="#c89a70"/><circle cx="704" cy="648" r="6" fill="#c89a70"/>
<g transform="translate(550 405)"><path d="m0 12 26-12h119l-26 12Z" fill="#83977c"/><rect y="12" width="119" height="143" rx="4" fill="#304936"/><path d="m119 12 26-12v143l-26 12Z" fill="#1c3023"/><path d="M15 44h87M15 63h87M15 82h87" stroke="#b0bda5" opacity=".55"/><circle cx="96" cy="131" r="4" fill="#d3b285"/></g>${slots}
<path d="M1322 276h44m-22-22v44M576 748h24m-12-12v24" stroke="#b3c3a5" opacity=".5"/>
`);
await art('academy-workbench.svg','A workspace for practical learning','Original editorial vector illustration of a laptop, exercise pages and books. No people or claimed learning outcomes.',`
<path fill="#eae3d3" d="M0 0h1440v900H0z"/><path d="M0 0h570L0 570Z" fill="#f8f3e9"/><path d="m1045 0 395 0v900h-128l-267-525Z" fill="#ded3bd"/><path d="M1284 0h156v900h-156z" fill="url(#weave)"/>
<g opacity=".12" stroke="#786d55" stroke-width="2"><path d="m90 0 485 900m-165-900 485 900m-305-640-600 323"/></g>
<ellipse cx="737" cy="737" rx="497" ry="53" fill="#7a7866" opacity=".24" filter="url(#shadow)"/>
<g transform="translate(345 145)"><path d="M26 0h671q22 0 22 22v408H4V22Q4 0 26 0Z" fill="#25382e"/><rect x="24" y="21" width="675" height="384" rx="5" fill="#f7f3e9"/><circle cx="360" cy="10" r="3" fill="#a5b199"/>
<rect x="24" y="21" width="164" height="384" fill="#d5decb"/><g fill="#81977a"><rect x="48" y="56" width="94" height="10" rx="4"/><rect x="48" y="105" width="112" height="7" rx="3"/><rect x="48" y="132" width="87" height="7" rx="3"/><rect x="48" y="159" width="103" height="7" rx="3"/></g>
<g fill="#334f3e"><rect x="221" y="62" width="197" height="12" rx="4"/><rect x="221" y="109" width="36" height="8" rx="3"/><rect x="247" y="133" width="98" height="8" rx="3"/><rect x="247" y="157" width="168" height="8" rx="3"/><rect x="247" y="181" width="123" height="8" rx="3"/><rect x="221" y="205" width="39" height="8" rx="3"/></g>
<g stroke="#aa7754" stroke-width="3" fill="none"><rect x="493" y="118" width="139" height="111" rx="6"/><path d="M511 145h103m-103 17h73m-73 17h85"/><path d="m541 207 10 9 20-23"/></g>
<rect x="221" y="264" width="410" height="100" rx="5" fill="#e5e9dc"/><path d="M244 291h260m-260 20h197m-197 20h293" stroke="#9aaa91" stroke-width="7" stroke-linecap="round"/>
<path d="M4 430h715l103 144H-90Z" fill="#9ba994"/><path d="M-90 574h912l-25 13H-65Z" fill="#687b66"/><path d="m31 451 656 0 55 84H-23Z" fill="#667c63"/><path d="m66 458-33 65m82-65-28 65m76-65-23 65m72-65-17 65m65-65-10 65m58-65-4 65m52-65 3 65m45-65 9 65m39-65 14 65m34-65 21 65m27-65 27 65M17 478h684M4 499h710" stroke="#b8c4ae" stroke-width="2"/><path d="m282 544 178 0 10 23H270Z" fill="#82967b"/>
</g>
<g transform="rotate(-12 270 650)"><path d="M100 540h236v172H100z" fill="#a57553"/><path d="M100 529h236v171H100z" fill="#f6f0e3"/><path d="M116 550h202m-202 25h165m-165 25h184m-184 25h150m-150 25h189" stroke="#c5c7b4" stroke-width="2"/><path d="M140 529v171" stroke="#bd8a68" stroke-width="2"/></g>
<g transform="translate(1070 480) rotate(9)"><path d="M0 34h181v164H0z" fill="#a67d59"/><path d="M9 24h164v161H9z" fill="#f6f0e1"/><path d="M0 9h181v27H0z" fill="#415c42"/><path d="M12 0h157v10H12z" fill="#e9e5d6"/><path d="M33 62h97m-97 12h70" stroke="#9ca88d" stroke-width="4"/></g>
<g transform="translate(182 366) rotate(-24)"><rect width="13" height="164" rx="2" fill="#b17c53"/><path d="m0 164 6.5 23 6.5-23" fill="#d2bea0"/><path d="m4 181 2.5 6 2.5-6" fill="#34483b"/></g>
`);
await art('studio-workflow.svg','Connected work, clearly planned','Original vector composition of connected planning sheets and a production board, with precise sage and copper linework.',`
<path fill="#14241e" d="M0 0h1440v900H0z"/><ellipse cx="1090" cy="420" rx="650" ry="560" fill="url(#light)"/>
<g transform="translate(600 182) rotate(-8 340 260)"><rect x="23" y="35" width="633" height="489" rx="8" fill="#020b07" opacity=".5" filter="url(#shadow)"/><rect width="633" height="489" rx="8" fill="url(#paper)"/>
<path d="M43 62h147m-147 20h88" stroke="#566f52" stroke-width="8" stroke-linecap="round"/>
<path d="M43 122h547M43 415h547" stroke="#b8bca8"/>
<g fill="#d0d8c1"><rect x="42" y="148" width="157" height="244" rx="4"/><rect x="238" y="148" width="157" height="244" rx="4"/><rect x="433" y="148" width="157" height="244" rx="4"/></g>
<g fill="#f6f1e6"><rect x="56" y="166" width="129" height="65" rx="4"/><rect x="56" y="246" width="129" height="65" rx="4"/><rect x="252" y="166" width="129" height="99" rx="4"/><rect x="447" y="166" width="129" height="65" rx="4"/></g>
<g stroke="#8c9e80" stroke-width="5" stroke-linecap="round"><path d="M70 184h69m-69 15h91m-91 15h47m-47 49h76m-76 15h91m-91 15h64m119-109h89m-89 15h63m-63 15h79m-79 16h50m145-46h83m-83 15h57"/></g>
<circle cx="512" cy="271" r="22" fill="#6d8966"/><path d="m500 270 9 10 16-19" fill="none" stroke="#f4f0e1" stroke-width="4" stroke-linecap="round"/>
<path d="M43 447h114m301 0h131" stroke="#a0ab92" stroke-width="5" stroke-linecap="round"/>
</g>
<path d="M1230 526h59q34 0 34 34v150q0 30-30 30H763" fill="none" stroke="#ac815a" stroke-width="3"/><circle cx="1230" cy="526" r="6" fill="#c69b6c"/><circle cx="763" cy="740" r="6" fill="#c69b6c"/>
<g transform="translate(495 496) rotate(6 120 110)"><rect x="10" y="15" width="256" height="226" rx="4" fill="#020b07" opacity=".4" filter="url(#shadow)"/><rect width="256" height="226" rx="4" fill="#8a9d7e"/><path d="M28 42h92m-92 21h164" stroke="#e5e9d8" stroke-width="5" stroke-linecap="round"/><circle cx="68" cy="125" r="20" fill="#d8dfca"/><circle cx="185" cy="125" r="20" fill="#d8dfca"/><circle cx="127" cy="185" r="20" fill="#d8dfca"/><path d="M88 125h77m-82 15 31 31m57-31-31 31" stroke="#3a583d" stroke-width="3"/></g>
<path d="M1342 157h44m-22-22v44M511 249h24m-12-12v24" stroke="#acbf9e" opacity=".5"/>
`);
console.log('Created three original Shadowroot SVG illustrations.');
