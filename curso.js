// Muestra el curso. El avance lo guarda comun/v1/avance.js de la página principal:
//  leidas {"c1": fecha} = lección terminada; {"p1": fecha} = práctica terminada.
//  box {"c1:0": [...]} = repaso de cada pregunta (lección y posición).   rondas = una por lección (tema "c1") y la prueba ("etapa0").
const Cuenta=crearAvance({curso:"computacion",prefijo:"computacion",partes:["box","leidas"]});
const app=document.getElementById("app"),nav=document.getElementById("nav");
function el(tag,props,...kids){const n=Object.assign(document.createElement(tag),props||{});n.append(...kids);return n}
const btn=(textContent,onclick,className)=>el("button",{type:"button",textContent,onclick,className:className||""});
const p=(textContent,className)=>el("p",{textContent,className:className||""});
const rd=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},wr=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const mezclar=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const min=t=>t[0].toLowerCase()+t.slice(1);
const cuantas=(n,una,varias)=>`${n} ${n===1?una:varias}`;
const hoy=()=>new Date().toLocaleDateString("en-CA"),corta=f=>f.toLocaleDateString("es",{day:"numeric",month:"short"});

// ----- Pasos del curso: tres lecciones y una práctica por semana -----
const PASOS=[];for(let s=1;s<=PRACTICAS.length;s++){for(let k=1;k<=3;k++)PASOS.push({id:"c"+(3*(s-1)+k),n:3*(s-1)+k,s});PASOS.push({id:"p"+s,s})}
const leccion=n=>LECCIONES[n-1],titulo=x=>x.n?`Lección ${x.n}: ${leccion(x.n).t}`:`Práctica ${x.s}: ${PRACTICAS[x.s-1].t}`;
const hecho=x=>Cuenta.leida(x.id),siguiente=()=>PASOS.find(x=>!hecho(x))||null;
const pregunta=k=>{const m=/^c(\d+):(\d+)$/.exec(k),l=m&&LECCIONES[m[1]-1];return l&&l.q[m[2]]||null};
const pendientes=()=>Cuenta.pendientes(k=>!!pregunta(k));
const quien=()=>{const s=rd("sb-oizeqtqtycwjdfsuqzom-auth-token");return s&&s.user&&s.user.id||"local"};
// comun/v1 no muestra las fechas: aquí solo se leen de este dispositivo, nunca se escriben.
const datos=()=>Object.assign({leidas:{},rondas:[]},rd("computacion:datos:"+quien()));
const hechosHoy=()=>Object.values(datos().leidas).filter(f=>new Date(f).toLocaleDateString("en-CA")===hoy()).length;
const abrir=x=>x.n?empezar(x.n):practica(x.s);

// ----- Pantallas -----
let enInicio=false,pestana="hoy";
function pantalla(...kids){
 enInicio=false;nav.hidden=true;app.replaceChildren(...kids);window.scrollTo(0,0);
 const h=app.querySelector("h1,h2");if(h){h.tabIndex=-1;h.focus({preventScroll:true})}
}
function inicio(cual){
 if(cual)pestana=cual;
 ({hoy:verHoy,ruta:verRuta,palabras:verPalabras})[pestana]();enInicio=true;nav.hidden=false;
 nav.replaceChildren(...[["hoy","Hoy"],["ruta","Mi ruta"],["palabras","Mis palabras"]].map(([k,t])=>{const b=btn(t,()=>{inicio(k);window.scrollTo(0,0)});if(k===pestana)b.setAttribute("aria-current","page");return b}));
}
const barra=(a,b)=>{const n=el("div",{className:"barra"},el("i"));n.firstChild.style.width=100*a/b+"%";n.setAttribute("aria-hidden","true");return n};
const salir=()=>btn("✕ Salir",()=>inicio(),"mini nop");
const minutos=x=>x.n?25:45;

