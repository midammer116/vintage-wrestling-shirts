(function () {
  var groups = document.querySelectorAll('.navgroup');

  groups.forEach(function (group) {
    group.addEventListener('toggle', function () {
      if (!group.open) return;
      groups.forEach(function (other) {
        if (other !== group) other.open = false;
      });
    });
  });

  document.addEventListener('click', function (event) {
    if (event.target.closest('.navgroup')) return;
    groups.forEach(function (group) { group.open = false; });
  });

  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    groups.forEach(function (group) { group.open = false; });
  });
})();
