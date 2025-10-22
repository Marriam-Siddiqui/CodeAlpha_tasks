document.getElementById('year')?.replaceWith(document.createElement('span'));
if(document.getElementById('year')) document.getElementById('year').textContent = new Date().getFullYear();

(function(){
  const display = document.getElementById('display');
  const buttons = document.getElementById('buttons');

  function updateDisplay(text){
    if(!display) return;
    display.textContent = text;
  }

  function safeEval(expr){
    try{
      const sanitized = expr.replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-');
      if(/[^0-9+\-*/.()% ]/.test(sanitized)) return 'Err';
      const result = Function('"use strict";return ('+sanitized+')')();
      if(result === Infinity || result === -Infinity || isNaN(result)) return 'Err';
      const str = String(result);
      return str.length > 14 ? Number(result).toExponential(8) : str;
    }catch(e){
      return 'Err';
    }
  }

  if(buttons){
    buttons.addEventListener('click', e=>{
      const btn = e.target.closest('button');
      if(!btn) return;
      const val = btn.getAttribute('data-value');
      const action = btn.getAttribute('data-action') || null;
      let cur = display ? display.textContent : '0';
      if(action === 'clear'){
        updateDisplay('0');
        return;
      }
      if(action === 'back'){
        if(cur.length <= 1) updateDisplay('0'); else updateDisplay(cur.slice(0,-1));
        return;
      }
      if(action === 'equals'){
        const res = safeEval(cur);
        updateDisplay(res);
        return;
      }
      if(val){
        if(cur === '0' && val !== '.') updateDisplay(val); else updateDisplay(cur + val);
      }
    });
  }

  window.addEventListener('keydown', e=>{
    const key = e.key;
    if(/^[0-9]$/.test(key)){
      document.querySelector('button[data-value="'+key+'"]')?.click();
      e.preventDefault();
      return;
    }
    if(key === 'Enter' || key === '='){
      document.querySelector('button[data-action="equals"]')?.click();
      e.preventDefault();
      return;
    }
    if(key === 'Backspace'){
      document.querySelector('button[data-action="back"]')?.click();
      e.preventDefault();
      return;
    }
    if(key === 'Escape'){
      document.querySelector('button[data-action="clear"]')?.click();
      e.preventDefault();
      return;
    }
    if(key === '.'){
      document.querySelector('button[data-value="."]')?.click();
      e.preventDefault();
      return;
    }
    const map = {'/':'÷','*':'×','-':'−','+':'+'};
    if(map[key]){
      const selector = 'button[data-value="'+map[key]+'"]';
      document.querySelector(selector)?.click();
      e.preventDefault();
    }
  });
})();
