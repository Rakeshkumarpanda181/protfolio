(async () => {
  try {
    const res = await fetch('http://localhost:3000/dev/emails');
    console.log('Status:', res.status);
    const text = await res.text();
    console.log(text);
  } catch (err) {
    console.error('Fetch error:', err);
  }
})();