function verHoy(){
 const x=siguiente(),toca=pendientes().length,listos=hechosHoy(),partes=[el("div",{className:"barra-curso"},el("a",{href:"/",textContent:"← Todos los cursos"}),el("a",{href:"manual.html",textContent:"📘 Manual"})),el("h1",{textContent:"Hoy"})];
 const repaso=()=>btn(`🔁 Repasar ${cuantas(toca,"pregunta","preguntas")}`,()=>repasar(()=>inicio()));
 if(!x){
  partes.push(el("div",{className:"card bien"},p("🎉 Terminaste las lecciones y prácticas de la Etapa 0."),p("Sigue con tu repaso y haz la prueba de la etapa. La Etapa 1 está en preparación.")),btn("Hacer la prueba de la Etapa 0",prueba,"pri"));
  if(toca)partes.push(repaso());
 }else{
  partes.push(p(`Etapa 0: base cero · Semana ${x.s} de ${PRACTICAS.length}: ${TEMAS_SEMANA[x.s-1]}`,"soft"),barra(PASOS.filter(hecho).length,PASOS.length));
  if(listos)partes.push(el("div",{className:"card bien"},el("h2",{textContent:"✅ Listo por hoy"}),p("Ya hiciste algo hoy. ¿Tienes ganas de más? Puedes seguir todo lo que quieras.")));
  if(toca)partes.push(el("div",{className:"card"},el("h2",{textContent:"Primero, recuerda"}),p("Unas preguntas de otros días, para que no se te olviden."),repaso()));
  partes.push(el("div",{className:"card"},el("h2",{textContent:titulo(x)}),p(x.n?"Al terminar podrás: "+min(leccion(x.n).meta)+".":PRACTICAS[x.s-1].m),p(`Unos ${minutos(x)} minutos. Es una sugerencia: ve a tu ritmo.`,"soft"),btn(x.n?"Empezar la lección":"Ver la práctica",()=>abrir(x),toca?"":"pri")));
 }
 partes.push(p("Días sugeridos: lección el lunes, miércoles y viernes; práctica el sábado.","soft"),p(Cuenta.texto(),"soft"));
 app.replaceChildren(...partes);
}

function verRuta(){
 const sig=siguiente();
 const semana=s=>{
  const xs=PASOS.filter(x=>x.s===s),van=xs.filter(hecho).length;
  return el("details",{open:!!sig&&sig.s===s},el("summary",{textContent:`${van===4?"✅":sig&&sig.s===s?"👉":"○"} Semana ${s} (${corta(fechaSemana(s))}): ${TEMAS_SEMANA[s-1]}`}),
   ...xs.map(x=>btn(`${hecho(x)?"✅":x===sig?"👉":"○"} ${titulo(x)}`,()=>abrir(x),"op"+(x===sig?" bien":""))));
 };
 const cods=c=>c.map(x=>`Core ${x[0]}: ${x.slice(2)}`).join(" · ");
 app.replaceChildren(el("h1",{textContent:"Mi ruta de 2027"}),p("La meta es conocer a fin de año todos los objetivos de CompTIA A+, un certificado internacional para técnicos en computación."),p("Las fechas son una sugerencia. Todo lo que está listo se puede abrir, en el orden que quieras.","soft"),
  ...ETAPAS.map((e,i)=>{
   const c=el("section",{className:"card"},el("h2",{textContent:`Etapa ${i}: ${e.t}`}),p(`Del ${corta(fechaSemana(e.desde))} al ${corta(new Date(fechaSemana(e.hasta+1)-864e5))}. Al terminar podrás: ${min(e.meta)}.`,"soft"));
   if(e.lista){c.append(p(`Hecho: ${PASOS.filter(hecho).length} de ${PASOS.length}`),barra(PASOS.filter(hecho).length,PASOS.length));for(let s=e.desde;s<=e.hasta;s++)c.append(semana(s));c.append(btn("Prueba de la Etapa 0",prueba))}
   else c.append(p("🛠️ En preparación. Esto es lo que vendrá:"),el("details",{},el("summary",{textContent:"Ver semana por semana"}),...RUTA.filter(r=>r[0]>=e.desde&&r[0]<=e.hasta).map(([n,t,o,pr])=>el("div",{className:"def"},p(`Semana ${n} (${corta(fechaSemana(n))}): ${t}`),p([cods(o),"Práctica: "+pr].filter(Boolean).join(". "),"soft")))));
   return c;
  }),p("Los códigos, como Core 1: 3.5, son los números de los objetivos oficiales de CompTIA. CompTIA no hizo ni revisó este curso.","soft"));
}

