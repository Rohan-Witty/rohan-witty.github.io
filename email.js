(function () {
  const button = document.getElementById('email-reveal');
  if (!button) return;

  const key = 42;
  const user = [71, 88, 4, 88, 69, 66, 75, 68, 89, 88, 67, 68, 67, 92, 75, 89, 75, 68];
  const domain = [77, 71, 75, 67, 70, 4, 73, 69, 71];

  function decode(arr) {
    return arr.map(function (c) {
      return String.fromCharCode(c ^ key);
    }).join('');
  }

  button.addEventListener('click', function () {
    const address = decode(user) + String.fromCharCode(64) + decode(domain);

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
