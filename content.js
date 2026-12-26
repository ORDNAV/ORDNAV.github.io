/* Shared bilingual content object. Load this before app.js (index/about)
   or before the v2 render script. No em dashes anywhere. */
var C={
es:{
/* --- shared chrome --- */
simLive:"en vivo",navLab:"Laboratorio",ctaLab:"Ver las simulaciones",
izhTitle:"Red de impulsos de Izhikevich",izhAria:"Diagrama de ráster en vivo de una red de neuronas de impulsos, con la tasa poblacional y el potencial de membrana de una neurona.",
izhExc:"excitatorias",izhInh:"inhibitorias",izhRateTag:"tasa poblacional",izhVTag:"V de la neurona 0",
izhEq:"v′ = 0.04v² + 5v + 140 − u + I  ·  u′ = a(bv − u)  ·  si v ≥ 30 mV: v ← c, u ← u + d",
izhDrive:"Entrada talámica",izhStim:"Pulso",izhRateK:"Tasa media",
labHeading:"Laboratorio en vivo",
labIntro:"Las simulaciones de esta página no son animaciones grabadas. Cada panel integra su modelo en el navegador mientras la página está abierta, con el método numérico y los parámetros indicados. Los controles cambian los parámetros de la integración en curso.",
labNote:"Código de las simulaciones: sims.js, JavaScript sin bibliotecas. Los núcleos numéricos están separados del dibujo y se pueden ejecutar sin navegador.",
mlTitle:"Neurona de Morris-Lecar",mlModel:"plano de fase · RK4 0.25 ms",mlAria:"Plano de fase V contra w del modelo de Morris-Lecar con nulclinas y trayectoria, y la traza del voltaje en el tiempo.",
mlEq:"C·V′ = I − g_Ca·m∞(V)(V − V_Ca) − g_K·w(V − V_K) − g_L(V − V_L)  ·  w′ = φ(w∞(V) − w)/τ_w(V)",
mlCtl:"Corriente aplicada I",mlStateK:"Régimen",mlFK:"Frecuencia",mlRest:"reposo",mlSpiking:"disparo periódico",
mlDesc:"Al aumentar la corriente, el punto de equilibrio pierde estabilidad en una bifurcación de Hopf y aparece un ciclo límite: la neurona pasa de reposo a disparo periódico. Las líneas punteadas son las nulclinas de V y de w. Un clic en el plano de fase coloca el estado en ese punto.",
tdseTitle:"Paquete de onda y barrera",tdseModel:"Crank-Nicolson · 512 nodos",tdseAria:"Densidad de probabilidad de un paquete de onda gaussiano que incide sobre una barrera de potencial.",
tdseEq:"i·∂ψ/∂t = −½·∂²ψ/∂x² + V(x)·ψ    (ħ = m = 1)",
tdseCtl:"Altura de la barrera V₀",tdseTK:"Transmitido",tdseRK:"Reflejado",tdseNK:"Norma",
tdseDesc:"Con V₀ mayor que la energía E del paquete, una fracción de la probabilidad cruza la barrera por efecto túnel. El esquema de Crank-Nicolson es unitario: la norma mostrada se conserva durante toda la integración. Es la referencia clásica contra la que comparo los solucionadores neuronales en quantum-ml-pinn.",
navCourse:"Curso",featHeading:"Curso principal",featDate:"Diciembre 2026 · en inglés",featCta:"Ver el curso en GitHub",
featNote:"Archivo harness_gpu_course.html en el repositorio math-physics-notes. Se descarga y se abre en el navegador.",
rfTitle:"Modelo roofline",rfModel:"instrumento del módulo 2.3 del curso",rfAria:"Gráfica log-log del modelo roofline: tasa alcanzable en Gflop/s contra intensidad aritmética en flop por byte.",
rfEq:"P ≤ min(P_pico, I·B)    ·    cruce en I* = P_pico / B",
rfKernel:"Kernel",rfBw:"Ancho de banda B",rfBoundK:"Cota (Gflop/s)",rfRegK:"Régimen",rfBand:"limitado por ancho de banda",rfArith:"limitado por aritmética",
rfKernels:["SAXPY, float: 2 flops, 12 B","Calor, 5 puntos, double: 7 flops, 16 B","Izhikevich, actualización: 20 flops, 37 B","Izhikevich, entrada densa N = 1000: 1000 flops, 5000 B"],
rfDesc:"La mayoría de los kernels científicos en GPU están limitados por el ancho de banda de memoria y no por la aritmética. El modelo da la cota antes de escribir código. Valores por omisión: cifras de hoja de datos en precisión simple de una Tesla T4 (8.1 Tflop/s, 320 GB/s).",
featLede:"Curso interactivo sobre harness engineering: el runtime que convierte un modelo de lenguaje en un agente (loop, contexto, herramientas, permisos, verificación). Se aplica a código numérico y a cómputo en GPU con CUDA C, y cierra con una parte sobre un stack de producción: API de Claude, MCP en Rust, Google Cloud y R.",
featNums:[{n:"23",t:"módulos"},{n:"10",t:"laboratorios"},{n:"1",t:"capstone"},{n:"145",t:"horas"}],
featTags:["Harness","Agentes","CUDA C","GPU","MCP","Rust"],
featParts:[
 {h:"Fundamentos del harness",t:"Loop, contexto, herramientas, permisos y verificación."},
 {h:"Cómputo GPU con CUDA C",t:"Modelo roofline, patrones, kernels para PDE y ODE, y una red de Izhikevich."},
 {h:"Harness para ciencia en GPU",t:"El harness aplicado a cargas científicas sobre GPU."},
 {h:"Stack de producción",t:"API de Claude, MCP en Rust, Google Cloud y R."},
 {h:"Práctica",t:"Diez laboratorios y un proyecto capstone."}
],
notesHeading:"Cursos y notas",pAll:"Todos",pMore:"Detalle",
stats:[{n:"8",t:"años con datos en producción"},{n:"191M",t:"puntos LiDAR en una sola reconstrucción de superficie"},{n:"3",t:"nodos en el clúster de cómputo propio"},{n:"8",t:"cursos interactivos publicados"}],
notesIntro:"Cursos interactivos en HTML autónomo, escritos como material de estudio propio y publicados en el repositorio math-physics-notes.",
notes:[
 {k:"Matemáticas",t:"Técnicas de demostración y razonamiento matemático",f:"proof-course.html"},
 {k:"Matemáticas",t:"Conjuntos, grupos y teoría de Lie",f:"set_group_lie_course.html"},
 {k:"Matemáticas",t:"Álgebras de Lie",f:"lie_algebra_course.html"},
 {k:"Control",t:"Métodos conjuntistas para teoría de control",f:"set_theory_control_course.html"},
 {k:"Física",t:"Mecánica cuántica",f:"quantum_mechanics_course.html"},
 {k:"Cómputo",t:"Tensores y kernels",f:"tensors_kernels_course.html"},
 {k:"Sistemas inteligentes",t:"Métodos variacionales para sistemas inteligentes",f:"variational_intelligent_systems_course.html"},
 {k:"Programación",t:"Python y sentido de datos",f:"python_data_sense_course.html"}
],

navHome:"Inicio",navProjects:"Proyectos",navAbout:"Perfil",navContact:"Contacto",navEditorial:"Versión editorial ↗",navConnectome:"Conectoma 3D ↗",
/* --- hero (index) --- */
eyebrow:"Motores 3D · Gemelos digitales · Sistemas neuronales",
heroName:"Gerónimo Ordóñez Navarro",
heroTagline:"CTO en Acabados Iberana, donde dirijo MatPro3D. Ingeniero en mecatrónica con base en neurociencia de sistemas y física computacional: construyo motores gráficos y gemelos digitales 3D, modelo sistemas neuronales y llevo machine learning a datos reales (191M de puntos LiDAR). La red de impulsos de esta página se está integrando en este momento.",
metaFocusK:"Enfoque",metaFocusV:"Motores 3D · Gemelos digitales · ML",
metaBaseK:"Base",metaBaseV:"CDMX / Querétaro",
metaStatusK:"Estado",metaStatusV:"Abierto a colaboraciones",
ctaProjects:"Proyectos",ctaContact:"Escribir un correo",
/* --- about (index intro) --- */
aboutHeading:"Sobre mí",
aboutP1:"Soy CTO en <a href=\"https://iberana.com\" target=\"_blank\" rel=\"noopener\">Acabados Iberana</a>, donde dirijo MatPro3D: una plataforma nativa en 3D para el ciclo completo de una obra, desarrollada en conjunto por Acabados Iberana y por mí. Su base es un motor gráfico para CAD con núcleo geométrico exacto, cuyos fundamentos están comprobados con demostración formal en Lean 4. En paralelo investigo gemelos digitales neuromórficos, redes neuronales con restricciones físicas para cómputo cuántico y simulación diferenciable.",
aboutP2:"Llegué aquí desde la neurociencia de sistemas: construí redes neuronales desde la tesis de licenciatura y adopté las ecuaciones diferenciales y la mecánica hamiltoniana como lenguaje de modelado. La ingeniería en mecatrónica me dio hardware y control. Llevo ocho años con datos en producción, desde análisis electoral hasta reconstrucción neuronal de superficies sobre 191 millones de puntos LiDAR y una suite LiDAR + GNSS para UAV.",
aboutMoreLink:"Leer el perfil completo",
expHeading:"Experiencia y Stack",
projectsHeading:"Proyectos",industrialLabel:"Industrial",academicLabel:"I+D",neuroLabel:"Sistemas neuronales",
backgroundHeading:"Formación",educationLabel:"Educación",languagesLabel:"Idiomas",
contactHeading:"Contacto",contactTagline:"Disponible para conversar sobre colaboraciones en sistemas neuronales, simulación, gemelos digitales o cómputo cuántico.",
emailLabel:"Correo",locationLabel:"Ubicación",footNote:"Sitio construido con HTML/CSS/JS puro, sin frameworks.",
/* --- about.html --- */
pageEyebrow:"Perfil · versión extendida",
backHome:"Volver al inicio",
aboutTitle:"Un ingeniero que aprende sistemas modelándolos",
aboutLede:"La versión larga: por qué elegí la neurociencia de sistemas, cómo terminé construyendo motores gráficos y de simulación, y qué busco resolver a continuación.",
aboutLong:[
 {no:"01",h:"Cómo pienso los sistemas",paras:[
  "Me interesa una sola pregunta, formulada de muchas maneras: cómo un sistema (biológico, físico o artificial) organiza información y la convierte en comportamiento. Elegí la neurociencia de sistemas como punto de entrada porque es donde esa pregunta se vuelve concreta: neuronas reales, dinámicas medibles y una brecha honesta entre lo que observamos y lo que sabemos modelar.",
  "Con el tiempo entendí que mi herramienta favorita para pensar no es un lenguaje de programación, sino el cálculo diferencial. Las ecuaciones diferenciales y la mecánica hamiltoniana me dan una gramática para describir cómo cambian los sistemas; el machine learning me da la forma de ajustar esos modelos a datos que no caben en una intuición."
 ]},
 {no:"02",h:"De la neurociencia al código",paras:[
  "Construí mi primera red neuronal para la tesis de licenciatura, modelando el sistema de control motor humano con miras a aplicaciones clínicas. No fue un ejercicio de librería: implicó decidir qué del sistema biológico valía la pena aproximar y qué era ruido, y esa disciplina de recortar el modelo al hueso es la que sigo aplicando.",
  "La ingeniería en mecatrónica fue el vehículo formal, el que me dio hardware, control y la costumbre de que las cosas tienen que funcionar fuera del cuaderno. La neurociencia, la física y el machine learning son las herramientas que elegí dominar por cuenta propia, porque son las que responden a la pregunta que me importa."
 ]},
 {no:"03",h:"Datos en producción, a escala real",paras:[
  "En paralelo a lo académico llevo ocho años haciendo que los datos funcionen en producción. Empecé con análisis electoral y georreferenciación, y hoy trabajo con pipelines geoespaciales que procesan más de 190 millones de puntos LiDAR, con reconstrucción neuronal de superficies y gemelos digitales industriales.",
  "Esa doble vida importa: sé lo que cuesta que un modelo sobreviva al contacto con datos sucios, memoria finita y plazos reales. La investigación me enseñó a preguntar bien; la ingeniería en producción me enseñó a entregar. Trato de no soltar ninguna de las dos."
 ]},
 {no:"04",h:"Lo que estoy construyendo",paras:[
  "Como CTO de <a href=\"https://iberana.com\" target=\"_blank\" rel=\"noopener\">Acabados Iberana</a> dirijo MatPro3D, una plataforma nativa en 3D para el ciclo completo de una obra: diseño, catálogo de proveedores, venta, seguimiento de obra, postventa y mantenimiento sobre un mismo modelo. Es un trabajo conjunto de Acabados Iberana y mío. Su base es un motor gráfico para CAD cuyo núcleo geométrico decide interferencias, contactos y cotas de forma exacta; reúne topología, geometría diferencial y geometría computacional, y sus fundamentos están comprobados en Lean 4 con Mathlib.",
  "En investigación, mi proyecto central es MODiPhy, un motor de simulación física modular y distribuido escrito sobre JAX, Equinox y Diffrax, que corre en un cluster de cómputo que armé en casa. La idea es un núcleo diferenciable donde la física (ecuaciones diferenciales neuronales, mecánica hamiltoniana) sea aprendible de extremo a extremo, no cableada a mano.",
  "El roadmap apunta a dos frentes que me obsesionan: machine learning cuántico y gemelos digitales neuromórficos, con redes de impulsos sobre el mismo motor. Construir la infraestructura yo mismo, orquestador y workers incluidos, no es masoquismo: es la única forma que conozco de entender un sistema de verdad.",
  "Desde 2026 desarrollo además una plataforma propia de gemelos digitales 3D. La geometría y la topología se generan en Python, la ingeniería se calcula en R y el entregable es un visor 3D en un solo archivo HTML que funciona sin conexión. La he aplicado a obra, a producto y a infraestructura eléctrica e hídrica sobre sitios simulados."
 ]},
 {no:"05",h:"Hacia dónde voy",paras:[
  "Me interesan las colaboraciones donde la ingeniería de ML seria se cruce con problemas científicos reales: simulación, sistemas geoespaciales, cómputo cuántico o modelado de sistemas complejos. Me muevo cómodo entre el paper y el pipeline, y disfruto los proyectos donde nadie ha decidido todavía cuál de los dos manda.",
  "Si estás construyendo algo en esa intersección, escríbeme. La versión corta de mi trabajo está en la página principal; esta es la conversación más larga."
 ]}
],
principlesLabel:"Cómo trabajo",
principles:[
 {n:"01",strong:"Modelar antes que memorizar.",text:"prefiero entender un sistema construyendo su versión mínima que leyendo sobre él."},
 {n:"02",strong:"El código es un experimento.",text:"si no puedo medir si algo mejoró, todavía no terminé de definir el problema."},
 {n:"03",strong:"Escala real o no cuenta.",text:"un resultado que solo vive en el notebook es una hipótesis, no un entregable."},
 {n:"04",strong:"Cruzar disciplinas a propósito.",text:"las mejores ideas suelen venir de mover una herramienta de un campo a otro."}
],
nowLabel:"En curso",
nowText:"CTO en <a href=\"https://iberana.com\" target=\"_blank\" rel=\"noopener\">Acabados Iberana</a>, a cargo de MatPro3D y de su motor gráfico para CAD nativo en 3D. En paralelo: gemelos digitales neuromórficos y MODiPhy (motor de simulación diferenciable).",
factsLabel:"Datos rápidos",
facts:[
 {lab:"Base",val:"CDMX / Querétaro"},
 {lab:"Enfoque",val:"Motores 3D · Gemelos digitales · ML"},
 {lab:"Experiencia",val:"8 años con datos en producción"},
 {lab:"Escala",val:"191M de puntos LiDAR"}
],
focusLabel:"Áreas de interés",
focus:["Motores gráficos y CAD 3D","Gemelos digitales 3D","Verificación formal","Simulación diferenciable","Ingeniería neuromórfica","Machine learning cuántico","Sistemas geoespaciales"],
education:[
  {primary:"Lic. en Ingeniería en Mecatrónica",secondary:"Universidad Anáhuac México · 2024"},
  {primary:"Diplomado en Ciencias de Datos",secondary:"IIMAS · UNAM · 2026"},
  {primary:"Diplomado en Neurociencias Computacionales",secondary:"Neuromatch Academy · 2022"},
  {primary:"Diplomado en Robótica Aplicada",secondary:"ARACT · UNAM · 2020"},
],
languages:[{primary:"Español",secondary:"Nativo",lvl:6},{primary:"Inglés",secondary:"Bilingüe · CAE C1",lvl:5},{primary:"Francés",secondary:"Intermedio · DELF A2",lvl:2}],
jobs:[
  {title:"Chief Technology Officer (CTO)",company:"Acabados Iberana",dates:"Sept 2026 - Actual",current:true,bullets:["Diseño del sistema tecnológico corporativo: ERP, metodología de desarrollo de software e incorporación de IA","Sistema de gestión integrado ISO 9001 + ISO/IEC 27001 para obra, diseño de producto y manufactura","Auditoría y automatización de datos sobre Google Workspace y GCP (Apps Script, Cloud Run)","MatPro3D: dirección del diseño y desarrollo de la plataforma nativa en 3D y de su motor gráfico para CAD","Aplicación de gemelos digitales 3D a producto y obra"]},
  {title:"Desarrollador Geoespacial",company:"Traxión",dates:"May - Ago 2026",bullets:["Sistema de monitoreo en tiempo real para alertas de rutas y reportes de calidad","Recálculo de rutas para afinado de cotizaciones y pagos","Ingeniería de datos geoespaciales e integración de APIs","Stack: Python, SQL, PowerShell, PHP, Java, Angular, AWS RDS, AWS S3, Docker"]},
  {title:"Arquitecto en Soluciones Geoespaciales",company:"GeoEarth",dates:"Sept 2025 - May 2026",bullets:["Integración de suite de sensores acoplados: GNSS Trimble Applanix + LiDAR Hesai para prototipo montado en UAV, con procesamiento de nube de puntos en tiempo real (montaje, calibración y pipeline en Ubuntu 22.04)","Simulación dinámica en ROS2 de sistema LiDAR + cámara: configuración de nodos y visualización en RViz","Diseño de sistema LSTM en R para predicción de temperatura (datos climatológicos desde 1950, imputación de ciclos estacionales); integrado a red IoT (Raspberry Pi, 3 nodos LoRa) para automatizar ventilación","Robot pipe crawler (Raspberry Pi 5, AI HAT, YOLOv8) para inspección autónoma de tuberías","Procesamiento de imágenes Sentinel-2 e imputación de datos en R; nubes de puntos LiDAR con TerraScan y CloudCompare; vuelo RPAS con UgCS","Gemelos Digitales Industriales (NVIDIA Omniverse, TerraExplorer). Modelado de contaminantes WRF + CALPUFF","QMS completo para certificación ISO 9001:2015 · QA Leader: toda la documentacion y capacitaciones del equipo"]},
  {title:"Líder de equipo Maker",company:"Aerobot Summer Camp · CDMX",dates:"Verano 2025",bullets:["Gestión de actividades pedagógicas de robótica para niños de 7 a 17 años","Control de inventario y contacto con clientes y proveedores"]},
  {title:"Ingeniero de Sitio (Freelance)",company:"Abyssal Solutions",dates:"Ago 2024 - May 2025",bullets:["Levantamientos en planta e ingeniería térmica para sistemas HVAC: cálculo de cargas térmicas, dimensionamiento y selección de equipos","Elaboración de cotizaciones técnicas a cliente; verificación de instalaciones para control de calidad"]},
  {title:"Analista de Datos Jr",company:"American Express",dates:"Ago 2021 - Ene 2022",bullets:["Migración de sistema de reportaje de Excel a Power BI para compliance (Metodología Ágil). DAX, SQL, R"]},
  {title:"Analista de Base de Datos",company:"Campaña Mikel Arriola · Georreferenciación",dates:"Ene - Jul 2018",bullets:["Visualización y análisis estadístico de datos electorales geolocalizados en R/Python","Herramienta interactiva de resultados electorales en vivo"]},
],
skillGroups:[
  {label:"Lenguajes",items:["Python","C++","R","SQL","JavaScript","PowerShell","PHP","Java"],accents:["Python","C++","SQL"]},
  {label:"ML / Simulación",items:["JAX","Equinox","Diffrax","PyTorch","Pandas","NumPy","Matplotlib","YOLOv8","MediaPipe"],accents:["JAX","Equinox","PyTorch","Pandas"]},
  {label:"Frameworks / Herramientas",items:["ROS2","Angular","FastAPI","Node.js","PostGIS","three.js","Docker","Git","Power BI"],accents:["ROS2","FastAPI"]},
  {label:"Geoespacial",items:["GeoPandas","NKSR","NVIDIA Omniverse","TerraScan","CloudCompare","UgCS","Sentinel-2","WRF","CALPUFF"],accents:["NKSR","GeoPandas","TerraScan"]},
  {label:"Hardware / CAD",items:["Raspberry Pi","Ubuntu 22.04","OAK-D Lite","SolidWorks","Fusion 360","FreeCAD","Creality"],accents:["Raspberry Pi","SolidWorks"]},
],
industrial:[
{title:"MatPro3D",subtitle:"Plataforma nativa en 3D para el ciclo completo de una obra",badge:"En desarrollo",problem:"Una sola plataforma y un solo modelo 3D para diseñar, vender, construir y mantener. El modelo, con nivel de desarrollo LOD 600, es la única fuente de información: de él salen las cotas, las cantidades, los planos y el expediente de cada elemento. MatPro3D nace del trabajo conjunto de <a href=\"https://iberana.com\" target=\"_blank\" rel=\"noopener\" class=\"repo-inline-link\">Acabados Iberana ↗</a> y Gerónimo Ordóñez.",highlights:["Diseño y dibujo técnico directo en 3D, con cotas y tolerancias ligadas a la geometría y revisión de interferencias", "Catálogo de proveedores: cada elemento del modelo se asocia a un producto real, con su ficha y su origen", "Herramienta de venta: el cliente recorre y decide sobre el mismo modelo que después se construye", "Seguimiento de obra: lo construido se compara contra el modelo, con avance por zona y por elemento", "Postventa y mantenimiento de la infraestructura sobre el modelo entregado, con enfoque predictivo e inteligencia artificial", "Los planos 2D son una descarga opcional: un corte del modelo, no un documento aparte que pueda discrepar de él", "Estado: núcleo geométrico terminado (ver la tarjeta del motor gráfico en I+D); los módulos de la plataforma están en desarrollo"],stack:["Modelado 3D", "LOD 600", "Seguimiento de obra", "Mantenimiento predictivo", "IA"]},
{title:"Plataforma de gemelos digitales 3D",subtitle:"Obra, producto e infraestructura",badge:"Pre-print desarrollado",problem:"Plataforma propia para construir gemelos digitales 3D. La geometría y la topología se generan en Python, la ingeniería se calcula en R y el entregable es un visor 3D en un solo archivo HTML que funciona sin conexión.",highlights:["Gemelo de obra: modelo 3D del edificio con herramientas de cotas y medición y documentación por elemento","Gemelo de producto: despiece, mapas de esfuerzo y deformada, ergonomía y lista de materiales por pieza","Gemelos de subestación eléctrica (400/115/34.5 kV) y de sistema de agua potable (400 l/s) sobre sitios simulados","Servidor MCP propio para coordinar el trabajo entre equipos en red local"],stack:["Python","R","Node.js","three.js","IFC","MCP"]},
{title:"Suite LiDAR + GNSS para UAV",subtitle:"Nube de puntos en tiempo real · GeoEarth",badge:"Prototipo",problem:"Prototipo de suite de sensores acoplados para UAV: GNSS Trimble Applanix + LiDAR Hesai, con procesamiento de la nube de puntos en tiempo real. Integración física completa: montaje, calibración, pipeline de datos y validación de campo.",highlights:["Fusión de datos GNSS de grado industrial con nube de puntos LiDAR en tiempo real","Pipeline de procesamiento en Ubuntu 22.04"],stack:["GNSS Trimble Applanix","LiDAR Hesai","Python","Ubuntu 22.04"]},
{title:"Modelo de clima LSTM + IoT",subtitle:"Predicción de temperatura con series históricas",badge:"Pre-print desarrollado",problem:"Sistema LSTM en R para predicción de temperatura con datos climatológicos desde 1950 (UNAM + Gobierno), imputación de brechas y modelado de ciclos estacionales. Integrado a infraestructura IoT para automatización de oficina.",highlights:["Series climatológicas históricas desde 1950 con imputación de brechas","Red IoT de 3 nodos LoRa sobre Raspberry Pi para control automatizado de ventilación y cortinas","Optimización medible de consumo energético"],stack:["R","LSTM","Raspberry Pi","LoRa","IoT"]},
{title:"NKSR for Industrial Infrastructure",subtitle:"Neural Kernel Surface Reconstruction",badge:"Producción",problem:"Pipeline de reconstrucción neuronal de superficies para nubes de puntos LiDAR a escala industrial, con procesamiento en chunks para datasets que exceden los flujos estándar.",highlights:["Pipeline para datasets que exceden límites estándar de memoria","Aplicado en múltiples proyectos geoespaciales reales (hasta 191M de puntos)"],stack:["Python","Ubuntu","Open3D"],techBadge:"NVIDIA NKSR"},
{title:"PiGuard",subtitle:"Nodo de seguridad de red transparente",badge:"En desarrollo",problem:"Bridge Ethernet transparente (Raspberry Pi 5) para monitoreo de red en tiempo real, con 11 daemons de detección de amenazas corriendo bajo systemd. Producto orientado a distribución masiva.",highlights:["Detección de anomalías, scoring de riesgo cuántico (EWMA sobre cifrados TLS) y detección de DGA vía entropía de DNS","21 reglas Suricata personalizadas para patrones post-cuánticos (harvest now, decrypt later) y beaconing C2","Kill switch físico vía relé GPIO autenticado con TOTP"],stack:["Raspberry Pi 5","Suricata","Zeek","Python","systemd"]}],
academic:[
{title:"Motor gráfico para CAD nativo en 3D",subtitle:"Geometría exacta, topología y verificación formal",badge:"Pre-print desarrollado",problem:"Motor gráfico y núcleo geométrico de MatPro3D para dibujo técnico directo en 3D. Reúne topología, geometría diferencial, geometría computacional, análisis numérico y demostración formal en un mismo sistema, con implementación de producción en Rust. Investigación desarrollada con <a href=\"https://iberana.com\" target=\"_blank\" rel=\"noopener\" class=\"repo-inline-link\">Acabados Iberana ↗</a>.",highlights:["Topología: cada sólido es un conjunto regular cuya frontera es una variedad cerrada y orientada, validada por característica de Euler y género antes de entrar al modelo", "Geometría diferencial: pertenencia por número de giro (grado de la proyección radial sobre la esfera, por ángulo sólido), volumen por el teorema de la divergencia y giros sobre el grupo de rotaciones", "Geometría computacional: predicado de orientación exacto en aritmética entera, con un filtro en coma flotante cuya corrección está demostrada, incluido el modelo de redondeo IEEE 754", "Interferencias con demostración de corrección y de completitud: toda pareja de sólidos con interior común se detecta", "Contacto entre caras planas decidido como hecho geométrico, sin tolerancia; cada cota es un intervalo que contiene con certeza la distancia real y vale [0, 0] en el contacto («cota cerrada»)", "Giros libres sin redondear vértices: se conserva exactamente todo signo de orientación y las uniones entre elementos girados cierran sin error", "Motor gráfico: coordenadas enteras canónicas, float64 para el cálculo y float32 relativo a la cámara para el dibujo; proyección con profundidad invertida y rasterización sin huecos en aristas compartidas", "Sistemas: núcleo de producción en Rust; el modelo es una función determinista de un registro de operaciones encadenado, verificable por huella entre cliente y servidor", "Verificación formal: enunciados comprobados en Lean 4 con Mathlib, sin axiomas añadidos; cada resultado numérico se contrasta con una solución independiente", "Las construcciones, las demostraciones y el código son confidenciales y no se publican"],stack:["Topología", "Geometría diferencial", "Geometría computacional", "Rust", "Lean 4", "Mathlib"]},
{title:"PINN · Investigación en Quantum ML",subtitle:"Physics-Informed Neural Networks",badge:"Investigación",repoUrl:"https://github.com/ORDNAV/quantum-ml-pinn",problem:"Exploración del uso de Physics-Informed Neural Networks como herramienta de modelado en machine learning cuántico. Aplica razonamiento matemático formal (auditoría de pruebas, exploración pre-teorema) al diseño y validación de algoritmos en la intersección de simulación diferenciable y computación cuántica.",highlights:["Formulación de redes neuronales con restricciones físicas para problemas cuánticos","Razonamiento formal como herramienta de diseño: verificación de algoritmos antes de implementarlos","Intersección de ecuaciones diferenciales neuronales, mecánica hamiltoniana y QML"],stack:["Python","JAX","PINN","QML"]},
{title:"MODiPhy",subtitle:"Modular Intelligent Physics Engine",badge:"En desarrollo",problem:"Motor de simulación física distribuida para dinámicas diferenciables y aprendibles, corriendo sobre un cluster de cómputo propio.",highlights:["Núcleo diferenciable: ecuaciones diferenciales neuronales y mecánica hamiltoniana","Arquitectura distribuida: orquestador + workers sobre cluster doméstico · <a href=\"https://github.com/ORDNAV/cluster-guide\" target=\"_blank\" rel=\"noopener\" class=\"repo-inline-link\">cluster-guide ↗</a>"],stack:["JAX","Equinox","Diffrax","FastAPI"],roadmap:["Módulo de Quantum Machine Learning","Módulo de simulación en neurociencia computacional"]},
{title:"Arnés de entrenamiento para JAX",subtitle:"Checkpoints atómicos y reanudación exacta",badge:"Código abierto",repoUrl:"https://github.com/ORDNAV/jax-train-harness",problem:"Infraestructura de entrenamiento tolerante a fallos: un entrenamiento que se interrumpe y se reanuda termina en el mismo estado, bit a bit, que uno sin interrupción.",highlights:["Checkpoints atómicos verificados con SHA-256 y recuperación ante archivos dañados","Cola de trabajos: si un trabajador muere, otro continúa el trabajo desde su último checkpoint","15 pruebas automáticas que matan procesos a mitad del entrenamiento y comparan el estado final","Demostración: ecuación diferencial neuronal que aprende el modelo de neurona Morris-Lecar"],stack:["JAX","Equinox","Diffrax","Optax","pytest"]},
{title:"Volumetría con LiDAR 2D y flujo óptico",subtitle:"Medición de volumen de carga · desarrollo propio",badge:"Pre-print desarrollado",problem:"Sistema propio para medir el volumen de carga de camiones de volteo con un LiDAR 2D y una cámara infrarroja para flujo óptico. Fase actual: matemática, diseño y simulación; el MVP no está construido ni probado en campo.",highlights:["Referencia de partida: Bocharov et al. 2025, Computer Optics (MAE = 0.57 m³)","Medición por pares de pasadas: entrada con carga y salida en vacío","Simulación dinámica en ROS2 del sistema LiDAR 2D + cámara: configuración de nodos y visualización en RViz"],stack:["LiDAR 2D","Cámara infrarroja","Flujo óptico","ROS2","Python"]},
{title:"EPDS",subtitle:"Edge Pedestrian Detection System",badge:"Prototipo",problem:"Sistema de visión computacional para detectar peatones infantiles en tiempo real sobre hardware embebido de bajo costo.",highlights:["Modelo y pipeline optimizados para inferencia en el borde","Arquitectura ROS2 para integración en stacks de robótica/vehículos"],stack:["OAK-D Lite","YOLOv8n","MediaPipe","ROS2"]}],
neuro:[{title:"Gemelos digitales neuromórficos",subtitle:"Redes de impulsos para gemelos ciberfísicos",badge:"Pre-print desarrollado",problem:"Línea de ingeniería neuromórfica aplicada a gemelos digitales: modelos de neuronas y redes de impulsos integrados sobre un motor de simulación física (JAX, Diffrax y Equinox), para gemelos ciberfísicos cuya dinámica se calcula con cómputo inspirado en el sistema nervioso.",highlights:["Hoja de ruta de modelos: de Morris-Lecar a Hodgkin-Huxley, Wilson-Cowan y ecuaciones en derivadas parciales de campo neuronal", "Integración simpléctica de Verlet y despacho de trabajos entre los nodos del clúster", "Programación GPU como base del cómputo de las redes de impulsos", "Versiones reducidas de estos modelos corren en el laboratorio de esta página"],stack:["Redes de impulsos", "JAX", "Diffrax", "Equinox", "GPU"]},
{title:"Ingeniería inversa del control motor humano",badge:"Pre-print desarrollado",problem:"Modelado del sistema neural de control motriz para aplicaciones clínicas, enfocado en discapacidades motrices de extremidades superiores.",highlights:["Construcción y pre-entreno de una red neuronal artificial que aproxima el sistema de control biológico"],stack:["Redes neuronales","Neuroingeniería clínica"]},{title:"Madurez Matemática en Ingeniería",badge:"Pre-print desarrollado",problem:"Replicación de tesis doctoral de Brian Faulkner: evaluación cuantitativa de habilidades matemáticas en estudiantes de ingeniería vs. demanda real del mercado.",highlights:["Autopercepción de habilidades matemáticas contrastada con necesidades técnicas del mercado laboral"],stack:["Investigación educativa","Análisis cuantitativo"]}],
},
en:{
simLive:"live",navLab:"Lab",ctaLab:"See the simulations",
izhTitle:"Izhikevich spiking network",izhAria:"Live raster plot of a spiking neural network, with the population rate and the membrane potential of one neuron.",
izhExc:"excitatory",izhInh:"inhibitory",izhRateTag:"population rate",izhVTag:"V of neuron 0",
izhEq:"v′ = 0.04v² + 5v + 140 − u + I  ·  u′ = a(bv − u)  ·  if v ≥ 30 mV: v ← c, u ← u + d",
izhDrive:"Thalamic input",izhStim:"Pulse",izhRateK:"Mean rate",
labHeading:"Live lab",
labIntro:"The simulations on this page are not recorded animations. Each panel integrates its model in the browser while the page is open, with the numerical method and parameters shown. The controls change the parameters of the running integration.",
labNote:"Code for the simulations: sims.js, plain JavaScript with no libraries. The numerical cores are separated from the drawing code and can run without a browser.",
mlTitle:"Morris-Lecar neuron",mlModel:"phase plane · RK4 0.25 ms",mlAria:"Phase plane of V against w for the Morris-Lecar model with nullclines and trajectory, and the voltage trace over time.",
mlEq:"C·V′ = I − g_Ca·m∞(V)(V − V_Ca) − g_K·w(V − V_K) − g_L(V − V_L)  ·  w′ = φ(w∞(V) − w)/τ_w(V)",
mlCtl:"Applied current I",mlStateK:"Regime",mlFK:"Frequency",mlRest:"rest",mlSpiking:"periodic spiking",
mlDesc:"As the current increases, the equilibrium loses stability at a Hopf bifurcation and a limit cycle appears: the neuron goes from rest to periodic spiking. The dashed lines are the V and w nullclines. A click on the phase plane places the state at that point.",
tdseTitle:"Wave packet and barrier",tdseModel:"Crank-Nicolson · 512 nodes",tdseAria:"Probability density of a Gaussian wave packet hitting a potential barrier.",
tdseEq:"i·∂ψ/∂t = −½·∂²ψ/∂x² + V(x)·ψ    (ħ = m = 1)",
tdseCtl:"Barrier height V₀",tdseTK:"Transmitted",tdseRK:"Reflected",tdseNK:"Norm",
tdseDesc:"With V₀ above the packet energy E, a fraction of the probability crosses the barrier by tunnelling. The Crank-Nicolson scheme is unitary: the norm shown is conserved throughout the integration. It is the classical reference I compare the neural solvers against in quantum-ml-pinn.",
navCourse:"Course",featHeading:"Featured course",featDate:"December 2026 · in English",featCta:"See the course on GitHub",
featNote:"File harness_gpu_course.html in the math-physics-notes repository. Download it and open it in a browser.",
rfTitle:"Roofline model",rfModel:"instrument from module 2.3 of the course",rfAria:"Log-log plot of the roofline model: attainable rate in Gflop/s against arithmetic intensity in flop per byte.",
rfEq:"P ≤ min(P_peak, I·B)    ·    crossover at I* = P_peak / B",
rfKernel:"Kernel",rfBw:"Bandwidth B",rfBoundK:"Bound (Gflop/s)",rfRegK:"Regime",rfBand:"bandwidth-bound",rfArith:"arithmetic-bound",
rfKernels:["SAXPY, float: 2 flops, 12 B","Heat, 5-point, double: 7 flops, 16 B","Izhikevich, update: 20 flops, 37 B","Izhikevich, dense input N = 1000: 1000 flops, 5000 B"],
rfDesc:"Most scientific kernels on a GPU are limited by memory bandwidth, not by arithmetic. The model gives the bound before any code is written. Defaults: single-precision datasheet figures for a Tesla T4 (8.1 Tflop/s, 320 GB/s).",
featLede:"Interactive course on harness engineering: the runtime that turns a language model into an agent (loop, context, tools, permissions, verification). It is applied to numerical code and GPU computing in CUDA C, and closes with a part on a production stack: Claude API, MCP in Rust, Google Cloud, and R.",
featNums:[{n:"23",t:"modules"},{n:"10",t:"labs"},{n:"1",t:"capstone"},{n:"145",t:"hours"}],
featTags:["Harness","Agents","CUDA C","GPU","MCP","Rust"],
featParts:[
 {h:"Harness foundations",t:"Loop, context, tools, permissions, and verification."},
 {h:"GPU computing with CUDA C",t:"Roofline model, patterns, PDE and ODE kernels, and an Izhikevich network."},
 {h:"Harness for science on GPU",t:"The harness applied to scientific GPU workloads."},
 {h:"Production stack",t:"Claude API, MCP in Rust, Google Cloud, and R."},
 {h:"Practice",t:"Ten labs and a capstone project."}
],
notesHeading:"Courses and notes",pAll:"All",pMore:"Details",
stats:[{n:"8",t:"years with data in production"},{n:"191M",t:"LiDAR points in a single surface reconstruction"},{n:"3",t:"nodes in my own compute cluster"},{n:"8",t:"interactive courses published"}],
notesIntro:"Interactive courses in self-contained HTML, written as my own study material and published in the math-physics-notes repository.",
notes:[
 {k:"Mathematics",t:"Proof techniques and mathematical reasoning",f:"proof-course.html"},
 {k:"Mathematics",t:"Sets, groups, and Lie theory",f:"set_group_lie_course.html"},
 {k:"Mathematics",t:"Lie algebras",f:"lie_algebra_course.html"},
 {k:"Control",t:"Set-theoretic methods for control theory",f:"set_theory_control_course.html"},
 {k:"Physics",t:"Quantum mechanics",f:"quantum_mechanics_course.html"},
 {k:"Computing",t:"Tensors and kernels",f:"tensors_kernels_course.html"},
 {k:"Intelligent systems",t:"Variational methods for intelligent systems",f:"variational_intelligent_systems_course.html"},
 {k:"Programming",t:"Python and data sense",f:"python_data_sense_course.html"}
],

navHome:"Home",navProjects:"Projects",navAbout:"Profile",navContact:"Contact",navEditorial:"Editorial version ↗",navConnectome:"3D connectome ↗",
eyebrow:"3D engines · Digital twins · Neural systems",
heroName:"Gerónimo Ordóñez Navarro",
heroTagline:"CTO at Acabados Iberana, where I lead MatPro3D. Mechatronics engineer grounded in systems neuroscience and computational physics: I build graphics engines and 3D digital twins, model neural systems, and take machine learning to real data (191M LiDAR points). The spiking network on this page is being integrated right now.",
metaFocusK:"Focus",metaFocusV:"3D engines · Digital twins · ML",
metaBaseK:"Base",metaBaseV:"CDMX / Querétaro",
metaStatusK:"Status",metaStatusV:"Open to collaborations",
ctaProjects:"Projects",ctaContact:"Send an email",
aboutHeading:"About",
aboutP1:"I am CTO at <a href=\"https://iberana.com\" target=\"_blank\" rel=\"noopener\">Acabados Iberana</a>, where I lead MatPro3D: a native-3D platform for the full life cycle of a building project, developed jointly by Acabados Iberana and me. It is built on a CAD graphics engine with an exact geometric kernel, whose foundations are machine-checked in Lean 4. In parallel I do research on neuromorphic digital twins, physics-informed neural networks for quantum computing, and differentiable simulation.",
aboutP2:"I came to this from systems neuroscience: I have built neural networks since my undergraduate thesis and adopted differential equations and Hamiltonian mechanics as a modeling language. Mechatronics engineering gave me hardware and control. I have spent eight years with data in production, from electoral analytics to neural surface reconstruction on 191 million LiDAR points and a LiDAR + GNSS suite for UAV.",
aboutMoreLink:"Read the full profile",
expHeading:"Experience & Stack",
projectsHeading:"Projects",industrialLabel:"Industrial",academicLabel:"R&D",neuroLabel:"Neural systems",
backgroundHeading:"Background",educationLabel:"Education",languagesLabel:"Languages",
contactHeading:"Contact",contactTagline:"Open to conversations on collaborations in neural systems, simulation, digital twins, or quantum computing.",
emailLabel:"Email",locationLabel:"Location",footNote:"Built with plain HTML/CSS/JS, no frameworks.",
pageEyebrow:"Profile · extended version",
backHome:"Back to home",
aboutTitle:"An engineer who learns systems by modeling them",
aboutLede:"The long version: why I chose systems neuroscience, how I ended up building graphics and simulation engines, and what I want to solve next.",
aboutLong:[
 {no:"01",h:"How I think about systems",paras:[
  "I care about a single question, asked in many ways: how does a system (biological, physical, or artificial) organize information and turn it into behavior. I chose systems neuroscience as an entry point because that is where the question becomes concrete: real neurons, measurable dynamics, and an honest gap between what we observe and what we can model.",
  "Over time I realized my favorite tool for thinking is not a programming language but calculus. Differential equations and Hamiltonian mechanics give me a grammar for describing how systems change; machine learning gives me a way to fit those models to data that will not fit in an intuition."
 ]},
 {no:"02",h:"From neuroscience to code",paras:[
  "I built my first neural network for my undergraduate thesis, modeling the human motor control system with clinical applications in mind. It was not a library exercise: it meant deciding what of the biological system was worth approximating and what was noise, and that discipline of cutting a model to the bone is one I still apply.",
  "Mechatronics engineering was the formal vehicle, the one that gave me hardware, control, and the habit that things have to work outside the notebook. Neuroscience, physics, and machine learning are the tools I chose to master on my own, because they answer the question that matters to me."
 ]},
 {no:"03",h:"Data in production, at real scale",paras:[
  "Alongside the academic track, I have spent eight years making data work in production. I started with electoral analytics and georeferencing, and today I work on geospatial pipelines that process more than 190 million LiDAR points, with neural surface reconstruction and industrial digital twins.",
  "That double life matters: I know what it costs for a model to survive contact with dirty data, finite memory, and real deadlines. Research taught me to ask well; production engineering taught me to ship. I try not to let go of either one."
 ]},
 {no:"04",h:"What I am building",paras:[
  "As CTO of <a href=\"https://iberana.com\" target=\"_blank\" rel=\"noopener\">Acabados Iberana</a> I lead MatPro3D, a native-3D platform for the full life cycle of a building project: design, supplier catalog, sales, construction tracking, after-sales, and maintenance on a single model. It is joint work of Acabados Iberana and me. It is built on a CAD graphics engine whose geometric kernel decides clashes, contacts, and dimensions exactly; it brings together topology, differential geometry, and computational geometry, and its foundations are machine-checked in Lean 4 with Mathlib.",
  "In research, my core project is MODiPhy, a modular, distributed physics simulation engine written on JAX, Equinox, and Diffrax, running on a compute cluster I built at home. The idea is a differentiable core where the physics (neural differential equations, Hamiltonian mechanics) is learnable end to end, not hand-wired.",
  "The roadmap points at two fronts I am obsessed with: quantum machine learning and neuromorphic digital twins, with spiking networks on the same engine. Building the infrastructure myself, orchestrator and workers included, is not masochism: it is the only way I know to truly understand a system.",
  "Since 2026 I have also been developing my own 3D digital twin platform. Geometry and topology are generated in Python, the engineering is computed in R, and the deliverable is a 3D viewer in a single HTML file that works offline. I have applied it to construction sites, products, and electrical and water infrastructure on simulated sites."
 ]},
 {no:"05",h:"Where I am headed",paras:[
  "I am interested in collaborations where serious ML engineering meets real scientific problems: simulation, geospatial systems, quantum computing, or complex-systems modeling. I move comfortably between the paper and the pipeline, and I enjoy projects where nobody has decided yet which of the two is in charge.",
  "If you are building something at that intersection, write to me. The short version of my work lives on the main page; this is the longer conversation."
 ]}
],
principlesLabel:"How I work",
principles:[
 {n:"01",strong:"Model before memorizing.",text:"I would rather understand a system by building its minimal version than by reading about it."},
 {n:"02",strong:"Code is an experiment.",text:"if I cannot measure whether something improved, I have not finished defining the problem."},
 {n:"03",strong:"Real scale or it does not count.",text:"a result that only lives in the notebook is a hypothesis, not a deliverable."},
 {n:"04",strong:"Cross disciplines on purpose.",text:"the best ideas usually come from moving a tool from one field into another."}
],
nowLabel:"Currently",
nowText:"CTO at <a href=\"https://iberana.com\" target=\"_blank\" rel=\"noopener\">Acabados Iberana</a>, leading MatPro3D and its native-3D CAD graphics engine. In parallel: neuromorphic digital twins and MODiPhy (differentiable simulation engine).",
factsLabel:"Quick facts",
facts:[
 {lab:"Base",val:"CDMX / Querétaro"},
 {lab:"Focus",val:"3D engines · Digital twins · ML"},
 {lab:"Experience",val:"8 years with data in production"},
 {lab:"Scale",val:"191M LiDAR points"}
],
focusLabel:"Areas of interest",
focus:["Graphics engines and 3D CAD","3D digital twins","Formal verification","Differentiable simulation","Neuromorphic engineering","Quantum machine learning","Geospatial systems"],
education:[
  {primary:"B.Sc. in Mechatronics Engineering",secondary:"Universidad Anáhuac México · 2024"},
  {primary:"Diploma in Data Science",secondary:"IIMAS · UNAM · 2026"},
  {primary:"Diploma in Computational Neuroscience",secondary:"Neuromatch Academy · 2022"},
  {primary:"Diploma in Applied Robotics",secondary:"ARACT · UNAM · 2020"},
],
languages:[{primary:"Spanish",secondary:"Native",lvl:6},{primary:"English",secondary:"Bilingual · CAE C1",lvl:5},{primary:"French",secondary:"Intermediate · DELF A2",lvl:2}],
jobs:[
  {title:"Chief Technology Officer (CTO)",company:"Acabados Iberana",dates:"Sept 2026 - Present",current:true,bullets:["Design of the corporate technology system: ERP, software development methodology, and AI adoption","Integrated ISO 9001 + ISO/IEC 27001 management system covering construction sites, product design, and manufacturing","Data auditing and automation on Google Workspace and GCP (Apps Script, Cloud Run)","MatPro3D: lead the design and development of the native-3D platform and its CAD graphics engine","Application of 3D digital twins to products and construction sites"]},
  {title:"Geospatial Developer",company:"Traxión",dates:"May - Aug 2026",bullets:["Real-time monitoring system for route alerts and quality reports","Route recalculation for quotation and payment refinement","Geospatial data engineering and API integration","Stack: Python, SQL, PowerShell, PHP, Java, Angular, AWS RDS, AWS S3, Docker"]},
  {title:"Geospatial Solutions Architect",company:"GeoEarth",dates:"Sept 2025 - May 2026",bullets:["Coupled sensor suite integration: GNSS Trimble Applanix + LiDAR Hesai for a UAV-mounted prototype with real-time point cloud processing (physical assembly, calibration, data pipeline on Ubuntu 22.04)","ROS2 dynamic simulation of LiDAR + camera system: node configuration and RViz visualization for prototype validation","Designed an LSTM model in R for temperature prediction (climatological data since 1950, seasonal-cycle imputation); integrated into an IoT network (Raspberry Pi, 3-node LoRa) to automate office ventilation","Pipe crawler robot (Raspberry Pi 5, AI HAT, YOLOv8) for autonomous pipeline inspection","Sentinel-2 imagery processing and data imputation in R; LiDAR point cloud processing with TerraScan and CloudCompare; RPAS drone operations with UgCS","Industrial Digital Twins (NVIDIA Omniverse, TerraExplorer). Contaminant modeling: WRF + CALPUFF","Full QMS for ISO 9001:2015 certification · QA Leader: all documentation and training rollout"]},
  {title:"Maker Team Leader",company:"Aerobot Summer Camp · CDMX",dates:"Summer 2025",bullets:["Managed robotics pedagogy for kids ages 7 to 17","Inventory control and client/supplier coordination"]},
  {title:"Site Engineer (Freelance)",company:"Abyssal Solutions",dates:"Aug 2024 - May 2025",bullets:["On-site surveys and thermal engineering for HVAC systems: thermal load calculations, equipment sizing and selection","Technical quotations for clients; infrastructure verification for quality control"]},
  {title:"Junior Data Analyst",company:"American Express",dates:"Aug 2021 - Jan 2022",bullets:["Migrated reporting system from Excel to Power BI for compliance (Agile Methodology). DAX, SQL, R"]},
  {title:"Database Analyst",company:"Mikel Arriola Campaign · Georeferencing",dates:"Jan - Jul 2018",bullets:["Visualization and statistical analysis of georeferenced electoral data in R/Python","Live interactive tool for election results"]},
],
skillGroups:[
  {label:"Languages",items:["Python","C++","R","SQL","JavaScript","PowerShell","PHP","Java"],accents:["Python","C++","SQL"]},
  {label:"ML / Simulation",items:["JAX","Equinox","Diffrax","PyTorch","Pandas","NumPy","Matplotlib","YOLOv8","MediaPipe"],accents:["JAX","Equinox","PyTorch","Pandas"]},
  {label:"Frameworks / Tools",items:["ROS2","Angular","FastAPI","Node.js","PostGIS","three.js","Docker","Git","Power BI"],accents:["ROS2","FastAPI"]},
  {label:"Geospatial",items:["GeoPandas","NKSR","NVIDIA Omniverse","TerraScan","CloudCompare","UgCS","Sentinel-2","WRF","CALPUFF"],accents:["NKSR","GeoPandas","TerraScan"]},
  {label:"Hardware / CAD",items:["Raspberry Pi","Ubuntu 22.04","OAK-D Lite","SolidWorks","Fusion 360","FreeCAD","Creality"],accents:["Raspberry Pi","SolidWorks"]},
],
industrial:[
{title:"MatPro3D",subtitle:"Native-3D platform for the full life cycle of a building project",badge:"In development",problem:"One platform and one 3D model to design, sell, build, and maintain. The model, at LOD 600 level of development, is the single source of information: dimensions, quantities, plans, and the record of each element come from it. MatPro3D is formed from the joint work of <a href=\"https://iberana.com\" target=\"_blank\" rel=\"noopener\" class=\"repo-inline-link\">Acabados Iberana ↗</a> and Gerónimo Ordóñez.",highlights:["Design and technical drawing directly in 3D, with dimensions and tolerances bound to the geometry and clash review", "Supplier catalog: each element of the model is linked to a real product, with its data sheet and origin", "Sales tool: the client walks through and decides on the same model that is later built", "Construction tracking: what is built is compared against the model, with progress by zone and by element", "After-sales and infrastructure maintenance on the delivered model, with a predictive, AI-driven approach", "2D plans are an optional download: a section of the model, not a separate document that can disagree with it", "Status: geometric kernel complete (see the graphics engine card under R&D); the platform modules are in development"],stack:["3D modeling", "LOD 600", "Construction tracking", "Predictive maintenance", "AI"]},
{title:"3D Digital Twin Platform",subtitle:"Construction, product, and infrastructure",badge:"Preprint developed",problem:"My own platform for building 3D digital twins. Geometry and topology are generated in Python, the engineering is computed in R, and the deliverable is a 3D viewer in a single HTML file that works offline.",highlights:["Construction twin: 3D building model with dimensioning and measuring tools and per-element documentation","Product twin: exploded view, stress and deflection maps, ergonomics, and per-part bill of materials","Twins of an electrical substation (400/115/34.5 kV) and a drinking water system (400 l/s) on simulated sites","Own MCP server to coordinate work across machines on a local network"],stack:["Python","R","Node.js","three.js","IFC","MCP"]},
{title:"LiDAR + GNSS Suite for UAV",subtitle:"Real-time point cloud · GeoEarth",badge:"Prototype",problem:"Prototype of a coupled sensor suite for UAV: GNSS Trimble Applanix + LiDAR Hesai, with real-time point cloud processing. Full physical integration: assembly, calibration, data pipeline, and field validation.",highlights:["Fusion of industrial-grade GNSS data with real-time LiDAR point cloud","Processing pipeline on Ubuntu 22.04"],stack:["GNSS Trimble Applanix","LiDAR Hesai","Python","Ubuntu 22.04"]},
{title:"LSTM Climate Model + IoT Automation",subtitle:"Temperature prediction from historical series",badge:"Preprint developed",problem:"LSTM system in R predicting temperature from climatological data since 1950 (UNAM + Government), with data imputation for short and long-term seasonal cycles. Integrated with IoT infrastructure for office automation.",highlights:["Trained on historical climatological data since 1950 with gap imputation","3-node LoRa IoT network on Raspberry Pi for automated ventilation and blind control","Measurable energy consumption optimization"],stack:["R","LSTM","Raspberry Pi","LoRa","IoT"]},
{title:"NKSR for Industrial Infrastructure",subtitle:"Neural Kernel Surface Reconstruction",badge:"Production",problem:"Neural surface reconstruction pipeline for industrial-scale LiDAR point clouds, with chunked processing for datasets exceeding standard workflows.",highlights:["Pipeline for datasets exceeding standard memory limits","Applied across multiple real-world geospatial projects (up to 191M points)"],stack:["Python","Ubuntu","Open3D"],techBadge:"NVIDIA NKSR"},
{title:"PiGuard",subtitle:"Transparent network security node",badge:"In development",problem:"Transparent Ethernet bridge (Raspberry Pi 5) for real-time network monitoring, running 11 threat-detection daemons under systemd. Product aimed at mass distribution.",highlights:["Anomaly detection, quantum risk scoring (EWMA over TLS cipher usage), and DGA detection via DNS entropy","21 custom Suricata rules covering post-quantum harvest-now/decrypt-later patterns and C2 beaconing","TOTP-authenticated hardware kill switch (GPIO relay)"],stack:["Raspberry Pi 5","Suricata","Zeek","Python","systemd"]}],
academic:[
{title:"Native-3D CAD Graphics Engine",subtitle:"Exact geometry, topology, and formal verification",badge:"Preprint developed",problem:"Graphics engine and geometric kernel of MatPro3D for technical drawing directly in 3D. It brings together topology, differential geometry, computational geometry, numerical analysis, and formal proof in one system, with a production implementation in Rust. Research carried out with <a href=\"https://iberana.com\" target=\"_blank\" rel=\"noopener\" class=\"repo-inline-link\">Acabados Iberana ↗</a>.",highlights:["Topology: each solid is a regular set whose boundary is a closed, oriented manifold, validated by Euler characteristic and genus before entering the model", "Differential geometry: membership by winding number (degree of the radial projection onto the sphere, via solid angle), volume by the divergence theorem, and rotations on the rotation group", "Computational geometry: orientation predicate exact in integer arithmetic, with a floating-point filter whose correctness is proved, including the IEEE 754 rounding model", "Clash detection with proofs of soundness and completeness: every pair of solids with a common interior is detected", "Contact between planar faces decided as a geometric fact, without tolerance; each dimension is an interval guaranteed to contain the true distance and equals [0, 0] at contact (a “closed dimension”)", "Free rotations without vertex rounding: every orientation sign is preserved exactly and joints between rotated elements close without error", "Graphics engine: canonical integer coordinates, float64 for computation, and camera-relative float32 for drawing; reversed-depth projection and rasterization with no gaps on shared edges", "Systems: production kernel in Rust; the model is a deterministic function of a chained operation log, verifiable by fingerprint between client and server", "Formal verification: statements machine-checked in Lean 4 with Mathlib, with no added axioms; every numerical result is compared against an independent solution", "Constructions, proofs, and code are confidential and not published"],stack:["Topology", "Differential geometry", "Computational geometry", "Rust", "Lean 4", "Mathlib"]},
{title:"PINN · Quantum ML Research",subtitle:"Physics-Informed Neural Networks",badge:"Research",repoUrl:"https://github.com/ORDNAV/quantum-ml-pinn",problem:"Exploration of Physics-Informed Neural Networks as a modeling tool for quantum machine learning. Applies formal mathematical reasoning (proof auditing, pre-theorem exploration) to the design and validation of algorithms at the intersection of differentiable simulation and quantum computing.",highlights:["Neural network formulation with physical constraints for quantum problems","Formal reasoning as a design tool: algorithm verification before implementation","Intersection of neural differential equations, Hamiltonian mechanics, and QML"],stack:["Python","JAX","PINN","QML"]},
{title:"MODiPhy",subtitle:"Modular Intelligent Physics Engine",badge:"In development",problem:"A distributed physics simulation engine for differentiable, learnable dynamics, running across a home compute cluster.",highlights:["Differentiable core: neural differential equations and Hamiltonian mechanics","Distributed architecture: orchestrator + workers over a home cluster · <a href=\"https://github.com/ORDNAV/cluster-guide\" target=\"_blank\" rel=\"noopener\" class=\"repo-inline-link\">cluster-guide ↗</a>"],stack:["JAX","Equinox","Diffrax","FastAPI"],roadmap:["Quantum Machine Learning module","Computational neuroscience simulation module"]},
{title:"Training Harness for JAX",subtitle:"Atomic checkpoints and exact resume",badge:"Open source",repoUrl:"https://github.com/ORDNAV/jax-train-harness",problem:"Fault-tolerant training infrastructure: a run that is interrupted and resumed ends in the same state, bit for bit, as one that was never interrupted.",highlights:["Atomic checkpoints verified with SHA-256, with recovery from damaged files","Job queue: if a worker dies, another one continues the job from its last checkpoint","15 automated tests that kill processes mid-training and compare the final state","Demo: a neural ODE that learns the Morris-Lecar neuron model"],stack:["JAX","Equinox","Diffrax","Optax","pytest"]},
{title:"Volumetry with 2D LiDAR and Optical Flow",subtitle:"Load volume measurement · own development",badge:"Preprint developed",problem:"My own system for measuring dump truck load volume with a 2D LiDAR and an infrared camera for optical flow. Current phase: mathematics, design, and simulation; the MVP has not been built or field-tested.",highlights:["Starting reference: Bocharov et al. 2025, Computer Optics (MAE = 0.57 m³)","Measurement by pairs of passes: loaded on entry, empty on exit","ROS2 dynamic simulation of the 2D LiDAR + camera system: node configuration and RViz visualization"],stack:["2D LiDAR","Infrared camera","Optical flow","ROS2","Python"]},
{title:"EPDS",subtitle:"Edge Pedestrian Detection System",badge:"Prototype",problem:"A computer vision system for detecting child pedestrians in real time on low-cost embedded hardware.",highlights:["Model and pipeline optimized for edge inference","ROS2-based architecture for robotics/vehicle stack integration"],stack:["OAK-D Lite","YOLOv8n","MediaPipe","ROS2"]}],
neuro:[{title:"Neuromorphic Digital Twins",subtitle:"Spiking networks for cyber-physical twins",badge:"Preprint developed",problem:"Neuromorphic engineering applied to digital twins: neuron models and spiking networks integrated on a physics simulation engine (JAX, Diffrax, and Equinox), for cyber-physical twins whose dynamics are computed with nervous-system-inspired computation.",highlights:["Model roadmap: from Morris-Lecar to Hodgkin-Huxley, Wilson-Cowan, and neural field partial differential equations", "Symplectic Verlet integration and job dispatch across the cluster nodes", "GPU programming as the basis for spiking-network computation", "Reduced versions of these models run in the lab on this page"],stack:["Spiking networks", "JAX", "Diffrax", "Equinox", "GPU"]},
{title:"Reverse Engineering Human Motor Control",badge:"Preprint developed",problem:"Modeling the neural motor control system for clinical applications, focused on upper-limb motor impairments.",highlights:["Construction and pre-training of an artificial neural network approximating the biological control system"],stack:["Neural networks","Clinical neuroengineering"]},{title:"Mathematical Maturity in Engineering",badge:"Preprint developed",problem:"Replication of Brian Faulkner's doctoral thesis: quantitative evaluation of math skills in engineering students vs. real market demand.",highlights:["Self-perceived math abilities contrasted with actual technical labor-market needs"],stack:["Educational research","Quantitative analysis"]}],
}};
