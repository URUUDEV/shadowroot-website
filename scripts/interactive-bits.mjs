// Site-specific, progressively enhanced adaptations of the supplied React Bits.
export function enhanceInteractiveBits(html,route){
 if(route==='')html=html.replace(/(<section class="business-outcomes[\s\S]*?)class="eyebrow">/,(match,before)=>before+'class="eyebrow" data-decrypted>');
 if(route==='services')html=html.replace('class="finder-options"','class="finder-options" data-pin-cluster');
 if(route==='labs')html=html.replace(/<div class="page-masthead-image">[\s\S]*?<\/div>/,`<figure class="bits-cube-figure"><div class="bits-cubes" data-cubes aria-hidden="true"><div class="bits-cube-fallback">${Array.from({length:36},()=>'<span></span>').join('')}</div><canvas class="cubes-canvas"></canvas></div><figcaption>Experimental geometry · move your pointer to explore.</figcaption><button type="button" class="bits-cube-toggle" data-cube-toggle hidden aria-pressed="false">Pause interactive cubes</button></figure>`);
 return html;
}
