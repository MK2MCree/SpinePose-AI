// On-screen keys keep the caret in the application field. Only Chinese
// composition and Chinese context at the caret reach the board-local engine.
export function mountKeyboard(host, field, {bind, commit, nextField}) {
  const section = document.createElement('div');
  section.className = 'wowtype';
  const bar = document.createElement('div'), preedit = document.createElement('span'),
    choices = document.createElement('div'), grid = document.createElement('div');
  bar.className = 'wow-bar'; preedit.className = 'wow-preedit'; choices.className = 'wow-choices';
  choices.setAttribute('aria-label','拼音候选与联想');
  bar.append(preedit, choices); section.append(bar, grid); host.replaceChildren(section);
  let mode = 'zh', shifted = false, raw = '', selected = '', options = [];
  let revision = 0, displayed = -1, acceptFirst = -1, pending = false, closed = false;
  let scheduled, inEdit = false, controller;

  function button(text, fn, scroller) {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = text; bind(b, fn, scroller); return b;
  }
  function insert(text, deleting = false) {
    inEdit = true;
    try { commit(text, deleting); } finally { inEdit = false; }
  }
  function choose(option) {
    if (closed || displayed !== revision || !option) return;
    insert(option.text);
    raw = raw.slice(option.consumed || raw.length).replace(/^'+/, '');
    selected = option.text;
    update();
  }
  function update() {
    revision++; displayed = -1; acceptFirst = -1;
    options = []; choices.replaceChildren();
    preedit.textContent = mode === 'zh' ? (raw || (selected ? '联想' : '中文')) : (mode === 'en' ? '英文' : '数字 / 符号');
    clearTimeout(scheduled);
    if (mode === 'zh' && (raw || selected)) scheduled = setTimeout(refresh, 12);
  }
  async function refresh() {
    if (closed || pending || mode !== 'zh' || (!raw && !selected)) return;
    pending = true;
    const requested = revision;
    controller = new AbortController();
    try {
      const left = field.value.slice(0, field.selectionStart ?? field.value.length);
      const context = (raw ? left : selected).match(/[\u3400-\u9fff]{1,16}$/u)?.[0] || '';
      const response = await fetch('/terminal/keyboard/candidates',{method:'POST',
        headers:{'Content-Type':'application/json'}, signal:controller.signal,
        body:JSON.stringify({spelling:raw, context})});
      if (!response.ok) throw Error('WowType');
      const reply = await response.json();
      if (closed || requested !== revision) return;
      options = reply.candidates; displayed = requested;
      choices.replaceChildren(...options.map(item=>button(item.text,()=>choose(item),choices)));
      choices.scrollLeft = 0;
      if (!raw && !options.length) preedit.textContent = '中文';
      if (acceptFirst === requested && options.length) choose(options[0]);
    } catch {
      if (!closed && requested === revision) preedit.textContent = (raw || '中文')+' · WowType 暂不可用';
    } finally {
      pending = false;
      if (!closed && requested !== revision) void refresh();
    }
  }
  function press(key) {
    if (closed) return;
    if (key === '中 / 英' || key === '123 / 符' || key === 'ABC') {
      if (key === '中 / 英') mode = mode === 'zh' ? 'en' : 'zh';
      else mode = mode === 'num' ? previousLanguage : 'num';
      if (mode !== 'num') previousLanguage = mode;
      shifted = false; raw = selected = ''; rows(); update(); return;
    }
    if (key === '大写') { shifted = !shifted; rows(); return; }
    if (key === '删除') {
      if (raw) raw = raw.slice(0,-1); else insert('',true);
    } else if (key === '空格' || key === '确认') {
      if (raw) {
        if (displayed === revision && options.length) choose(options[0]);
        else if (displayed === revision) { insert(raw); raw = selected = ''; update(); }
        else acceptFirst = revision;
        return;
      }
      if (key === '空格') insert(' ');
      else if (field instanceof HTMLTextAreaElement) insert('\n');
      else { nextField(); return; }
    } else if (mode === 'zh' && /^[a-z']$/i.test(key)) {
      if (raw.length < 64) raw += key.toLowerCase();
    } else {
      if (raw && displayed === revision && options.length) choose(options[0]);
      if (raw) { insert(raw); raw = ''; }
      insert(key);
    }
    selected = ''; update();
  }
  let previousLanguage = 'zh';
  function rows() {
    const lines = mode === 'num' ? [Array.from('1234567890'), Array.from('-+./:@_!?'),
      ['(',')','，','。','、',';','#','删除'], ['ABC','空格','确认']] :
      [Array.from('qwertyuiop'), Array.from('asdfghjkl'),
       [...(mode === 'en'?['大写']:["'"]), ...Array.from('zxcvbnm'),'删除'],
       ['123 / 符','中 / 英','空格',mode==='zh'?'，':',',mode==='zh'?'。':'.','确认']];
    grid.replaceChildren(...lines.map(keys=>{
      const row=document.createElement('div'); row.className='wow-row';
      for(const symbol of keys){
        const key=shifted && /^[a-z]$/.test(symbol)?symbol.toUpperCase():symbol;
        const b=button(key,()=>press(key));
        if(key==='空格') b.className='wide';
        row.append(b);
      }
      return row;
    }));
  }
  function edited() {
    if (inEdit) return;
    raw = selected = ''; update();
  }
  field.addEventListener('input',edited);
  field.addEventListener('pointerdown',edited);
  rows(); update();
  return () => {closed=true; clearTimeout(scheduled);controller?.abort();
    field.removeEventListener('input',edited);field.removeEventListener('pointerdown',edited);host.replaceChildren();};
}
