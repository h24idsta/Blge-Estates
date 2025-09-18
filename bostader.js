document.addEventListener('DOMContentLoaded', function() {
  fetch('bostader.json', { cache: 'no-store' })
    .then(function(response) {
      if (!response.ok) throw new Error('Nätverksfel: ' + response.status);
      return response.json();
    })
    .then(function(data) {
      // ---- PROPERTIES (kortlistan) ----
      var properties = data.properties || [];
      var htmlArray = [];

      for (var i = 0; i < properties.length; i++) {
        var p = properties[i];
        var specialClass = p.specialClass ? p.specialClass : '';
        var description = p.description ? p.description : '';

        var cardHtml =
          '<div class="col-lg-4 col-md-6">' +
            '<div class="card h-100 position-relative ' + specialClass + '" data-property-id="' + p.id + '">' +
              '<img src="' + p.image + '" class="card-img-top" alt="' + p.title + '">' +
              '<button class="' + p.buttonClass + ' interest-btn" ' +
                      'data-bs-toggle="tooltip" ' +
                      'data-bs-placement="top" ' +
                      'title="Klicka för att ' + (p.buttonText ? p.buttonText.toLowerCase() : 'välja') + '">' +
                '<i class="' + (p.buttonIcon || 'bi bi-heart') + ' me-2"></i>' + (p.buttonText || 'Intresse') +
              '</button>' +
              '<div class="card-body d-flex flex-column">' +
                '<h5 class="card-title">' + (p.title || '') + '</h5>' +
                '<p class="card-text flex-grow-1">' + description + '</p>' +
                '<p class="text-muted mb-2">' +
                  '<i class="bi bi-geo-alt me-1" data-bs-toggle="tooltip" data-bs-placement="top" title="Plats: ' + (p.location || '') + '"></i>' +
                  (p.location || '') + '<br>' +
                  (p.area || '') + ' • ' + (p.rooms || '') +
                '</p>' +
                '<p class="h5 text-muted mt-auto">' + (p.price || '') + '</p>' +
                '<button class="btn btn-outline-primary mt-2" onclick="showPropertyModal(' + p.id + ')">Se detaljer</button>' +
              '</div>' +
            '</div>' +
          '</div>';

        htmlArray.push(cardHtml);
      }

      var propsContainer = document.getElementById('propertiesContainer');
      if (propsContainer) propsContainer.innerHTML = htmlArray.join('');

      // ---- SERVICES (tabs) ----
      var services = Array.isArray(data.services) ? data.services : [];
      var tabsArray = [];
      var contentArray = [];

      for (var j = 0; j < services.length; j++) {
        var service = services[j] || {};
        var isActive = j === 0 ? 'active' : '';
        var isShow = j === 0 ? 'show active' : '';

        var tabHtml =
          '<li class="nav-item" role="presentation">' +
            '<button class="nav-link ' + isActive + '" ' +
                    'id="' + service.id + '-tab" ' +
                    'data-bs-toggle="tab" ' +
                    'data-bs-target="#' + service.id + '" ' +
                    'type="button" role="tab">' +
              (service.title || '') +
            '</button>' +
          '</li>';

        tabsArray.push(tabHtml);

        var featuresArray = [];
        var feats = Array.isArray(service.features) ? service.features : [];
        for (var k = 0; k < feats.length; k++) {
          featuresArray.push('<li class="list-group-item">' + feats[k] + '</li>');
        }

        var contentHtml =
          '<div class="tab-pane fade ' + isShow + '" id="' + service.id + '" role="tabpanel">' +
            '<div class="row justify-content-center">' +
              '<div class="col-md-8">' +
                '<h4>' + (service.title || '') + '</h4>' +
                '<p>' + (service.description || '') + '</p>' +
                '<ul class="list-group list-group-flush">' +
                  featuresArray.join('') +
                '</ul>' +
              '</div>' +
            '</div>' +
          '</div>';

        contentArray.push(contentHtml);
      }

      var tabsEl = document.getElementById('servicesTabs');
      if (tabsEl) tabsEl.innerHTML = tabsArray.join('');

      var tabsContentEl = document.getElementById('servicesTabContent');
      if (tabsContentEl) tabsContentEl.innerHTML = contentArray.join('');

      // ---- Tooltips ----
      var tooltipElements = document.querySelectorAll('[data-bs-toggle="tooltip"]');
      for (var t = 0; t < tooltipElements.length; t++) {
        new bootstrap.Tooltip(tooltipElements[t]);
      }

      // ---- Modal ----
      window.showPropertyModal = function(propertyId) {
        var property = null;
        for (var x = 0; x < properties.length; x++) {
          if (properties[x].id === propertyId) {
            property = properties[x];
            break;
          }
        }

        if (property) {
          document.getElementById('propertyModalLabel').textContent = property.title || '';
          var img = document.getElementById('propertyImage');
          img.src = property.image || '';
          img.alt = property.title || '';
          document.getElementById('propertyDescription').textContent = property.description || '';
          document.getElementById('propertyLocation').textContent = property.location || '';
          document.getElementById('propertyArea').textContent = property.area || '';
          document.getElementById('propertyRooms').textContent = property.rooms || '';
          document.getElementById('propertyPrice').textContent = property.price || '';

          var modal = new bootstrap.Modal(document.getElementById('propertyDetailsModal'));
          modal.show();
        }
      };
    })
    .catch(function(err) {
      console.error('Fel vid laddning av JSON eller rendering:', err);
    });
});
