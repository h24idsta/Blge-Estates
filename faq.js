// faq.js – hämtar frågor/svar från faq.json och bygger en Bootstrap-accordion
function loadFAQ() {
    fetch('faq.json', { cache: 'no-store' })
      .then(function (res) {
        if (!res.ok) throw new Error('Fel vid hämtning av FAQ: ' + res.status);
        return res.json();
      })
      .then(function (items) {
        var acc = document.getElementById('faqAccordion');
        if (!acc || !Array.isArray(items)) return;
  
        // Töm ifall något redan finns
        acc.innerHTML = '';
  
        for (var i = 0; i < items.length; i++) {
          var q = items[i].question || 'Fråga';
          var a = items[i].answer || '';
          var collapseId = 'faqCollapse' + i;
          var headingId = 'faqHeading' + i;
          var showClass = (i === 0) ? ' show' : ''; // första öppen
  
          acc.innerHTML +=
            '<div class="accordion-item">' +
              '<h2 class="accordion-header" id="' + headingId + '">' +
                '<button class="accordion-button' + (i === 0 ? '' : ' collapsed') + '" type="button" ' +
                        'data-bs-toggle="collapse" data-bs-target="#' + collapseId + '" ' +
                        'aria-expanded="' + (i === 0 ? 'true' : 'false') + '" aria-controls="' + collapseId + '">' +
                  q +
                '</button>' +
              '</h2>' +
              '<div id="' + collapseId + '" class="accordion-collapse collapse' + showClass + '" ' +
                   'aria-labelledby="' + headingId + '" data-bs-parent="#faqAccordion">' +
                '<div class="accordion-body">' + a + '</div>' +
              '</div>' +
            '</div>';
        }
      })
      .catch(function (err) {
        console.error(err);
      });
  }
  