function verPalabras(){
 const vistas=LECCIONES.flatMap((l,i)=>Cuenta.leida("c"+(i+1))?l.w:[]);
 const lista=el("div",{}),busca=el("input",{type:"search",placeholder:"Buscar una palabra"});busca.setAttribute("aria-label","Buscar una palabra");
 const base=t=>t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
 const pinta=()=>lista.replaceChildren(...vistas.filter(w=>base(w.join(" ")).includes(base(busca.value))).map(def));busca.oninput=pinta;pinta();
 app.replaceChildren(el("h1",{textContent:"Mis palabras"}),p("Aprende también el nombre en inglés: el examen de CompTIA no se da en español."),
  ...(vistas.length>3?[btn("🎯 Jugar: 10 palabras en inglés",()=>juego(vistas)),busca]:[p("Tus palabras aparecerán aquí después de la primera lección.","soft")]),lista);
}
const def=w=>el("div",{className:"def"},el("p",{},el("b",{textContent:w[0]})," · ",el("span",{lang:"en",textContent:w[1]})),p(w[2],"soft"));

// ----- Preguntas -----
function elegir(arriba,titulo,ops,ok,sigue){
 const aviso=el("div",{role:"status"}),bs=ops.map(o=>{const b=btn(o.t,()=>{
  bs.forEach((x,i)=>{x.disabled=true;if(ops[i].v)x.classList.add("bien")});if(!o.v)b.classList.add("mal");ok(o.v);
  const s=btn("Seguir",sigue,"pri");aviso.replaceChildren(p(o.v?"✅ ¡Muy bien!":"La respuesta correcta está en verde."),s);s.focus({preventScroll:true});s.scrollIntoView({block:"nearest"})},"op");if(o.en)b.lang="en";return b});
 pantalla(salir(),p(arriba,"soft"),el("h2",{textContent:titulo}),...bs,aviso);
}
const ops=q=>mezclar(q.slice(1).map((t,i)=>({t,v:!i})));
// Hace una lista de preguntas por su nombre y al final dice cuántas se acertaron.
function ronda(claves,nombre,ok,fin){
 let i=0,bien=0;(function otra(){
  if(i>=claves.length){fin(bien);return}
  const k=claves[i++],q=pregunta(k);elegir(`${nombre} · ${i} de ${claves.length}`,q[0],ops(q),v=>{if(v)bien++;ok(k,v)},otra);
 })();
}
function repasar(fin){
 const ks=mezclar(pendientes());
 ronda(ks,"Recordar",(k,v)=>Cuenta.marcar(k,v),bien=>{Cuenta.sincronizar();pantalla(el("h1",{textContent:"Recordar"}),el("div",{className:"card bien"},p(`Recordaste ${bien} de ${ks.length}.`),p("Lo que fallaste vuelve mañana.","soft")),btn("Seguir",fin,"pri"))});
}

