// Render exercise content as pixels, keeping interface text translatable.
window.EAProtect = (() => {
 const values = new WeakMap();
 function put(el, value) {
  const text=String(value); values.set(el,text); el.replaceChildren();
  el.setAttribute('aria-label',text);
  const style=getComputedStyle(el), size=parseFloat(style.fontSize)||18;
  const font=`${style.fontWeight || '600'} ${size}px Arial, sans-serif`;
  for(const word of text.split(/\s+/).filter(Boolean)) {
   const c=document.createElement('canvas'), ctx=c.getContext('2d'); ctx.font=font;
   const w=Math.ceil(ctx.measureText(word).width)+2,h=Math.ceil(size*1.45),d=Math.max(2,window.devicePixelRatio||1);
   c.width=Math.ceil(w*d);c.height=Math.ceil(h*d);c.style.cssText=`width:${w}px;height:${h}px;max-width:100%;vertical-align:middle;display:inline-block;margin-right:${size*.19}px;`;
   ctx.scale(d,d);ctx.font=font;ctx.fillStyle=style.color||'#24324a';ctx.textBaseline='middle';ctx.fillText(word,1,h/2);c.setAttribute('aria-hidden','true');el.append(c);
  }
  return el;
 }
 function feedback(el,prefix,value){el.textContent=prefix;const span=document.createElement('span');el.append(span);put(span,value);}
 return {put,feedback,value:el=>values.get(el)};
})();
