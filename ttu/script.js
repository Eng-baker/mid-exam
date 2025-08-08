
// script.js
const map = L.map('map').setView([31.9539, 35.9106], 12);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(map);
let marker = null;
const coordsEl = document.getElementById('coords');
function setCoords(lat, lng) { coordsEl.textContent = `خط العرض: ${lat.toFixed(6)}, خط الطول: ${lng.toFixed(6)}`; }
map.on('click', function(e) {
  const {lat,lng} = e.latlng;
  if(marker) marker.setLatLng([lat,lng]);
  else marker = L.marker([lat,lng], {draggable:true}).addTo(map).bindPopup('موقع التبرع').openPopup();
  setCoords(lat,lng);
  marker.on('dragend', function(ev) { const p = ev.target.getLatLng(); setCoords(p.lat, p.lng); });
});
document.getElementById('locateBtn').addEventListener('click', function(){
  if(!navigator.geolocation){ alert('المتصفح لا يدعم تحديد الموقع'); return; }
  this.textContent = 'جارِ تحديد...';
  navigator.geolocation.getCurrentPosition(function(pos){
    const lat = pos.coords.latitude;
    const lng = pos.coords.longitude;
    map.setView([lat,lng], 15);
    if(marker) marker.setLatLng([lat,lng]);
    else marker = L.marker([lat,lng], {draggable:true}).addTo(map).bindPopup('موقعك').openPopup();
    setCoords(lat,lng);
    document.getElementById('locateBtn').textContent = 'تحديد موقعي';
  }, function(err){
    alert('فشل تحديد الموقع: ' + (err.message || err.code));
    document.getElementById('locateBtn').textContent = 'تحديد موقعي';
  });
});
document.getElementById('resetBtn').addEventListener('click', function(){
  if(marker){ map.removeLayer(marker); marker = null; coordsEl.textContent = 'لم يتم التحديد بعد'; }
});
document.getElementById('donationForm').addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim() || 'مجهول';
  const amount = Number(document.getElementById('amount').value);
  const cause = document.getElementById('cause').value;
  const note = document.getElementById('note').value.trim();
  if(!marker){ alert('الرجاء تحديد موقع على الخريطة قبل التبرع.'); return; }
  const pos = marker.getLatLng();
  const payload = { name, amount, cause, note, lat: pos.lat, lng: pos.lng, date: new Date().toISOString() };
  console.log('محاكاة إرسال التبرع:', payload);
  alert('شكراً لتبرعك — تم تسجيل التفاصيل في الكونسول (محاكاة)');
  document.getElementById('donationForm').reset();
  map.removeLayer(marker);
  marker = null;
  coordsEl.textContent = 'لم يتم التحديد بعد';
});
