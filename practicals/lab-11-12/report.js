'use strict';
/* Reports the browser's cascade result to the parent page. It never sets a colour itself:
   the checkboxes only enable/disable a stylesheet, the inline attribute or the .urgent class. */
const msg = document.getElementById('msg');
const sheets = [[document.getElementById('ext'), 'external.css'], [document.getElementById('int'), 'internal <style>']];
const inlineStyle = msg.getAttribute('style');
const resolve = v => { const t = document.createElement('i'); t.style.color = v; document.body.appendChild(t); const c = getComputedStyle(t).color; t.remove(); return c; };
const spec = s => '0,' + (s.match(/#/g) || []).length + ',' + (s.match(/\./g) || []).length + ',' + (/^[a-z]/i.test(s) ? 1 : 0);

function report() {
  const color = getComputedStyle(msg).color, rules = [];
  sheets.forEach(([el, src]) => {
    if (el.media === 'not all') return;
    let list = []; try { list = [...el.sheet.cssRules]; } catch (e) { /* unreadable on file:// */ }
    list.forEach(r => { if (r.selectorText && msg.matches(r.selectorText) && r.style.color)
      rules.push({ src, sel: r.selectorText, spec: spec(r.selectorText), val: r.style.color, imp: r.style.getPropertyPriority('color') === 'important' }); });
  });
  if (msg.hasAttribute('style')) rules.push({ src: 'inline style', sel: 'style="..."', spec: '1,0,0,0', val: msg.style.color, imp: false });
  const win = rules.find(r => resolve(r.val) === color);   // winner = the declaration the browser actually applied
  if (win) { win.win = true; win.why = win.imp ? '!important declarations beat all normal declarations.' : win.src === 'inline style' ? 'Inline styles (1,0,0,0) outrank every selector.' : 'It has the highest specificity among normal rules; on a tie the later rule in source order wins.'; }
  parent.postMessage({ type: 'cascade-result', color, rules }, '*');
}
addEventListener('message', e => {
  const d = e.data; if (!d || d.type !== 'cascade-set') return;
  sheets[0][0].media = d.o.ext ? 'all' : 'not all';
  sheets[1][0].media = d.o.int ? 'all' : 'not all';
  if (d.o.inl) msg.setAttribute('style', inlineStyle || 'color: orange'); else msg.removeAttribute('style');
  msg.classList.toggle('urgent', !!d.o.imp);
  report();
});
if (parent === window) addEventListener('load', report);
