document.addEventListener('DOMContentLoaded', ()=>{
  // Theme initialization: use saved setting, otherwise follow system preference
  const themeToggle = document.getElementById('themeToggle');
  const applyTheme = (theme) => {
    if(theme === 'dark') document.documentElement.classList.add('theme-dark');
    else document.documentElement.classList.remove('theme-dark');
  };
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = savedTheme ? savedTheme : (prefersDark ? 'dark' : 'light');
  applyTheme(initialTheme);
  if(themeToggle){
    themeToggle.checked = (initialTheme === 'dark');
    themeToggle.addEventListener('change', (e)=>{
      const newTheme = e.target.checked ? 'dark' : 'light';
      applyTheme(newTheme);
      localStorage.setItem('theme', newTheme);
    });
  }

  const form = document.getElementById('bpForm');
  const entriesEl = document.getElementById('entries');
  let entries = JSON.parse(localStorage.getItem('bpEntries')||'[]');

  function render(){
    if(entries.length===0){
      entriesEl.innerHTML = '<li>目前沒有紀錄。</li>';
      return;
    }
    entriesEl.innerHTML = entries.map(e=>{
      return `\n<li class="entry">\n  <div class="meta">${e.datetime}</div>\n  <div>收/舒: ${e.systolic}/${e.diastolic} mmHg • 脈搏: ${e.pulse} bpm • 用藥: ${e.medication}</div>\n  <div class="notes">${e.notes||''}</div>\n</li>`
    }).join('');
  }

  render();

  form.addEventListener('submit', e=>{
    e.preventDefault();
    const systolic = document.getElementById('systolic').value.trim();
    const diastolic = document.getElementById('diastolic').value.trim();
    const pulse = document.getElementById('pulse').value.trim();
    const medication = document.getElementById('medication').value;
    const notes = document.getElementById('notes').value.trim();
    if(!systolic||!diastolic||!pulse){
      alert('請填寫收縮壓、舒張壓與脈搏。');
      return;
    }
    const now = new Date();
    const datetime = now.toLocaleString();
    const entry = {id: now.getTime(), systolic, diastolic, pulse, medication, notes, datetime};
    entries.unshift(entry);
    localStorage.setItem('bpEntries', JSON.stringify(entries));
    render();
    form.reset();
  });

  document.getElementById('clearAll').addEventListener('click', ()=>{
    if(!confirm('確定要清除所有紀錄？')) return;
    entries = [];
    localStorage.removeItem('bpEntries');
    render();
  });
});
