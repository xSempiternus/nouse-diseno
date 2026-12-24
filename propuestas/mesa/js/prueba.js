/* Selector de la prueba: deja elegir el fondo y lo recuerda. No va en el sitio final. */
{
  const O = { mantel: 'Mantel', luz: 'Luz', trama: 'Trama', nada: 'Sin fondo' }, n = document.createElement('nav'); n.className = 'elige'; n.setAttribute('aria-label', 'Fondo de prueba');
  n.innerHTML = '<span>Fondo</span>' + Object.entries(O).map(([k, v]) => `<button type="button" data-f="${k}">${v}</button>`).join(''); document.body.append(n);
  const pon = k => { FONDO.pon(k); n.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.f === k)); try { localStorage.setItem('nous-fondo', k); } catch (e) {} };
  n.addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (b) pon(b.dataset.f); });
  let k = new URLSearchParams(location.search).get('fondo'); try { k = k || localStorage.getItem('nous-fondo'); } catch (e) {} pon(O[k] ? k : 'mantel');
}
