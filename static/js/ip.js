// Insanidad Pública: pequeños ajustes de lectura, sin dependencias.
(function () {
  var cuerpo = document.querySelector('.cuerpo');
  if (!cuerpo) return;

  // Párrafos que solo tienen un número ("1", "2"...) se muestran como separadores de sección.
  cuerpo.querySelectorAll(':scope > p, blockquote > p').forEach(function (p) {
    if (/^\s*\d{1,2}\s*$/.test(p.textContent)) {
      p.classList.add('num-seccion');
      p.setAttribute('role', 'separator');
      p.setAttribute('aria-label', 'Parte ' + p.textContent.trim());
    }
  });

  // Poesía: cada línea separada por <br> pasa a ser un verso con sangría francesa.
  if (document.querySelector('.genero-poesia')) {
    cuerpo.querySelectorAll('blockquote p').forEach(function (p) {
      if (p.classList.contains('num-seccion') || !p.querySelector('br')) return;
      var partes = p.innerHTML.split(/<br\s*\/?>\s*/i);
      p.innerHTML = partes
        .filter(function (l) { return l.trim() !== ''; })
        .map(function (l) {
          var t = l.trim();
          if (/^\d{1,2}$/.test(t)) return '<span class="verso num-seccion" role="separator" aria-label="Parte ' + t + '">' + t + '</span>';
          return '<span class="verso">' + t + '</span>';
        })
        .join('');
    });
  }
})();
