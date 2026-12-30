/* Ajustes de leitura locais, inspirados no jardim digital de Rafael Ramires Baptista. */
(() => {
  const root = document.documentElement, dialog = document.getElementById('acessibilidade');
  const nav = document.querySelector('.nda-main-nav');
  if (!dialog || typeof dialog.showModal !== 'function' || !nav) return;
  const key = 'nerd-de-aluguel-accessibility-v1', themeKey = 'nerd-de-aluguel-theme';
  const defaults = {size:100,font:'default',theme:'dia',spacing:'normal',motion:false};
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(key)) || {}; if (!saved.theme) saved.theme = localStorage.getItem(themeKey); } catch {}
  const preferences = {...defaults,...saved};
  const valid = (v, options, fallback) => options.includes(v) ? v : fallback;
  preferences.size = valid(preferences.size,Array.from({length:11},(_,i)=>100+10*i),100);
  preferences.font = valid(preferences.font,['default','serif','hyperlegible','dyslexic'],'default');
  preferences.theme = valid(preferences.theme,['dia','tarde','noite','contraste'],'dia');
  preferences.spacing = valid(preferences.spacing,['normal','wide'],'normal');
  preferences.motion = preferences.motion === true;
  const q = s => dialog.querySelector(s);
  function save() {try {localStorage.setItem(key,JSON.stringify(preferences)); localStorage.setItem(themeKey,preferences.theme);}catch{}}
  function measure() {root.style.setProperty('--nda-nav-height',Math.ceil(nav.getBoundingClientRect().height)+'px');}
  function apply() {
    root.style.fontSize = preferences.size+'%';
    root.dataset.ndaSize = preferences.size>=150?'large':'normal';
    root.dataset.ndaFont = preferences.font;
    root.dataset.ndaSpacing = preferences.spacing;
    root.dataset.ndaMotion = String(preferences.motion);
    const theme = {dia:'',tarde:'afternoon',noite:'night',contraste:'contrast'}[preferences.theme];
    if (theme) document.body.dataset.theme=theme; else delete document.body.dataset.theme;
    q('output').value=preferences.size+'%';
    q('[data-a11y-size="-10"]').disabled=preferences.size<=100;
    q('[data-a11y-size="10"]').disabled=preferences.size>=200;
    q('[data-a11y-font]').value=preferences.font;
    q('[data-a11y-theme]').value=preferences.theme;
    q('[data-a11y-spacing]').value=preferences.spacing;
    q('[data-a11y-motion]').checked=preferences.motion;
    requestAnimationFrame(measure);
  }
  function change(field,value) {preferences[field]=value;apply();save();}
  let opener;
  document.querySelectorAll('[data-a11y-open]').forEach(button=>{
    button.hidden=false;
    button.addEventListener('click',()=>{opener=button;dialog.showModal();q('[data-a11y-close]').focus();});
  });
  q('[data-a11y-close]').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('close',()=>opener?.focus());
  dialog.querySelectorAll('[data-a11y-size]').forEach(button=>button.addEventListener('click',()=>change('size',Math.max(100,Math.min(200,preferences.size+Number(button.dataset.a11ySize))))));
  for (const field of ['font','theme','spacing']) q('[data-a11y-'+field+']').addEventListener('change',e=>change(field,e.target.value));
  q('[data-a11y-motion]').addEventListener('change',e=>change('motion',e.target.checked));
  q('[data-a11y-reset]').addEventListener('click',()=>{Object.assign(preferences,defaults);apply();save();});
  root.classList.add('nda-enhanced');
  apply();
  if ('ResizeObserver' in window) new ResizeObserver(measure).observe(nav);
  window.addEventListener('resize',measure);
  document.fonts?.ready.then(measure);
})();
