/* MVC
   Model (M): about.json
   View  (V): about.html (containers: #propertiesContainer, #workingHoursContainer)
   Controller (C): about.js (hämtar M, bygger HTML-strängar, lägger i V) */

   document.addEventListener('DOMContentLoaded', function () {
    fetch('about.json', { cache: 'no-store' })
      .then(function (res) { return res.json(); })
      .then(function (data) {
        // Rendera mäklare (cards)
        var agents = data.agents || [];
        var cardsHtml = '';
        for (var i = 0; i < agents.length; i++) {
          var a = agents[i];
          cardsHtml +=
            '<div class="col-lg-3 col-md-4 col-sm-6">' +
              '<div class="card h-100 position-relative">' +
                '<img src="' + a.image + '" class="card-img-top" alt="' + a.name + '">' +
                '<button class="' + a.buttonClass + ' interest-btn text-nowrap">' +
                  '<i class="' + a.buttonIcon + ' me-2"></i>' + a.buttonText +
                '</button>' +
                '<div class="card-body d-flex flex-column">' +
                  '<h5 class="card-title">' + a.name + '</h5>' +
                  '<p class="text-muted mb-2">' +
                    '<i class="bi bi-geo-alt me-1"></i>' + a.location + '<br>' +
                    a.experience +
                  '</p>' +
                  '<p class="h5 text-muted mt-auto mb-0">' + a.phone + '</p>' +
                '</div>' +
              '</div>' +
            '</div>';
        }
        document.getElementById('propertiesContainer').innerHTML = cardsHtml;
  
        // Rendera arbetstider (Bootstrap list-group)
        var working = data.workingHours || [];
        var listHtml = '';
        for (var j = 0; j < working.length; j++) {
          var w = working[j];
          var badgeClass = (w.status === 'available') ? 'bg-success'
                         : (w.status === 'busy')      ? 'bg-danger'
                         : 'bg-warning';
          listHtml +=
            '<div class="list-group-item list-group-item-action">' +
              '<div class="d-flex w-100 justify-content-between align-items-center">' +
                '<h5 class="mb-1">' + w.agent + '</h5>' +
                '<span class="badge ' + badgeClass + '">' + w.statusText + '</span>' +
              '</div>' +
              '<p class="mb-1"><i class="bi bi-clock me-2"></i>' + w.schedule + '</p>' +
              '<small class="text-muted">' + w.availability + '</small>' +
            '</div>';
        }
        document.getElementById('workingHoursContainer').innerHTML = listHtml;
      });
  });
  