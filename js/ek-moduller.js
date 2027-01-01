// NephCase ek modülleri: ana menüye bağlantı ekler. Vaka ekranlarında görünmez.
{
  const pano = document.getElementById('pano');
  const ekle = () => {
    const b = pano.querySelector('.menu.ana .bolumler');
    if (!b || b.querySelector('.ureK')) return;
    const k = document.createElement('div'), d = document.createElement('button');
    k.className = 'ikiz'; d.type = 'button'; d.className = 'uzman ureK';
    d.innerHTML = '<span class="bi"><svg class="sm" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 7v33h33M13 12c4 14 9 20 16 21l3-3h8"/></svg></span><span style="display:flex;flex-direction:column;flex:1;gap:3px"><b>Üre kinetiği simülatörü</b><small>Hemodiyaliz reçetesini değiştirin, dozu canlı izleyin.</small></span>';
    d.addEventListener('click', () => { location.href = 'ure-kinetigi.html' });
    k.append(d); b.append(k);
  };
  new MutationObserver(ekle).observe(pano, { childList: true, subtree: true });
  ekle();
}
