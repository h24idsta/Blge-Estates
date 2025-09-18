// indexet.js
// MVC-struktur: JSON = Model (data), HTML = View (layout), JS = Controller (logik)

document.addEventListener('DOMContentLoaded', function () {
    fetch('bostader.json', { cache: 'no-store' })
      .then(function (response) {
        if (!response.ok) throw new Error('Nätverksfel: ' + response.status);
        return response.json();
      })
      .then(function (data) {
        var list = (data && data.properties) ? data.properties : [];
        var carouselContent = document.getElementById('carouselContent');
        var carouselIndicators = document.getElementById('carouselIndicators');
  
        for (var i = 0; i < list.length; i++) {
          var bostad = list[i];
  
          // Skapa indikator (strecken under karusellen)
          var indicator = document.createElement('button');
          indicator.type = 'button';
          indicator.setAttribute('data-bs-target', '#carouselStart');
          indicator.setAttribute('data-bs-slide-to', String(i));
          indicator.setAttribute('aria-label', 'Slide ' + (i + 1));
          if (i === 0) {
            indicator.classList.add('active');
            indicator.setAttribute('aria-current', 'true');
          }
          carouselIndicators.appendChild(indicator);
  
          // Skapa en slide
          var item = document.createElement('div');
          item.className = 'carousel-item' + (i === 0 ? ' active' : '');
          item.innerHTML =
            '<img src="' + (bostad.image || '') + '" alt="' + (bostad.title || '') + '" class="d-block w-100" style="max-height:400px; width:100%; object-fit:cover;">' +
            '<div class="carousel-caption d-none d-md-block">' +
              '<h3>' + (bostad.title || '') + '</h3>' +
              '<p><strong>' + (bostad.description || '') + '</strong></p>' +
              '<p><strong>' + (bostad.price || '') + '</strong> – ' +
                (bostad.location || '') + ', ' + (bostad.area || '') + ', ' + (bostad.rooms || '') + '</p>' +
              (bostad.buttonText
                ? '<a href="#" class="' + (bostad.buttonClass || 'btn btn-primary') + '">' +
                    (bostad.buttonIcon ? '<i class="' + bostad.buttonIcon + '"></i> ' : '') +
                    bostad.buttonText +
                  '</a>'
                : ''
              ) +
            '</div>';
  
          carouselContent.appendChild(item);
        }
      })
      .catch(function (err) {
        console.error('Fel vid laddning av JSON:', err);
      });
  });
  