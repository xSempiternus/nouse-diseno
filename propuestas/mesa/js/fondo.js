/* Fondo en movimiento de la entrada de La mesa (prueba). Tres ideas: mantel, luz y trama.
   Vive detrás de todo, reacciona al giro de la mesa y se apaga cuando la cámara llega al puesto. */
window.FONDO = (() => {
  const raiz = document.documentElement, lienzo = document.createElement('canvas'); lienzo.id = 'fondo'; lienzo.setAttribute('aria-hidden', 'true'); document.body.prepend(lienzo);
  const gl = lienzo.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'low-power' });
  const quieto = matchMedia('(prefers-reduced-motion: reduce)'), tactil = matchMedia('(hover:none) and (pointer:coarse)').matches;
  if (!gl) { lienzo.remove(); return { mueve() {}, pon() {}, cual: () => 'nada' }; }

  const CAB = `precision highp float;
uniform vec2 tam,cen; uniform float dpr,t,rad,torsion,noche,zeta; uniform vec3 base;
float h1(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float ru(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
vec2 punto(){return vec2(gl_FragCoord.x,tam.y*dpr-gl_FragCoord.y)/dpr;}
float apoyo(vec2 p){float r=length(p-cen-vec2(0.,rad*.03))-rad;return exp(-max(r,0.)/(rad*.05))*max(0.,1.-zeta*3.);}
`;
  const FS = {
    /* Mantel a cuadros: la tela ondea sola y, al girar la mesa, se arruga y se tuerce con ella */
    mantel: `
float tela(vec2 p){
  float a=ru(p/210.+vec2(t*.10,-t*.06)),b=ru(p/120.+vec2(-t*.08,t*.11)+a*1.7);
  vec2 v=p-cen;float r=length(v),an=atan(v.y,v.x);
  float pl=sin(an*11.+(r-rad)*.016*sign(torsion)+a*5.)*exp(-max(r-rad,0.)/(rad*.75))*min(abs(torsion)*2.4,1.);
  return a*1.15+b*.55+pl*.42;
}
void main(){
  vec2 p=punto(),v=p-cen;float r=length(v);
  float e=3.,f0=tela(p);vec2 g=vec2(tela(p+vec2(e,0))-f0,tela(p+vec2(0,e))-f0)/e;
  float gi=torsion*exp(-max(r-rad,0.)/(rad*.8));v=mat2(cos(gi),-sin(gi),sin(gi),cos(gi))*v;
  vec2 q=v+g*1500.; q=mat2(.978,.208,-.208,.978)*q;
  float L=clamp(rad*.27,44.,74.);vec2 c=abs(fract(q/(2.*L))-.5)*2.*L;
  vec2 s=smoothstep(-.8,.8,c-L*.5);
  float hilo=(s.x+s.y)*.5;
  vec3 tono=mix(vec3(.665,.750,.640),vec3(.150,.225,.180),noche);
  vec3 col=mix(base*mix(1.035,1.,noche),tono,hilo*.72);
  float luz=dot(g,normalize(vec2(-.6,-.8)))*mix(17.,30.,noche);
  col*=1.+clamp(luz,mix(-.095,-.2,noche),.2);
  col*=1.-apoyo(p)*mix(.26,.5,noche);
  gl_FragColor=vec4(col,1.);
}`,
    /* Luz de ventana: sombras de hojas que se mueven con el viento */
    luz: `
uniform sampler2D hojas;
float capa(vec2 p,float esc,float bl,vec2 corr,float fase){
  vec2 u=p/esc+corr;float vi=sin(t*.55+fase)+.5*sin(t*1.27+fase*2.3);
  float n=ru(p/260.+vec2(t*.22,fase));
  u+=vec2(vi*.012+(n-.5)*.05,(ru(p/200.+vec2(fase,t*.27))-.5)*.035);
  float o=0.;for(int i=0;i<6;i++){float a=float(i)*1.047;o+=texture2D(hojas,u+vec2(cos(a),sin(a))*bl).r;}
  return o/6.;
}
void main(){
  vec2 p=punto();p+=(p-cen)*-.02*torsion;
  float m=max(tam.x*.62,tam.y*.95);
  float a=capa(p,m*1.05,.0035,vec2(.02,.0),0.),b=capa(p,m*.72,.011,vec2(.37,.21),2.1),c=capa(p,m*1.5,.017,vec2(.55,.48),4.4);
  float paso=(1.-a*.86)*(1.-b*.62)*(1.-c*.55);
  /* la ventana: cuatro vidrios inclinados */
  vec2 w=mat2(.94,-.34,.20,.98)*(p-vec2(tam.x*.5,tam.y*.46));vec2 med=vec2(max(tam.x*.47,250.),tam.y*.47);
  float bo=26.;vec2 d=smoothstep(-bo,bo,med-abs(w));float vid=d.x*d.y;
  vec2 tr=vec2(med.x*.5,med.y);float tx=abs(mod(w.x+tr.x*.5+tr.x*20.,tr.x)-tr.x*.5);
  vid*=smoothstep(2.,20.,tx)*smoothstep(2.,20.,abs(w.y+med.y*.12));
  float l=vid*paso;
  vec3 som=mix(vec3(.735,.775,.725),vec3(.050,.070,.062),noche),cla=mix(vec3(.945,.935,.850),vec3(.215,.290,.235),noche);
  vec3 col=mix(som,cla,l);
  col*=1.-apoyo(p-vec2(10.,14.))*mix(.22,.5,noche);
  col+=(h1(gl_FragCoord.xy)-.5)*.008;
  gl_FragColor=vec4(col,1.);
}`,
    /* Trama de imprenta: un trabajo de Nous, enorme, hecho de puntos de tinta. Una ola que sale de la mesa trae el siguiente */
    trama: `
uniform sampler2D ia,ib;uniform float ra,rb,ola;uniform vec3 ta,tb;
float mira(sampler2D s,vec2 p,float ra){
  float k=max(tam.x/ra,tam.y)*1.06;vec2 q=(p-tam*.5+vec2(sin(t*.11),cos(t*.09))*tam*.022)/vec2(k*ra,k)+.5;return texture2D(s,q).r;}
void main(){
  vec2 p=punto();float P=tam.x<701.?8.:10.;
  float an=.42+torsion*.10;mat2 R=mat2(cos(an),-sin(an),sin(an),cos(an));vec2 v=R*(p-cen);
  vec2 ce=(floor(v/P)+.5)*P;vec2 pc=ce*R+cen;
  float fr=length(pc-cen)-ola*(length(tam)*1.15+200.)+100.;
  float m=smoothstep(60.,-60.,fr),anillo=exp(-fr*fr/9000.)*step(.001,ola)*step(ola,.999);
  float os=1.-mix(mira(ia,pc,ra),mira(ib,pc,rb),m);
  os=os*(.93+.07*sin(t*1.1+ru(pc/90.)*9.))+anillo*.28;
  float rr=P*.69*sqrt(clamp(os,0.,1.));
  float pt=smoothstep(.75,-.75,length(v-ce)-rr)*step(.4,rr);
  vec3 tin=mix(ta,tb,m);float cerca=1.-smoothstep(1.,1.3,length(p-cen)/rad);tin=mix(base,tin,mix(mix(.13,.18,noche),.42,cerca));
  vec3 col=mix(base,tin,pt);
  col*=1.-apoyo(p)*mix(.16,.4,noche);
  gl_FragColor=vec4(col,1.);
}`
  };
  const comp = (tipo, s) => { const o = gl.createShader(tipo); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error('fondo:', gl.getShaderInfoLog(o)); return o; };
  const PG = {};
  function programa(n) {
    if (PG[n]) return PG[n]; const p = gl.createProgram(), u = {};
    gl.attachShader(p, comp(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}')); gl.attachShader(p, comp(gl.FRAGMENT_SHADER, CAB + FS[n])); gl.bindAttribLocation(p, 0, 'a'); gl.linkProgram(p);
    return PG[n] = { p, u: k => k in u ? u[k] : (u[k] = gl.getUniformLocation(p, k)) };
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const textura = (src, rep) => {
    const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
    for (const k of ['S', 'T']) gl.texParameteri(gl.TEXTURE_2D, gl['TEXTURE_WRAP_' + k], rep ? gl.REPEAT : gl.CLAMP_TO_EDGE);
    if (rep) gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, rep ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); return x;
  };

  /* ---- las ramas se dibujan una vez, con hojas de verdad (largas, con punta) ---- */
  let hojas = null;
  function ramas() {
    if (hojas) return hojas; const n = 1024, c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, n, n); x.fillStyle = x.strokeStyle = '#fff'; x.lineCap = 'round';
    let s = 7; const az = () => (s = s * 16807 % 2147483647) / 2147483647;
    const vez = (px, py, f) => { for (const i of [-n, 0, n]) for (const j of [-n, 0, n]) { x.save(); x.translate(px + i, py + j); f(); x.restore(); } };
    const hoja = (px, py, a, l) => { const w = l * (.15 + az() * .07), cu = (az() - .5) * l * .25; vez(px, py, () => { x.rotate(a); x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(l * .25, -w + cu * .4, l * .7, -w + cu, l, cu); x.bezierCurveTo(l * .7, w + cu, l * .3, w + cu * .4, 0, 0); x.fill(); }); };
    const rama = (px, py, a, largo, g) => {
      const pasos = Math.round(largo / 26); for (let i = 0; i < pasos; i++) {
        const nx = px + Math.cos(a) * 26, ny = py + Math.sin(a) * 26, ax = px, ay = py; vez(0, 0, () => { x.lineWidth = Math.max(1.5, g * (1 - i / pasos)); x.beginPath(); x.moveTo(ax, ay); x.lineTo(nx, ny); x.stroke(); });
        px = nx; py = ny; a += (az() - .5) * .22 + .012; const l = 62 + az() * 56 - i * .8; hoja(px, py, a + .55 + az() * .5, l); hoja(px, py, a - .55 - az() * .5, l * .95);
        if (g > 5 && i % 6 === 4) rama(px, py, a + (i % 12 === 4 ? .8 : -.8), largo * .42, g * .55);
      } hoja(px, py, a, 80);
    };
    rama(60, 90, .55, 760, 8); rama(980, 560, 2.75, 620, 7); rama(330, 1010, -.75, 420, 5);
    return hojas = textura(c, true);
  }

  /* ---- trabajos para la trama: figuras simples que se reconocen en grande ---- */
  const TR = window.FONDO_TRAMA || [], tr = []; let ta = 0, ola = 1, desde = 0;
  function pide(i) {
    if (tr[i]) return tr[i]; const o = tr[i] = { ok: false, d: TR[i] }, im = new Image();
    im.onload = () => {
      const c = document.createElement('canvas'), r = o.d.r || im.naturalWidth / im.naturalHeight, h = 512, w = Math.round(h * r); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true });
      x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); const k = (o.d.k || 1) * Math.max(w / im.naturalWidth, h / im.naturalHeight), iw = im.naturalWidth * k, ih = im.naturalHeight * k; x.drawImage(im, (w - iw) * (o.d.x ?? .5), (h - ih) * (o.d.y ?? .5), iw, ih);
      const d = x.getImageData(0, 0, w, h), q = d.data, co = o.d.c || 1; for (let j = 0; j < q.length; j += 4) { let l = (q[j] * .3 + q[j + 1] * .59 + q[j + 2] * .11) / 255; l = Math.max(0, Math.min(1, (l - .5) * co + .5 + (o.d.b || 0))); q[j] = q[j + 1] = q[j + 2] = (o.d.inv ? 1 - l : l) * 255; }
      x.putImageData(d, 0, 0); o.t = textura(c); o.r = r; o.ok = true; despierta();
    }; im.src = o.d.s; return o;
  }

  /* ---- estado que manda la mesa ---- */
  let cual = 'nada', W = 0, H = 0, dpr = 1, raf = 0, ult = 0, t = 20, z = 0, cx = 0, cy = 0, rd = 1, giroA = null, tor = 0, vt = 0, colB = [1, 1, 1], sucio = true, techo = 0;
  const hexa = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  function mide() { W = innerWidth; H = innerHeight; techo = document.getElementById('tabla').getBoundingClientRect().top; const tope = cual === 'luz' ? .6 : tactil ? 1.5 : 1.25; dpr = Math.min(devicePixelRatio || 1, tope); if (cual === 'luz') dpr = tope; lienzo.width = Math.round(W * dpr); lienzo.height = Math.round(H * dpr); sucio = true; }
  const visible = () => cual !== 'nada' && !document.hidden && z < .985 && (raiz.dataset.vista || 'mesa') === 'mesa';
  function despierta() { sucio = true; if (!raf) raf = requestAnimationFrame(cuadro); }
  function cuadro(a) {
    raf = 0; if (!visible()) { ult = 0; return; } raf = requestAnimationFrame(cuadro);
    const min = tactil ? 30 : 15; if (ult && a - ult < min) return; const dt = ult ? Math.min(.06, (a - ult) / 1000) : .016; ult = a;
    if (quieto.matches) { tor = vt = 0; if (!sucio) { cancelAnimationFrame(raf); raf = 0; return; } } else { t += dt; const n = dt * 60; vt += (-tor * .02 - vt * .13) * n; tor += vt * n; tor = Math.max(-.9, Math.min(.9, tor)); }
    pinta(a); sucio = false;
  }
  function pinta(a) {
    const g = programa(cual), u = g.u; gl.useProgram(g.p); gl.viewport(0, 0, lienzo.width, lienzo.height); const no = raiz.dataset.modo === 'noche';
    gl.uniform2f(u('tam'), W, H); gl.uniform2f(u('cen'), cx, cy + techo); gl.uniform1f(u('dpr'), dpr); gl.uniform1f(u('t'), t); gl.uniform1f(u('rad'), rd); gl.uniform1f(u('torsion'), tor); gl.uniform1f(u("zeta"), z); gl.uniform1f(u('noche'), no ? 1 : 0); gl.uniform3fv(u('base'), colB);
    if (cual === 'luz') { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, ramas()); gl.uniform1i(u('hojas'), 0); }
    if (cual === 'trama') {
      const sig = (ta + 1) % TR.length, A = pide(ta), B = pide(sig); if (!A.ok) return; if (!desde) desde = a;
      if (ola >= 1) ola = 0; let o = 0; if (B.ok && !quieto.matches) { o = (a - desde - 5200) / 2600; if (o >= 1) { ta = sig; desde = a; o = 0; } }
      o = Math.max(0, o); const X = ta === sig && o === 0 ? B : pide(ta), Y = pide((ta + 1) % TR.length), YY = Y.ok ? Y : X;
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, X.t); gl.uniform1i(u('ia'), 0); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, YY.t); gl.uniform1i(u('ib'), 1);
      gl.uniform1f(u('ra'), X.r); gl.uniform1f(u('rb'), YY.r); gl.uniform1f(u('ola'), o); gl.uniform3fv(u('ta'), hexa(X.d[no ? 'n' : 'd'])); gl.uniform3fv(u('tb'), hexa(YY.d[no ? 'n' : 'd']));
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  const color = () => { colB = raiz.dataset.modo === 'noche' ? hexa('#121815') : hexa('#cdd3c8'); despierta(); };
  new MutationObserver(color).observe(raiz, { attributes: true, attributeFilter: ['data-modo', 'data-vista'] });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) despierta(); });
  addEventListener('resize', () => { mide(); despierta(); });
  color();
  return {
    mueve(nz, giro, x, y, r) {
      const d = giroA === null ? 0 : giro - giroA; giroA = giro; if (Math.abs(d) < 2 && nz < .9) vt += Math.max(-.05, Math.min(.05, -d * .085));
      if (z !== nz || cx !== x || cy !== y) { z = nz; cx = x; cy = y; rd = r; const o = Math.max(0, Math.min(1, (1 - z) / .5)); lienzo.style.opacity = o * o * (3 - 2 * o); } if (visible()) { sucio = true; if (!raf) raf = requestAnimationFrame(cuadro); }
    },
    pon(n) { cual = n; raiz.dataset.fondo = n; desde = 0; mide(); despierta(); }, cual: () => cual
  };
})();
