// contact.js
// MVC: contact.json (Model) -> contact.html (View) -> contact.js (Controller)

document.addEventListener('DOMContentLoaded', function () {
    fetch('contact.json', { cache: 'no-store' })
      .then(function (res) {
        if (!res.ok) throw new Error('Nätverksfel: ' + res.status);
        return res.json();
      })
      .then(function (cfg) {
        // Rubrik och knapptext
        var h = document.getElementById('contactHeading');
        var btn = document.getElementById('contactSubmit');
        if (cfg.heading && h) h.textContent = cfg.heading;
        if (cfg.submitText && btn) btn.innerHTML = '<i class="bi bi-send me-2"></i>' + cfg.submitText;
  
        // Bygg fält
        var wrap = document.getElementById('contactFields');
        var fields = (cfg && Array.isArray(cfg.fields)) ? cfg.fields : [];
        for (var i = 0; i < fields.length; i++) {
          var f = fields[i];
          var colClass = f.col ? (f.col + ' mb-3') : 'col-12 mb-3';
          var requiredAttr = f.required ? 'required' : '';
          var invalidMsg = f.required ? '<div class="invalid-feedback">Fyll i: ' + (f.label || f.id) + '.</div>' : '';
  
          var html = '';
  
          if (f.type === 'checkbox') {
            html =
              '<div class="' + colClass + '">' +
                '<div class="form-check">' +
                  '<input class="form-check-input" type="checkbox" id="' + f.id + '" ' + requiredAttr + '>' +
                  '<label class="form-check-label" for="' + f.id + '">' + (f.label || f.id) + '</label>' +
                  (f.required ? '<div class="invalid-feedback">Du måste godkänna.</div>' : '') +
                '</div>' +
              '</div>';
          } else if (f.type === 'textarea') {
            html =
              '<div class="' + colClass + '">' +
                '<label for="' + f.id + '" class="form-label">' + (f.label || f.id) + '</label>' +
                '<textarea class="form-control" id="' + f.id + '" rows="' + (f.rows || 4) + '" ' + requiredAttr + '></textarea>' +
                invalidMsg +
              '</div>';
          } else {
            html =
              '<div class="' + colClass + '">' +
                '<label for="' + f.id + '" class="form-label">' + (f.label || f.id) + '</label>' +
                '<input type="' + (f.type || 'text') + '" class="form-control" id="' + f.id + '" ' +
                  (f.placeholder ? 'placeholder="' + f.placeholder + '" ' : '') + requiredAttr + '>' +
                invalidMsg +
              '</div>';
          }
  
          wrap.innerHTML += html;
        }
  
        // Bootstrap validering (enkel)
        var form = document.getElementById('contactForm');
        var ok = document.getElementById('contactOk');
        form.addEventListener('submit', function (e) {
          if (!form.checkValidity()) {
            e.preventDefault();
            e.stopPropagation();
          } else {
            e.preventDefault(); // demo-läge
            if (ok) {
              ok.classList.remove('d-none');
              ok.focus();
            }
            form.reset();
            form.classList.remove('was-validated');
            return;
          }
          form.classList.add('was-validated');
        }, false);
      })
      .catch(function (err) {
        console.error('Fel vid laddning av kontaktformulär:', err);
      });
  });
  