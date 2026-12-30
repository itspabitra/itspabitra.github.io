{ // Freight estimator demo. The rates are made up for illustration.
  const g = id => document.getElementById(id), t = g('est-t'), d = g('est-d');
  if (t && d) {
    const rs = n => '₹' + (Math.round(n / 10) * 10).toLocaleString('en-IN');
    const run = () => {
      const T = +t.value, D = +d.value;
      const r = (3000 + 38 * D * (0.55 + T / 55)) / T + 180;
      g('est-to').textContent = T + ' tonnes';
      g('est-do').textContent = D.toLocaleString('en-IN') + ' km';
      g('est-r').textContent = rs(r);
      g('est-g').textContent = 'Typical quotes: ' + rs(r * 0.9) + ' to ' + rs(r * 1.2);
    };
    t.addEventListener('input', run); d.addEventListener('input', run); run();
  }
}

{ // Click a certificate to see it larger.
  const z = document.getElementById('zoom');
  if (z && z.showModal) {
    document.querySelectorAll('a.zoom').forEach(a => a.addEventListener('click', e => {
      e.preventDefault();
      const i = z.querySelector('img'), s = a.querySelector('img');
      i.src = s.src; i.alt = s.alt; z.showModal();
    }));
    z.querySelector('button').addEventListener('click', () => z.close());
    z.addEventListener('click', e => { if (e.target === z) z.close(); });
  }
}
