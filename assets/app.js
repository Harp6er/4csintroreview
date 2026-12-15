/* ============ 渲染 ============ */
const tabsEl = document.getElementById('tabs');
const page = document.body.dataset.page || 'home';

// 顶部数字标签（当前页高亮）
const tabs = [];
CHAPTERS.forEach(c => tabs.push({ key:'c'+c.no, label:c.no, href:'chapter-'+c.no+'.html' }));
tabs.push({ key:'a', label:'答案', href:'answers.html' });
tabs.forEach(t => {
  const a = document.createElement('a');
  a.className = 'tab' + (t.key === page ? ' active' : '');
  a.href = t.href;
  a.textContent = t.label;
  tabsEl.appendChild(a);
});

function renderChapter(c){
  let html = `
  <div class="chap-header">
    <div class="kicker">第 ${c.no} 章</div>
    <h2>${c.title}</h2>
    ${c.sub ? `<div class="sub">${c.sub}</div>` : ''}
  </div>`;

  html += `<div class="sec"><div class="sec-head"><span class="ico">📍</span><h3>本章定位</h3></div><div class="position">${c.position}</div></div>`;

  html += `<div class="sec"><div class="sec-head"><span class="ico">🗂️</span><h3>知识结构</h3></div><ul class="outline">`;
  c.outline.forEach(o => { html += `<li><b>${o[0]}</b>　${o[1]}</li>`; });
  html += `</ul></div>`;

  html += `<div class="sec"><div class="sec-head"><span class="ico">⭐</span><h3>重点</h3><span class="note">★ 必掌握</span></div>`;
  c.points.forEach((p,i) => {
    html += `<div class="point"><div class="idx">${String(i+1).padStart(2,'0')}</div><div class="body"><b>${p[0]}</b>　${p[1]}</div></div>`;
  });
  html += `</div>`;

  if(c.diffs.length){
    html += `<div class="sec"><div class="sec-head"><span class="ico">🔺</span><h3>难点</h3><span class="note">▲ 为什么难 · 怎么破</span></div>`;
    c.diffs.forEach(d => { html += `<div class="diff"><div class="q">${d[0]}</div><div class="a">${d[1]}</div></div>`; });
    html += `</div>`;
  }

  html += `<div class="sec"><div class="sec-head"><span class="ico">⚠️</span><h3>易错辨析</h3></div>`;
  c.easy.forEach(e => {
    html += `<div class="easy"><div class="wrong">${e[0]}</div><div class="arrow">→</div><div class="right">${e[1]}</div></div>`;
  });
  html += `</div>`;

  html += `<div class="sec"><div class="sec-head"><span class="ico">✏️</span><h3>测试题</h3><span class="note">点击题目查看答案</span></div><ol class="quiz">`;
  c.quiz.forEach(q => {
    html += `<li><div class="q-row"><span class="q-text">${q.q}</span><span class="toggle">答案<span class="caret">▾</span></span></div><div class="ans">${q.a}</div></li>`;
  });
  html += `</ol></div>`;

  if(c.must.length){
    html += `<div class="sec"><div class="sec-head"><span class="ico">📌</span><h3>必背清单</h3></div><ul class="must">`;
    c.must.forEach(m => { html += `<li>${m}</li>`; });
    html += `</ul></div>`;
  }

  return html;
}

function renderAnswers(){
  let html = `<div class="chap-header">
    <div class="kicker">附录</div>
    <h2>各章自测参考答案</h2>
    <div class="sub">答案仅列示核心要点，完整表述请对照对应章节的「重点」条目核对</div>
  </div>
  <div class="ans-note">📝 提示：计算题请务必先行独立演算，再对照参考答案。</div>`;
  ANSWERS.forEach(a => {
    html += `<div class="ans-chap"><h4>第 ${a.no} 章 · ${a.title}</h4>`;
    a.items.forEach((it,i) => {
      html += `<div class="ans-item"><div class="idx">${i+1}</div><div class="body">${it}</div></div>`;
    });
    html += `</div>`;
  });
  return html;
}

// 测试题点击展开/收起答案（事件委托）
function bindQuiz(root){
  root.addEventListener('click', e => {
    const row = e.target.closest('.q-row');
    if(!row) return;
    row.closest('li').classList.toggle('open');
  });
}

// 按页面类型渲染
if (page === 'home') {
  const homeGrid = document.getElementById('homeGrid');
  CHAPTERS.forEach(c => {
    const a = document.createElement('a');
    a.className = 'card';
    a.href = 'chapter-' + c.no + '.html';
    a.innerHTML = `<div class="no">${c.no.length===1?'0'+c.no:c.no}</div><div class="ct">${c.title}</div><div class="cd">${c.desc}</div><span class="arrow">→</span>`;
    homeGrid.appendChild(a);
  });
} else if (page === 'a') {
  const content = document.getElementById('content');
  content.innerHTML = renderAnswers();
} else if (/^c\d+$/.test(page)) {
  const no = page.slice(1);
  const c = CHAPTERS.find(x => x.no === no);
  const content = document.getElementById('content');
  content.innerHTML = renderChapter(c);
  bindQuiz(content);
}
