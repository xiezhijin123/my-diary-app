// 初始化
document.getElementById('datePicker').valueAsDate = new Date();
document.getElementById('todayBtn').onclick = () => loadDiary(formatDate(new Date()));
document.getElementById('datePicker').onchange = (e) => loadDiary(e.target.value);
document.getElementById('trashBtn').onclick = showTrash;
document.getElementById('backToEditor').onclick = showEditor;
document.getElementById('saveBtn').onclick = save;
document.getElementById('deleteBtn').onclick = del;
document.getElementById('exportBtn').onclick = exp;

let currentMode = 'editor', currentDate = null;

function formatDate(d) { return d.toISOString().split('T')[0]; }

async function loadDiary(date) {
  showEditor(); currentDate = date;
  document.getElementById('editorTitle').textContent = `日记 - ${date}`;
  const diary = await window.api.getDiary(date);
  document.getElementById('diaryCcontent').value = diary?.content || '';
}

function showEditor() {
  currentMode = 'editor';
  document.getElementById('editorContainer').style.display = 'block';
  document.getElementById('trashContainer').style.display = 'none';
}

async function showTrash() {
  currentMode = 'trash';
  document.getElementById('editorContainer').style.display = 'none';
  document.getElementById('trashContainer').style.display = 'block';
  const list = document.getElementById('deletedList');
  list.innerHTML = '';
  const items = await window.api.listDeleted();
  items.forEach(item => {
    const li = document.createElement('li');
    li.innerHTML = `${item.date} 
      <button onclick="window.restore('${item.date}')">恢复</button>
      <button onclick="window.pdel('${item.date}')">永久删</button>`;
    list.appendChild(li);
  });
}

window.restore = (d) => { window.api.restoreDiary(d).then(() => showTrash()); };
window.pdel = (d) => { if(confirm('永久删除？')) window.api.permanentDelete(d).then(() => showTrash()); };

async function save() {
  if (currentDate) await window.api.saveDiary({ date: currentDate, content: document.getElementById('diaryContent').value });
}

async function del() {
  if (currentDate && confirm('移入回收站？')) await window.api.deleteDiary(currentDate);
}

async function exp() {
  if (currentDate) await window.api.exportDiary({ date: currentDate, content: document.getElementById('diaryContent').value });
}

// 快捷键
document.addEventListener('keydown', (e) => {
  if (e.ctrlKey) {
    if (e.key === 'n') loadDiary(formatDate(new Date()));
    else if (e.key === 'd' && currentMode === 'editor') del();
    else if (e.key === 'e' && currentMode === 'editor') exp();
  }
});

// 主题切换
let dark = localStorage.getItem('dark') === '1';
if (dark) document.body.classList.add('dark-mode');
document.getElementById('themeToggle').onclick = () => {
  dark = !dark;
  document.body.classList.toggle('dark-mode', dark);
  document.getElementById('themeToggle').textContent = dark ? '☀️ 日间' : '🌙 夜间';
  localStorage.setItem('dark', dark ? '1' : '0');
};

// 启动加载今日
loadDiary(formatDate(new Date()));