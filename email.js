(function () {
  const button = document.getElementById('email-reveal');
  if (!button) return;

  const user = ['mr', 'rohansrinivasan'].join('.');
  const domain = ['gmail', 'com'].join('.');

  button.addEventListener('click', function () {
    const address = user + '@' + domain;

    const fragment = document.createDocumentFragment();
    const link = document.createElement('a');
    link.href = 'mailto:' + address;
    link.textContent = address;
    fragment.appendChild(link);

    if (navigator.clipboard && navigator.clipboard.writeText) {
      fragment.appendChild(document.createTextNode(' '));
      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.textContent = 'Copy';
      let resetTimer = null;
      copyBtn.addEventListener('click', function () {
        navigator.clipboard.writeText(address).then(function () {
          copyBtn.textContent = 'Copied!';
          if (resetTimer) clearTimeout(resetTimer);
          resetTimer = setTimeout(function () {
            copyBtn.textContent = 'Copy';
          }, 2000);
        }).catch(function () {});
      });
      fragment.appendChild(copyBtn);
    }

    button.replaceWith(fragment);
  });
})();
