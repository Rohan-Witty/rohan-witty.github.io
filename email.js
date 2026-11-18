(function () {
  const link = document.getElementById('email-reveal');
  if (!link) return;
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const codes = [109, 114, 46, 114, 111, 104, 97, 110, 115, 114, 105, 110, 105, 118, 97, 115, 97, 110, 64, 103, 109, 97, 105, 108, 46, 99, 111, 109];
    const span = document.createElement('span');
    span.textContent = String.fromCharCode.apply(null, codes);
    link.replaceWith(span);
  });
})();
