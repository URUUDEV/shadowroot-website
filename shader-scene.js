/* Original Shadowroot WebGL sculpture. No external renderer, textures or requests. */
(() => {
  const host = document.querySelector('.refined-hero, .commercial-intro');
  if (!host) return;
  host.classList.add('shader-scene');
  const canvas = document.createElement('canvas');
  canvas.className = 'shader-atmosphere'; canvas.setAttribute('aria-hidden', 'true');
  host.prepend(canvas);
  const settings = document.createElement('details'); settings.className = 'scene-preferences';
  const trigger = document.createElement('summary'); trigger.textContent = 'Background appearance';
  const panel = document.createElement('div'); panel.className = 'scene-preferences-panel';
  const label = document.createElement('p'); label.textContent = 'Choose your atmosphere';
  const group = document.createElement('div'); group.setAttribute('role', 'group'); group.setAttribute('aria-label', 'Background appearance');
  const status = document.createElement('p'); status.className = 'scene-preferences-status'; status.setAttribute('role', 'status');
  panel.append(label, group, status); settings.append(trigger, panel);
  (document.querySelector('.refined-display-body') || host).append(settings);
  settings.addEventListener('keydown', event => { if (event.key === 'Escape' && settings.open) { settings.open=false; trigger.focus(); } });
  document.addEventListener('pointerdown', event => { if (!settings.contains(event.target)) settings.open=false; }, {passive:true});
  let mode = 'subtle', frame = 0, visible = false, lost = false, printing = false, time = 0, previous = 0, lastDraw = 0;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)'), fine = matchMedia('(hover:hover) and (pointer:fine)');
  const pointer = [0, 0];
  for (const [id, text] of [['ambient', 'Ambient'], ['subtle', 'Subtle'], ['still', 'Still']]) {
    const button = document.createElement('button'); button.type = 'button'; button.textContent = text; button.dataset.appearance = id;
    button.addEventListener('click', () => { mode = id; sync(); }); group.append(button);
  }
  const gl = !navigator.connection?.saveData ? canvas.getContext('webgl', {alpha:true, antialias:false, depth:false, powerPreference:'low-power'}) : null;
  const vertex = 'attribute vec2 position;void main(){gl_Position=vec4(position,0.,1.);}';
  const fragment = `precision mediump float;
uniform vec2 resolution;uniform vec2 pointer;uniform float time;
mat2 turn(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float sculpture(vec3 p){p.xy=turn(.58+pointer.x*.12)*p.xy;p.yz=turn(.65+sin(time*.13)*.13+pointer.y*.1)*p.yz;p.y+=.16*sin(p.x*2.4+time*.2);vec2 q=vec2(length(p.xz)-1.12,p.y);return (length(vec2(q.x,q.y*2.1))-.23)*.45;}
void main(){vec2 uv=(gl_FragCoord.xy-.5*resolution)/resolution.y;vec3 ro=vec3(0.,.1,4.2),rd=normalize(vec3(uv*2.9,-3.));float t=0.;vec3 p=ro;float hit=0.;
for(int i=0;i<54;i++){p=ro+rd*t;float d=sculpture(p);if(d<.004){hit=1.;break;}t+=d;if(t>7.)break;}
vec3 col=vec3(.025,.055,.06);float alpha=0.;if(hit>.5){vec2 e=vec2(.008,0.);vec3 n=normalize(vec3(sculpture(p+e.xyy)-sculpture(p-e.xyy),sculpture(p+e.yxy)-sculpture(p-e.yxy),sculpture(p+e.yyx)-sculpture(p-e.yyx)));vec3 light=normalize(vec3(-.5,1.,2.));float diffuse=max(dot(n,light),0.);float rim=pow(1.-max(dot(n,-rd),0.),2.);float spec=pow(max(dot(reflect(-light,n),-rd),0.),28.);float bands=.5+.5*sin(p.x*8.+p.z*5.);col=vec3(.06,.11,.12)+vec3(.17,.28,.26)*diffuse+vec3(.55,.7,.62)*spec+vec3(.12,.44,.37)*rim;col+=bands*.018;alpha=.95;}gl_FragColor=vec4(col*alpha,alpha);}`;
  let program;
  function compile(type, source) {
    const shader = gl.createShader(type); gl.shaderSource(shader, source); gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) { gl.deleteShader(shader); throw Error('Shader unavailable'); }
    return shader;
  }
  try {
    if (gl) {
      const vs = compile(gl.VERTEX_SHADER, vertex), fs = compile(gl.FRAGMENT_SHADER, fragment);
      program = gl.createProgram(); gl.attachShader(program, vs); gl.attachShader(program, fs); gl.linkProgram(program);
      gl.deleteShader(vs); gl.deleteShader(fs);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error('Shader unavailable');
      gl.useProgram(program);
      const buffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]), gl.STATIC_DRAW);
      const attribute = gl.getAttribLocation(program, 'position'); gl.enableVertexAttribArray(attribute); gl.vertexAttribPointer(attribute, 2, gl.FLOAT, false, 0, 0);
      host.dataset.shader = 'ready';
    }
  } catch { program = null; }
  const locations = program ? Object.fromEntries(['resolution','pointer','time'].map(name => [name, gl.getUniformLocation(program, name)])) : {};
  const canMove = () => program && !lost && !printing && visible && !document.hidden && !reduced.matches && mode !== 'still' && !navigator.connection?.saveData && !document.querySelector('[data-scene-toggle][aria-pressed="false"]');
  function draw() {
    if (!program || lost || printing) return;
    const width = Math.min(720, Math.round(host.clientWidth * .7)), height = Math.min(480, Math.round(host.clientHeight));
    if (canvas.width !== width || canvas.height !== height) { canvas.width = width; canvas.height = height; gl.viewport(0, 0, width, height); }
    gl.uniform2f(locations.resolution, width, height); gl.uniform2f(locations.pointer, ...pointer); gl.uniform1f(locations.time, time); gl.drawArrays(gl.TRIANGLES, 0, 6);
  }
  function tick(now) {
    frame = 0; if (!canMove()) return;
    if (now - lastDraw >= 1000 / 24) { time += previous ? Math.min((now-previous)/1000,.1) : 0; previous = now; lastDraw = now; draw(); }
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame); frame = 0; previous = 0;
    host.dataset.atmosphere = mode;
    group.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.appearance === mode)));
    status.textContent = !program || lost ? 'Static atmosphere · graphics unavailable.' : reduced.matches ? 'Reduced motion · sculpture held still.' : mode === 'still' ? 'Sculpture held still.' : 'Decorative motion follows your motion preference.';
    draw(); if (canMove()) frame = requestAnimationFrame(tick);
    host.dataset.shaderMotion = canMove() ? 'playing' : 'still';
  }
  new IntersectionObserver(entries => { visible = entries[0].isIntersecting; sync(); }, {rootMargin:'80px'}).observe(host);
  host.addEventListener('pointermove', event => { if (!fine.matches || !canMove()) return; const r=host.getBoundingClientRect(); pointer[0]=(event.clientX-r.left)/r.width-.5; pointer[1]=(event.clientY-r.top)/r.height-.5; }, {passive:true});
  canvas.addEventListener('webglcontextlost', event => { event.preventDefault(); lost=true; host.dataset.shader='fallback'; sync(); });
  // A lost context falls back for this page visit; reload may restore graphics.
  reduced.addEventListener('change', sync); document.addEventListener('visibilitychange', sync);
  document.addEventListener('shadowroot-motion-change', () => queueMicrotask(sync));
  window.addEventListener('resize', sync, {passive:true});
  window.addEventListener('beforeprint', () => { printing=true; sync(); });
  window.addEventListener('afterprint', () => { printing=false; sync(); });
  window.addEventListener('pagehide', () => { cancelAnimationFrame(frame); });
  window.addEventListener('pageshow', sync);
  sync();
})();
