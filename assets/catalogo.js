/* Busca por termos, sem dados enviados a servidores; listagem disponível sem JS. */
(() => {
 const input=document.getElementById("busca-servicos");if(!input)return;
 const items=Array.from(document.querySelectorAll("#lista-servicos > li")),status=document.getElementById("status-busca"),empty=document.getElementById("sem-resultados"),clear=document.getElementById("limpar-busca"),search=document.getElementById("filtro-servicos");
 const norm=t=>t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
 const index=items.map(item=>norm(Array.from(item.querySelectorAll("h3, p"),node=>node.textContent).join(" ")+" "+(item.dataset.terms||"")));
 function filter(){const words=norm(input.value).split(/\s+/).filter(Boolean);let count=0;items.forEach((item,i)=>{const show=words.every(word=>index[i].includes(word));item.hidden=!show;if(show)count++;});status.textContent=count===1?"1 serviço encontrado":count+" serviços encontrados";empty.hidden=count!==0;clear.disabled=!input.value;}
 search.hidden=false;input.addEventListener("input",filter);clear.addEventListener("click",()=>{input.value="";filter();input.focus()});filter();
})();
