// Hoja de ruta de 2027. Las fechas son una sugerencia: nadie queda bloqueado por ir antes o después.
// La semana 1 empieza el lunes 4 de enero de 2027.
const INICIO=[2027,0,4];
const ETAPAS=[
 {t:"Base cero",desde:1,hasta:10,meta:"Usar la computadora con seguridad, explicar sus partes y resolver fallas sencillas",lista:true},
 {t:"CompTIA A+ Core 1: equipos y redes",desde:11,hasta:29,meta:"Reconocer cada pieza, montar una red de casa y encontrar fallas de equipos"},
 {t:"CompTIA A+ Core 2: sistemas y seguridad",desde:30,hasta:49,meta:"Manejar Windows, Linux y macOS, proteger equipos y atender a una persona con un problema"},
 {t:"Cierre del año",desde:50,hasta:51,meta:"Rendir los dos simulacros completos y presentar un proyecto final"}
];
// [semana, tema, objetivos oficiales, práctica]. Los objetivos de Core 1 (220-1201) empiezan con "1-" y los de Core 2 (220-1202) con "2-".
const RUTA=[
 [11,"Placa base y procesador",["1-3.5"],"Identificar las partes en una placa vieja o en fotos"],
 [12,"BIOS, tarjetas y fuente de poder",["1-3.5","1-3.6"],"👨 Mirar la configuración UEFI sin cambiar nada"],
 [13,"RAM y almacenamiento",["1-3.3","1-3.4"],"Elegir la RAM y el SSD correctos para un equipo"],
 [14,"Cables, conectores y pantallas",["1-3.1","1-3.2"],"Clasificar los cables que hay en casa"],
 [15,"Fallas de placa, energía y discos",["1-5.1","1-5.2"],"Resolver cinco casos escritos"],
 [16,"Fallas de imagen y repaso de equipos",["1-5.3"],"👨 Abrir juntos una computadora vieja, sin energía"],
 [17,"Portátiles, tabletas y accesorios",["1-1.1","1-1.2"],"Hacer la ficha de una portátil"],
 [18,"Celulares: conexión y fallas",["1-1.3","1-5.4"],"Emparejar un aparato Bluetooth y anotar los pasos"],
 [19,"Aparatos de red y tipos de internet",["1-2.5","1-2.7"],"Comparar dos planes de internet reales"],
 [20,"Puertos y protocolos",["1-2.1"],"Tarjetas de memoria: un puerto, un servicio"],
 [21,"Direcciones IP y red de casa",["1-2.6"],"Anotar IP, máscara y puerta de enlace de un equipo"],
 [22,"Wifi y herramientas de red",["1-2.2","1-2.8"],"Medir canales y señal en la casa"],
 [23,"Servidores, DNS y DHCP",["1-2.3","1-2.4"],"Consultar nombres con nslookup"],
 [24,"Fallas de red y repaso de redes",["1-5.5"],"Resolver tres fallas de red simuladas"],
 [25,"Impresoras: instalar, mantener y arreglar",["1-3.7","1-3.8","1-5.6"],"Instalar o revisar una impresora"],
 [26,"Virtualización y nube",["1-4.1","1-4.2"],"👨 Crear una máquina virtual de práctica"],
 [27,"Descanso",[],"Repaso libre"],
 [28,"Descanso",[],"Repaso libre"],
 [29,"Repaso y simulacro de Core 1",[],"Simulacro de 90 minutos"],
 [30,"Sistemas operativos y ediciones de Windows",["2-1.1","2-1.3"],"Comparar Windows Home y Pro"],
 [31,"Instalar sistemas y programas",["2-1.2","2-1.10"],"Instalar un sistema en la máquina virtual"],
 [32,"Herramientas de Windows",["2-1.4"],"Buscar un error en el Visor de eventos"],
 [33,"Comandos de Windows",["2-1.5"],"Diez misiones en la terminal"],
 [34,"Configurar Windows y su red",["2-1.6","2-1.7"],"Compartir una carpeta en casa"],
 [35,"macOS y trabajo en la nube",["2-1.8","2-1.11"],"Preparar un espacio compartido"],
 [36,"Linux",["2-1.9"],"Crear carpetas y permisos en Linux"],
 [37,"Fallas de Windows y repaso de sistemas",["2-3.1"],"Reparar un arranque en la máquina virtual"],
 [38,"Medidas de seguridad y seguridad de Windows",["2-2.1","2-2.2"],"Crear una cuenta estándar y probar permisos"],
 [39,"Seguridad del wifi y del router",["2-2.3","2-2.10"],"👨 Revisar juntos el router de casa"],
 [40,"Malware y cómo quitarlo",["2-2.4","2-2.6"],"Ordenar los diez pasos en un caso"],
 [41,"Engaños, ataques y navegador seguro",["2-2.5","2-2.11"],"Clasificar veinte mensajes"],
 [42,"Proteger computadoras y celulares",["2-2.7","2-2.8"],"Lista de seguridad para un equipo"],
 [43,"Fallas de celulares y de seguridad",["2-3.2","2-3.3","2-3.4"],"Resolver seis casos"],
 [44,"Documentar y controlar cambios",["2-4.1","2-4.2"],"Escribir tres tickets"],
 [45,"Copias de seguridad y borrado de datos",["2-4.3","2-2.9"],"Restaurar una carpeta desde la copia"],
 [46,"Seguridad física y medio ambiente",["2-4.4","2-4.5"],"Preparar un lugar de trabajo seguro"],
 [47,"Privacidad, licencias y trato con la gente",["2-4.6","2-4.7"],"Actuar una atención difícil"],
 [48,"Scripts, acceso remoto e IA",["2-4.8","2-4.9","2-4.10"],"Escribir un script que copie una carpeta"],
 [49,"Repaso y simulacro de Core 2",[],"Simulacro de 90 minutos"],
 [50,"Simulacros finales y puntos débiles",[],"Repetir los dos simulacros"],
 [51,"Proyecto final",[],"Atender un caso completo delante de la familia"]
];
const fechaSemana=n=>new Date(INICIO[0],INICIO[1],INICIO[2]+7*(n-1));
