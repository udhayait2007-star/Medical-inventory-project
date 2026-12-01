const medicines=[
 {name:'Paracetamol',category:'Tablet',quantity:120,expiry:'2027-06-15'},
 {name:'Amoxicillin',category:'Capsule',quantity:18,expiry:'2027-02-10'},
 {name:'Cetirizine',category:'Tablet',quantity:75,expiry:'2026-12-20'},
 {name:'ORS',category:'Sachet',quantity:9,expiry:'2027-01-05'},
 {name:'Vitamin C',category:'Tablet',quantity:55,expiry:'2028-03-01'}
];
const rows=document.getElementById('rows'),search=document.getElementById('search');
function render(){let filtered=medicines.filter(m=>m.name.toLowerCase().includes(search.value.toLowerCase()));rows.innerHTML='';filtered.forEach(m=>{let low=m.quantity<20,near=(new Date(m.expiry)-new Date())/(1000*60*60*24)<90;let tr=document.createElement('tr');tr.innerHTML=`<td>${m.name}</td><td>${m.category}</td><td>${m.quantity}</td><td>${m.expiry}</td><td class="status ${low?'low':near?'expiry':'ok'}">${low?'Low Stock':near?'Near Expiry':'Available'}</td>`;rows.appendChild(tr)});document.getElementById('total').textContent=medicines.length;document.getElementById('low').textContent=medicines.filter(m=>m.quantity<20).length;document.getElementById('expiry').textContent=medicines.filter(m=>(new Date(m.expiry)-new Date())/(1000*60*60*24)<90).length;let lowItems=medicines.filter(m=>m.quantity<20).map(m=>m.name);document.getElementById('insight').textContent=lowItems.length?'Review low-stock items: '+lowItems.join(', ')+'. Sample rule flags quantities below 20.':'No low-stock items detected by the sample rule.';}
search.addEventListener('input',render);document.getElementById('add').addEventListener('click',()=>{medicines.push({name:'New Medicine '+(medicines.length+1),category:'Sample',quantity:30,expiry:'2027-08-01'});render()});render();
