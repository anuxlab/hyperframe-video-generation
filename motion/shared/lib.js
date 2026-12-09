(function(){
  function rng(seed){var a=seed>>>0;return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
  var root=document.querySelector('[data-composition-id]'),ID=root.getAttribute('data-composition-id'),D=parseFloat(root.getAttribute('data-duration'));
  function $(s,c){return (c||root).querySelector(s);} function $$(s,c){return Array.prototype.slice.call((c||root).querySelectorAll(s));}
  function split(n){var t=n.textContent;n.textContent='';var o=[];for(var i=0;i<t.length;i++){var s=document.createElement('span');s.className='ch';s.textContent=t[i];n.appendChild(s);o.push(s);}return o;}
  function counter(tl,node,from,to,at,dur,fmt){var o={v:from};fmt=fmt||function(v){return Math.round(v).toLocaleString('en-US');};
    node.textContent=fmt(from);tl.to(o,{v:to,duration:dur,ease:'power2.out',onUpdate:function(){node.textContent=fmt(o.v);}},at);}
  function scene(fn){window.__timelines=window.__timelines||{};var tl=gsap.timeline({paused:true});
    fn(tl,{$:$,$$:$$,rng:rng,D:D,root:root,split:split,counter:counter});tl.set({},{},D);window.__timelines[ID]=tl;}
  window.HF={rng:rng,scene:scene,split:split,$:$,$$:$$,root:root,D:D,ID:ID};
})();
