// Band picker: shows one band's descriptors at a time.
// Without JavaScript every band is shown, so nothing is hidden.
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('[data-band-picker]').forEach(function (picker) {
    var buttons = picker.querySelectorAll('.band-btn');
    var panels = picker.querySelectorAll('.band-panel');
    function show(band) {
      buttons.forEach(function (b) { b.classList.toggle('active', b.dataset.band === band); });
      panels.forEach(function (p) { p.classList.toggle('active', p.dataset.band === band); });
    }
    buttons.forEach(function (b) {
      b.addEventListener('click', function () { show(b.dataset.band); });
    });
    show(picker.dataset.default || buttons[0].dataset.band);
  });
});
