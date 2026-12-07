document.getElementById('gen').addEventListener('click', async () => {
  const length = document.getElementById('length').value;
  const lowercase = document.getElementById('lowercase').checked;
  const uppercase = document.getElementById('uppercase').checked;
  const numbers = document.getElementById('numbers').checked;
  const symbols = document.getElementById('symbols').checked;

  const params = new URLSearchParams();
  if (length) params.set('length', String(length));
  params.set('lowercase', String(lowercase));
  params.set('uppercase', String(uppercase));
  params.set('numbers', String(numbers));
  params.set('symbols', String(symbols));

  const resp = await fetch('/api/password?' + params.toString());
  if (!resp.ok) {
    const err = await resp.json().catch(() => ({}));
    alert('Ошибка: ' + (err.error || resp.statusText));
    return;
  }
  const data = await resp.json();
  document.getElementById('result').value = data.password || '';
});
