// services.js
document.addEventListener('DOMContentLoaded', function() {
    fetch('services.json', {cache: 'no-store'})
    .then(function(response) {
        return response.json();
    })
    .then(function(data) {
        
        var services = data.services || [];
        var html = '';
        
        for (var i = 0; i < services.length; i++) {
            var s = services[i];
            
            html += 
                '<div class="col-lg-6">' +
                    '<div class="card h-100">' +
                        '<div class="card-body text-center">' +
                            '<h4 class="card-title">' + s.title + '</h4>' +
                            '<p class="card-text">' + s.description + '</p>' +
                        '</div>' +
                    '</div>' +
                '</div>';
        }
        
        document.getElementById('servicesContainer').innerHTML = html;
        
    })
    .catch(function(error) {
        console.error('Fel:', error);
    });
});