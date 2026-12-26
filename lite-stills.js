(function () {
  var figure = document.getElementById('lite-vehicle');
  var links = document.querySelectorAll('[data-still]');
  for (var i = 0; i < links.length; i++) links[i].addEventListener('click', function (event) {
    event.preventDefault();
    var vehicle = this.getAttribute('data-still');
    var image = figure.querySelector('img');
    image.src = this.href;
    image.alt = vehicle + ' after the portal arrival';
    figure.querySelector('figcaption').textContent = vehicle + ' after arrival';
    figure.hidden = false;
  });
  if (location.search.indexOf('review=1') >= 0) {
    var portal = document.querySelector('details details');
    portal.open = true;
  }
}());
