/* Busca por termos, sem dados enviados a servidores; listagem disponível sem JS. */
(() => {
 const themes=[{name:"dia",icon:"☀",value:""},{name:"tarde",icon:"🌇",value:"afternoon"},{name:"noite",icon:"☾",value:"night"}];
 const btn=document.getElementById("theme-toggle"); let current=0;
 function setTheme(i){current=i;const t=themes[i];if(t.value)document.body.dataset.theme=t.value;else delete document.body.dataset.theme;if(btn){btn.textContent=t.icon+" modo "+t.name;btn.setAttribute("aria-label","modo "+t.name+" ativo. ativar modo "+themes[(i+1)%3].name);}try{localStorage.setItem("nerd-de-aluguel-theme",t.name);}catch{}}
 let saved;try{saved=localStorage.getItem("nerd-de-aluguel-theme");}catch{}const found=themes.findIndex(x=>x.name===saved);setTheme(found<0?0:found);if(btn){btn.hidden=false;btn.addEventListener("click",()=>setTheme((current+1)%themes.length));}
 const input=document.getElementById("busca-servicos");if(!input)return;
 const items=Array.from(document.querySelectorAll("#lista-servicos > li")),status=document.getElementById("status-busca"),empty=document.getElementById("sem-resultados"),clear=document.getElementById("limpar-busca"),search=document.getElementById("filtro-servicos");
 const norm=t=>t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
 const index=items.map(item=>norm(Array.from(item.querySelectorAll("h3, p"),node=>node.textContent).join(" ")+" "+(item.dataset.terms||"")));
 function filter(){const words=norm(input.value).split(/\s+/).filter(Boolean);let count=0;items.forEach((item,i)=>{const show=words.every(word=>index[i].includes(word));item.hidden=!show;if(show)count++;});status.textContent=count===1?"1 serviço encontrado":count+" serviços encontrados";empty.hidden=count!==0;clear.disabled=!input.value;}
 search.hidden=false;input.addEventListener("input",filter);clear.addEventListener("click",()=>{input.value="";filter();input.focus()});filter();
})();
