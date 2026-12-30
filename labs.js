// Prácticas en pantalla. Cada una devuelve un nodo y llama a "listo" cuando se completa. No cambian el repaso ni guardan nada.
function hacerLab(lab,listo){
 const aviso=el("div",{role:"status"});
 return({clasificar:labClasificar,ordenar:labOrdenar,binario:labBinario,terminal:labTerminal})[lab.tipo](lab,aviso,listo);
}
function labClasificar(lab,aviso,listo){
 const cola=mezclar(lab.items),caja=el("div",{});let hechos=0;
 (function otra(){
  if(!cola.length){caja.replaceChildren(p("🎉 ¡Todo en su lugar!"));listo();return}
  const x=cola[0],bs=lab.cats.map((c,i)=>btn(c,()=>{
   if(i===x[1]){cola.shift();hechos++;aviso.replaceChildren(p(`✅ ${x[0]}: ${c}.`));otra();const b=caja.querySelector("button");if(b)b.focus({preventScroll:true})}
   // Lo que se falla vuelve a salir al final.
   else{bs[i].disabled=true;bs[i].classList.add("mal");aviso.replaceChildren(p("Todavía no. Piénsalo otra vez."));if(cola[cola.length-1]!==x)cola.push(x)}
  },"op"));
  caja.replaceChildren(p(`Faltan ${cola.length}`,"soft"),el("p",{className:"en",textContent:x[0]}),...bs);
 })();
 return el("div",{className:"card"},el("h2",{textContent:lab.t}),caja,aviso);
}
function labOrdenar(lab,aviso,listo){
 let van=0;const lista=el("ol",{}),opciones=el("div",{});
 let orden=mezclar(lab.pasos);while(orden.every((x,i)=>x===lab.pasos[i]))orden=mezclar(lab.pasos);
 orden.forEach(x=>{const b=btn(x,()=>{
  if(x===lab.pasos[van]){van++;lista.append(el("li",{textContent:x}));b.remove();[...opciones.children].forEach(o=>o.classList.remove("mal"));
   if(van===lab.pasos.length){aviso.replaceChildren(p("🎉 ¡Orden correcto!"));listo()}else{aviso.replaceChildren(p("✅ Bien. ¿Qué sigue?"));opciones.firstChild.focus({preventScroll:true})}}
  else{b.classList.add("mal");aviso.replaceChildren(p("Ese no va ahora. Prueba otro."))}},"op");opciones.append(b)});
 return el("div",{className:"card"},el("h2",{textContent:lab.t}),p("Toca primero lo que va primero.","soft"),lista,opciones,aviso);
}
function labBinario(lab,aviso,listo){
 const metas=[[2,3,4,5,6,7],[9,10,11,12,13,14],[20,37,50,65,77,100,129,200]].map(a=>mezclar(a)[0]),v=Array(8).fill(0);let i=0;
 const pide=el("p",{className:"en"}),suma=p("");
 const bs=v.map((_,k)=>{const vale=128>>k,b=btn("",()=>{v[k]=1-v[k];pintar()});b.setAttribute("aria-label",`Interruptor de ${vale}`);return b});
 function pintar(){
  bs.forEach((b,k)=>{b.replaceChildren(el("b",{textContent:v[k]}),`vale ${128>>k}`);b.setAttribute("aria-pressed",String(!!v[k]))});
  const enc=v.map((x,k)=>x?128>>k:0).filter(Boolean),t=enc.reduce((a,b)=>a+b,0);
  suma.textContent=enc.length?`${enc.join(" + ")}${enc.length>1?" = "+t:""}`:"Todo apagado: 0";
  if(i<3&&t===metas[i]){aviso.replaceChildren(p(`✅ ${t} es ${t.toString(2)} en binario.`));i++;if(i===3){pide.textContent="🎉 ¡Los tres!";listo()}else{v.fill(0);pintar()}}
  if(i<3)pide.textContent=`Forma el ${metas[i]}`;
 }
 pintar();
 return el("div",{className:"card"},el("h2",{textContent:"Interruptores"}),pide,el("div",{className:"bits"},...bs),suma,aviso);
}
// Terminal de mentira: imita unas pocas órdenes de Windows. No toca la computadora.
function labTerminal(lab,aviso,listo){
 const raiz={Documentos:{Colegio:{"mapa.png":1},"notas.txt":1},Imagenes:{"volcan.jpg":1}},base=["C:","Usuarios","alumno"];
 let donde=[],i=0;
 const aqui=()=>donde.reduce((d,k)=>d[k],raiz),ruta=()=>[...base,...donde].join("\\");
 const M=[["Mira qué hay en esta carpeta.","dir",c=>c==="dir"&&!donde.length],["Entra en la carpeta Documentos.","cd Documentos",()=>donde.join()==="Documentos"],
  ["Crea ahí una carpeta llamada robots.","md robots",()=>raiz.Documentos.robots],["Sal a la carpeta de arriba.","cd ..",c=>c==="cd"&&!donde.length],
  ["Averigua el nombre del equipo.","hostname",c=>c==="hostname"],["Mira la dirección IP del equipo.","ipconfig",c=>c==="ipconfig"],["Comprueba si el router responde: 192.168.1.1","ping 192.168.1.1",(c,a)=>c==="ping"&&a==="192.168.1.1"]];
 const sal=el("pre",{textContent:"Terminal de práctica. Aquí no puedes romper nada.\n"}),pr=el("span",{}),ent=el("input",{type:"text",autocomplete:"off",autocapitalize:"none",spellcheck:false}),mision=el("p",{className:"en"}),caja=el("div",{className:"term"},sal,el("div",{},pr,ent));
 ent.setAttribute("aria-label","Escribe un comando");sal.tabIndex=0;
 const busca=n=>Object.keys(aqui()).find(k=>k.toLowerCase()===n.toLowerCase());
 function correr(t){
  const [c0,...r]=t.trim().split(/\s+/),a=r.join(" ").replace(/"/g,"").replace(/[\\/]+$/,"");let c=c0.toLowerCase();
  if(c==="cd.."){c="cd";return[c,"..",ir("..")]}if(c==="mkdir")c="md";
  if(r[0]==="/?")return[c,"/?",{dir:"Muestra los archivos y carpetas.",cd:"Muestra la carpeta actual o cambia a otra.",md:"Crea una carpeta.",hostname:"Muestra el nombre del equipo.",ipconfig:"Muestra la configuración de red.",ping:"Comprueba si otro equipo responde."}[c]||mal(c0)];
  const f={dir:()=>Object.entries(aqui()).map(([k,x])=>(x===1?"            ":"<DIR>       ")+k).join("\n")||"(vacía)",
   cd:()=>a?ir(a):ruta(),md:()=>!a?"Falta el nombre de la carpeta.":/[\\/:*?"<>|]/.test(a)?"Ese nombre tiene signos que Windows no permite.":busca(a)?"Ya existe algo con ese nombre.":(aqui()[a]={},""),
   hostname:()=>"PC-DE-PRACTICA",ipconfig:()=>"Adaptador de LAN inalámbrica Wi-Fi:\n   Dirección IPv4. . . . . . : 192.168.1.20\n   Máscara de subred . . . . : 255.255.255.0\n   Puerta de enlace. . . . . : 192.168.1.1",
   ping:()=>!a?"Falta decir a quién.":a==="192.168.1.1"?"Respuesta desde 192.168.1.1: bytes=32 tiempo=2ms TTL=64\nPaquetes: enviados = 4, recibidos = 4, perdidos = 0":"Tiempo de espera agotado para esta solicitud.\nEn esta práctica solo responde 192.168.1.1",
   cls:()=>{sal.textContent="";return""},whoami:()=>"pc-de-practica\\alumno"};
  return[c,a,Object.hasOwn(f,c)?f[c]():mal(c0)];
 }
 const mal=c=>`"${c}" no se reconoce como un comando. En esta práctica hay: dir, cd, md, hostname, ipconfig, ping, cls.`;
 function ir(a){if(a==="..")return donde.length?(donde.pop(),""):"Aquí termina esta práctica: no se puede subir más.";const k=busca(a);if(!k)return"El sistema no puede encontrar la ruta especificada.";if(aqui()[k]===1)return"Eso es un archivo, no una carpeta.";donde.push(k);return""}
 const pinta=()=>{pr.textContent=ruta()+">";mision.textContent=i<M.length?`Misión ${i+1} de ${M.length}: ${M[i][0]}`:"🎉 ¡Misiones completas!"};
 ent.onkeydown=e=>{
  if(e.key!=="Enter"||e.isComposing||!ent.value.trim())return;e.preventDefault();
  const t=ent.value,antes=ruta();ent.value="";const [c,a,s]=correr(t);
  if(c!=="cls")sal.textContent+=`${antes}>${t}\n${s?s+"\n":""}`;sal.scrollTop=sal.scrollHeight;
  if(i<M.length&&M[i][2](c,a)){i++;aviso.replaceChildren(p("✅ ¡Bien!"));if(i===M.length)listo()}else aviso.replaceChildren();
  pinta();
 };
 pinta();
 return el("div",{className:"card"},el("h2",{textContent:"Terminal de práctica"}),mision,caja,btn("Ver una pista",()=>{if(i<M.length)aviso.replaceChildren(p("Escribe: "+M[i][1]+" y pulsa Enter."))}),aviso);
}
