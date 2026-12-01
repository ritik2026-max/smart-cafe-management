import { db } from "../firebase/firebase.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";

const root = document.getElementById('report');
const esc = (s='') => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

async function run() {
  root.innerHTML = '<p>Firebase menu data load ho raha hai…</p>';
  try {
    const snap = await getDocs(collection(db, 'menu'));
    const items = snap.docs.map(d => ({ id:d.id, name:d.data().name || 'Unnamed', category:d.data().category || '', image:d.data().image || '' }));
    const groups = new Map();
    for (const item of items) {
      const key = item.image.trim() || '(IMAGE FIELD EMPTY)';
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(item);
    }
    const duplicates = [...groups.entries()].filter(([,list]) => list.length > 1);
    const unique = [...groups.keys()].filter(k => k !== '(IMAGE FIELD EMPTY)').length;
    let html = `<h2>Audit Summary</h2><div class="stats"><b>Total menu items: ${items.length}</b><b>Unique image paths: ${unique}</b><b>Duplicate groups: ${duplicates.length}</b><b>Items without image: ${items.filter(x=>!x.image.trim()).length}</b></div>`;
    html += '<h2>Duplicate image paths</h2>';
    if (!duplicates.length) html += '<p>No duplicate paths found.</p>';
    for (const [path,list] of duplicates) {
      html += `<section class="group"><h3>${esc(path)}</h3><p>Used by ${list.length} items</p><table><tr><th>Item</th><th>Category</th><th>Firestore ID</th></tr>${list.map(x=>`<tr><td>${esc(x.name)}</td><td>${esc(x.category)}</td><td><code>${esc(x.id)}</code></td></tr>`).join('')}</table></section>`;
    }
    html += '<h2>All menu items and current image paths</h2><table><tr><th>Item</th><th>Category</th><th>Image path</th><th>ID</th></tr>' + items.map(x=>`<tr><td>${esc(x.name)}</td><td>${esc(x.category)}</td><td>${esc(x.image || 'EMPTY')}</td><td><code>${esc(x.id)}</code></td></tr>`).join('') + '</table>';
    root.innerHTML = html;
    const csv = ['name,category,image,id', ...items.map(x=>[x.name,x.category,x.image,x.id].map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(','))].join('\n');
    const blob = new Blob([csv], {type:'text/csv;charset=utf-8'});
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'sky-house-firestore-image-audit.csv'; a.textContent = 'Download full audit CSV'; a.className='download'; root.prepend(a);
  } catch (e) { root.innerHTML = `<p class="error">Audit failed: ${esc(e.message)}</p>`; console.error(e); }
}
run();