// ----- Lección: aprender, practicar en pantalla, hacerlo de verdad y comprobar -----
const marcas=(pasos,alCambiar)=>{const cs=pasos.map(()=>el("input",{type:"checkbox",onchange:()=>alCambiar(cs.every(c=>c.checked))}));return el("div",{className:"haz"},...pasos.map((t,i)=>el("label",{},cs[i],el("span",{textContent:t}))))};
function empezar(n){
 const l=leccion(n),arriba=k=>p(`Lección ${n} · Parte ${k} de 4`,"soft");
 aprender();
 function aprender(){
  pantalla(salir(),arriba(1),el("h1",{textContent:l.t}),p("Al terminar podrás: "+min(l.meta)+"."),
   ...l.b.map(([h,t])=>el("div",{className:"card"},el("h2",{textContent:h}),p(t))),
   el("div",{className:"card"},el("h2",{textContent:"Palabras clave, en español e inglés"}),...l.w.map(def)),
   el("div",{className:"card"},el("h2",{textContent:"⚠️ Error común"}),p(l.ojo)),
   btn("Seguir: practicar",practicar,"pri"),btn("🖨️ Hoja para imprimir",()=>hoja(n)),btn("Ya lo sé: ir a las preguntas",comprobar,"link"));
 }
 function practicar(){
  const s=btn("Seguir",hacer);
  pantalla(salir(),arriba(2),el("h1",{textContent:"Practica aquí"}),hacerLab(l.lab,()=>s.classList.add("pri")),s);
 }
 function hacer(){
  const s=btn("Seguir: comprobar",comprobar);
  pantalla(salir(),arriba(3),el("h1",{textContent:"Hazlo de verdad"}),p("Marca cada paso cuando lo hagas."),el("div",{className:"card"},marcas(l.haz,v=>s.classList.toggle("pri",v))),p("Si ahora no puedes, sigue y vuelve después.","soft"),s);
 }
 function comprobar(){
  ronda(mezclar(l.q.map((_,i)=>`c${n}:${i}`)),"Comprueba lo que aprendiste",(k,v)=>{if(!Cuenta.vista(k))Cuenta.marcar(k,v)},bien=>{
   Cuenta.guardar({tema:"c"+n,bien,total:l.q.length,f:new Date().toISOString()});Cuenta.leer("c"+n);
   const x=siguiente();
   pantalla(el("h1",{textContent:"🎉 ¡Lección terminada!"}),el("div",{className:"card bien"},p(`Acertaste ${bien} de ${l.q.length}.`),p("Estas preguntas volverán otros días para que las recuerdes.")),...(bien<4?[btn("Leer la lección otra vez",()=>empezar(n))]:[]),btn("Listo por hoy",()=>inicio("hoy"),"pri"),...(x?[btn("Avanzar más: "+titulo(x),()=>abrir(x))]:[]));
  });
 }
}
function practica(s){
 const x=PRACTICAS[s-1],id="p"+s,ya=Cuenta.leida(id),b=btn(ya?"Volver a mi ruta":"Terminé la práctica",()=>{
  if(ya){inicio("ruta");return}
  Cuenta.leer(id);const y=siguiente();
  pantalla(el("h1",{textContent:"🎉 ¡Práctica terminada!"}),el("div",{className:"card bien"},p(`Completaste ${PASOS.filter(hecho).length} de ${PASOS.length} pasos de la Etapa 0.`)),...(s===PRACTICAS.length?[btn("Hacer la prueba de la Etapa 0",prueba,"pri")]:[]),btn("Listo por hoy",()=>inicio("hoy"),s===PRACTICAS.length?"":"pri"),...(y?[btn("Avanzar más: "+titulo(y),()=>abrir(y))]:[]))});
 if(!ya)b.disabled=true;
 const nota=p("Marca todos los pasos para terminar.","soft nop");nota.hidden=ya;
 pantalla(salir(),p(`Semana ${s} · Práctica con un adulto cerca · unos 45 minutos`,"soft"),el("h1",{textContent:x.t}),p(x.m),el("div",{className:"card"},marcas(x.pasos,v=>{if(!ya){b.disabled=!v;b.classList.toggle("pri",v);nota.hidden=v}})),
  el("div",{className:"card"},el("h2",{textContent:"Para mostrar"}),p(x.entrega)),nota,b,btn("🖨️ Imprimir",()=>window.print(),"nop"));
}
// Prueba de la etapa: dos preguntas al azar de cada semana. No es un examen con certificado.
function prueba(){
 const META=16,ks=mezclar(TEMAS_SEMANA.flatMap((_,s)=>mezclar([1,2,3].flatMap(k=>[0,1,2,3,4].map(i=>`c${3*s+k}:${i}`))).slice(0,2))),falla=new Set();
 pantalla(salir(),el("h1",{textContent:"Prueba de la Etapa 0"}),p(`Son ${ks.length} preguntas, dos de cada semana. La meta es acertar ${META}.`),p("Puedes repetirla cuando quieras: las preguntas cambian. No da certificado."),btn("Empezar",()=>ronda(ks,"Prueba de la Etapa 0",(k,v)=>{if(!v)falla.add(Math.ceil(+k.slice(1).split(":")[0]/3))},bien=>{
  Cuenta.guardar({tema:"etapa0",bien,total:ks.length,f:new Date().toISOString()});
  pantalla(el("h1",{textContent:`${bien} de ${ks.length}`}),el("div",{className:"card"+(bien>=META?" bien":"")},p(bien>=META?"🎉 ¡Meta lograda! Tienes la base para empezar CompTIA A+.":"Todavía falta un poco. Repasa estas semanas y vuelve a intentarlo."),...[...falla].sort((a,b)=>a-b).map(s=>p(`Semana ${s}: ${TEMAS_SEMANA[s-1]}`,"soft"))),btn("Ir a mi ruta",()=>inicio("ruta"),"pri"));
 }),"pri"));
}
function juego(vistas){
 const lista=mezclar(vistas).slice(0,10);let i=0,bien=0;(function otra(){
  if(i>=lista.length){pantalla(el("h1",{textContent:`${bien} de ${lista.length}`}),p("Esto es solo para practicar: tu repaso no cambia."),btn("Volver",()=>inicio("palabras"),"pri"));return}
  const w=lista[i++];elegir(`${i} de ${lista.length} · ${w[2]}`,`¿Cómo se dice "${w[0]}" en inglés?`,mezclar([w,...mezclar(vistas.filter(x=>x[1]!==w[1])).slice(0,3)]).map(x=>({t:x[1],v:x===w,en:true})),v=>{if(v)bien++},otra);
 })();
}
// Hoja: la lección en una página, las preguntas en otra y las respuestas en la última. El orden de las opciones es fijo.
function hoja(n){
 const l=leccion(n),giro=(q,i)=>{const o=q.slice(1),g=(n+i)%3;return[...o.slice(g),...o.slice(0,g)]},pie=()=>p("Curso de Computación desde cero · Lección "+n,"soft");
 pantalla(salir(),btn("🖨️ Imprimir",()=>window.print(),"pri nop"),
  el("section",{className:"hoja"},el("h1",{textContent:`Lección ${n}: ${l.t}`}),...l.b.flatMap(([h,t])=>[el("h2",{textContent:h}),p(t)]),el("h2",{textContent:"Palabras clave"}),el("ul",{},...l.w.map(w=>el("li",{},el("b",{textContent:w[0]}),` (${w[1]}): ${w[2]}`))),el("h2",{textContent:"Error común"}),p(l.ojo),el("h2",{textContent:"Hazlo de verdad"}),el("ul",{},...l.haz.map(t=>el("li",{textContent:"☐ "+t}))),pie()),
  el("section",{className:"hoja"},el("h1",{textContent:`Preguntas de la lección ${n}`}),p("Nombre: ______________________    Fecha: ____________"),el("ol",{},...l.q.map((q,i)=>el("li",{},p(q[0]),...giro(q,i).map((t,k)=>p(`${"abc"[k]}) ${t}`))))),pie()),
  el("section",{className:"hoja"},el("h1",{textContent:`Respuestas de la lección ${n}`}),el("ol",{},...l.q.map((q,i)=>{const o=giro(q,i);return el("li",{textContent:`${"abc"[o.indexOf(q[1])]}) ${q[1]}`})})),pie()));
}

inicio();
Cuenta.iniciar(()=>{if(enInicio)inicio()});
