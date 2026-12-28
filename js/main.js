document.getElementById('year').textContent = new Date().getFullYear();

function filterAreas() {
  const v = document.getElementById('areaSelect').value;
  let shown = 0;
  document.querySelectorAll('.area-card').forEach(card => {
    const show = v === 'all' || card.dataset.area === v || card.dataset.area === 'all';
    card.style.display = show ? 'block' : 'none';
    if (show) shown++
  });
  document.getElementById('noAreas').style.display = shown ? 'none' : 'block';
  document.getElementById('locations').scrollIntoView({
    behavior: 'smooth'
  });
}
document.getElementById('areaSelect').addEventListener('change', filterAreas);
document.getElementById('enquiryForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const d = new FormData(this);
  const lines = ['Property enquiry', 'Name: ' + d.get('name'), 'Phone: ' + d.get('phone'), 'Interest: ' + d.get('interest'), 'Locality: ' + d.get('locality'), 'Budget: ' + (d.get('budget') || 'Not specified'), 'Requirements: ' + (d.get('message') || 'None')];
  const blob = new Blob([lines.join('\n')], {
    type: 'text/plain'
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'property-enquiry.txt';
  a.click();
  URL.revokeObjectURL(url);
  document.getElementById('formMessage').style.display = 'block';
});
document.querySelectorAll('.links a').forEach(a => a.addEventListener('click', () => document.querySelector('.links').classList.remove('open')));
