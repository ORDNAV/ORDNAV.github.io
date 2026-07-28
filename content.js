/* Shared bilingual content object. Load this before app.js (index/about)
   or before the v2 render script. No em dashes anywhere. */
var C={
es:{
/* --- shared chrome --- */
simLabel:"Spiking neural network · simulación en vivo",
navHome:"Inicio",navProjects:"Proyectos",navAbout:"Perfil",navContact:"Contacto",navEditorial:"Versión editorial ↗",navConnectome:"Conectoma 3D ↗",
/* --- hero (index) --- */
eyebrow:"ML Engineer · Neural Systems",
heroName:"Gerónimo Ordóñez Navarro",
heroTagline:"ML Engineer con base en neurociencia de sistemas y física computacional. Construyo motores de simulación diferenciable, pipelines de datos a escala industrial (190M+ puntos) y herramientas de machine learning para problemas que cruzan disciplinas.",
metaFocusK:"Enfoque",metaFocusV:"ML · Neural Systems",
metaBaseK:"Base",metaBaseV:"CDMX / Querétaro",
metaStatusK:"Estado",metaStatusV:"Abierto a oportunidades",
ctaProjects:"Ver proyectos",ctaContact:"Escribir un correo",
/* --- about (index intro) --- */
aboutHeading:"Sobre mí",
aboutP1:"Elegí estudiar neurociencia de sistemas porque quería entender cómo se organizan y computan los sistemas neurales, biológicos y artificiales. Eso me llevó a construir redes neuronales desde la tesis de licenciatura, a especializarme en ecuaciones diferenciales y mecánica hamiltoniana como lenguaje de modelado, y a diseñar mi propio motor de simulación física distribuida. La ingeniería en mecatrónica fue el vehículo formal; la neurociencia, la física y el machine learning son las herramientas que elegí dominar.",
aboutP2:"En paralelo, llevo ocho años trabajando con datos en producción: desde análisis electoral y georreferenciación hasta pipelines geoespaciales que procesan más de 190 millones de puntos. Esa experiencia de hacer que los sistemas funcionen a la escala real, no solo en el paper, es lo que distingue mi trabajo de investigación pura.",
aboutMoreLink:"Leer el perfil completo",
expHeading:"Experiencia y Stack",
projectsHeading:"Proyectos",industrialLabel:"Industrial",academicLabel:"R&D",neuroLabel:"Systems Neuroscience",
backgroundHeading:"Formación",educationLabel:"Educación",languagesLabel:"Idiomas",
contactHeading:"Contacto",contactTagline:"Disponible para conversar sobre oportunidades en ML engineering, geoespacial, o cómputo cuántico.",
emailLabel:"Correo",locationLabel:"Ubicación",footNote:"Sitio construido con HTML/CSS/JS puro, sin frameworks.",
/* --- about.html --- */
pageEyebrow:"Perfil · versión extendida",
backHome:"Volver al inicio",
aboutTitle:"Un ingeniero que aprende sistemas modelándolos",
aboutLede:"La versión larga: por qué elegí la neurociencia de sistemas, cómo terminé construyendo motores de simulación diferenciable, y qué busco resolver a continuación.",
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
  "Mi proyecto central es MODiPhy, un motor de simulación física modular y distribuido escrito sobre JAX, Equinox y Diffrax, que corre en un cluster de cómputo que armé en casa. La idea es un núcleo diferenciable donde la física (ecuaciones diferenciales neuronales, mecánica hamiltoniana) sea aprendible de extremo a extremo, no cableada a mano.",
  "El roadmap apunta a dos frentes que me obsesionan: machine learning cuántico y simulación en neurociencia computacional. Construir la infraestructura yo mismo, orquestador y workers incluidos, no es masoquismo: es la única forma que conozco de entender un sistema de verdad."
 ]},
 {no:"05",h:"Hacia dónde voy",paras:[
  "Busco un equipo donde la ingeniería de ML seria se cruce con problemas científicos reales: simulación, sistemas geoespaciales, cómputo cuántico o modelado de sistemas complejos. Me muevo cómodo entre el paper y el pipeline, y disfruto los proyectos donde nadie ha decidido todavía cuál de los dos manda.",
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
nowText:"Desarrollando MODiPhy (motor de simulación diferenciable) y trabajando en pipelines geoespaciales a escala industrial en Traxión.",
factsLabel:"Datos rápidos",
facts:[
 {lab:"Base",val:"CDMX / Querétaro"},
 {lab:"Enfoque",val:"ML · Simulación · Geoespacial"},
 {lab:"Experiencia",val:"8 años con datos en producción"},
 {lab:"Escala",val:"190M+ puntos LiDAR"}
],
focusLabel:"Áreas de interés",
focus:["Simulación diferenciable","Neurociencia computacional","Machine learning cuántico","Sistemas geoespaciales"],
education:[
  {primary:"Lic. en Ingeniería en Mecatrónica",secondary:"Universidad Anáhuac México · 2024"},
  {primary:"Diplomado en Robótica Aplicada",secondary:"ARACT · UNAM · 2020"},
  {primary:"Diplomado en Neurociencias Computacionales",secondary:"Neuromatch Academy · 2022"},
],
languages:[{primary:"Inglés",secondary:"Bilingüe · CAE C1"},{primary:"Francés",secondary:"Intermedio · DELF A2"}],
jobs:[
  {title:"Desarrollador Geoespacial",company:"Traxión",dates:"May 2026 - Actual",current:true,bullets:["Sistema de monitoreo en tiempo real para alertas de rutas y reportes de calidad","Recálculo de rutas para afinado de cotizaciones y pagos","Ingeniería de datos geoespaciales e integración de APIs","Stack: Python, SQL, PowerShell, PHP, Java, Angular, AWS RDS, AWS S3, Docker"]},
  {title:"Arquitecto en Soluciones Geoespaciales",company:"GeoEarth",dates:"Sept 2025 - May 2026",bullets:["Integración de suite de sensores acoplados: GNSS Trimble Applanix + LiDAR Hessai para prototipo de volumetría de camiones de volteo (montaje, calibración y pipeline en Ubuntu 22.04)","Simulación dinámica en ROS2 de sistema LiDAR + cámara: configuración de nodos y visualización en RViz","Diseño de sistema LSTM en R para predicción de temperatura (datos climatológicos desde 1950, imputación de ciclos estacionales); integrado a red IoT (Raspberry Pi, 3 nodos LoRa) para automatizar ventilación","Robot pipe crawler (Raspberry Pi 5, AI HAT, YOLOv8) para inspección autónoma de tuberías","Procesamiento de imágenes Sentinel-2 e imputación de datos en R; nubes de puntos LiDAR con TerraScan y CloudCompare; vuelo RPAS con UgCS","Gemelos Digitales Industriales (NVIDIA Omniverse, TerraExplorer). Modelado de contaminantes WRF + CALPUFF","QMS completo para certificación ISO 9001:2015 · QA Leader: toda la documentacion y capacitaciones del equipo"]},
  {title:"Líder de equipo Maker",company:"Aerobot Summer Camp · CDMX",dates:"Verano 2025",bullets:["Gestión de actividades pedagógicas de robótica para niños de 7 a 17 años","Control de inventario y contacto con clientes y proveedores"]},
  {title:"Ingeniero de Sitio (Freelance)",company:"Abyssal Solutions",dates:"Ago 2024 - May 2025",bullets:["Levantamientos en planta e ingeniería térmica para sistemas HVAC: cálculo de cargas térmicas, dimensionamiento y selección de equipos","Elaboración de cotizaciones técnicas a cliente; verificación de instalaciones para control de calidad"]},
  {title:"Analista de Datos Jr",company:"American Express",dates:"Ago 2021 - Ene 2022",bullets:["Migración de sistema de reportaje de Excel a Power BI para compliance (Metodología Ágil). DAX, SQL, R"]},
  {title:"Analista de Base de Datos",company:"Campaña Mikel Arriola · Georreferenciación",dates:"Ene - Jul 2018",bullets:["Visualización y análisis estadístico de datos electorales geolocalizados en R/Python","Herramienta interactiva de resultados electorales en vivo"]},
],
skillGroups:[
  {label:"Lenguajes",items:["Python","C++","R","SQL","PowerShell","PHP","Java"],accents:["Python","C++","SQL"]},
  {label:"ML / Simulación",items:["JAX","Equinox","Diffrax","PyTorch","Pandas","NumPy","Matplotlib","YOLOv8","MediaPipe"],accents:["JAX","Equinox","PyTorch","Pandas"]},
  {label:"Frameworks / Herramientas",items:["ROS2","Angular","FastAPI","Docker","Git","Power BI"],accents:["ROS2","FastAPI"]},
  {label:"Geoespacial",items:["GeoPandas","NKSR","NVIDIA Omniverse","TerraScan","CloudCompare","UgCS","Sentinel-2","WRF","CALPUFF"],accents:["NKSR","GeoPandas","TerraScan"]},
  {label:"Hardware / CAD",items:["Raspberry Pi","Ubuntu 22.04","OAK-D Lite","SolidWorks","Fusion 360","FreeCAD","Creality"],accents:["Raspberry Pi","SolidWorks"]},
],
industrial:[
{title:"Volumetría de camiones de volteo",subtitle:"Suite de sensores GNSS + LiDAR acoplados",badge:"Producción",problem:"Prototipo de sistema de medición volumétrica automatizada para camiones de volteo con suite de sensores acoplados: GNSS Trimble Applanix + LiDAR Hessai. Integración física completa: montaje, calibración, pipeline de datos y validación de campo.",highlights:["Fusión de datos GNSS de grado industrial con nube de puntos LiDAR en tiempo real","Simulación dinámica en ROS2 (nodos, RViz) para validación del prototipo","Pipeline de procesamiento en Ubuntu 22.04"],stack:["GNSS Trimble Applanix","LiDAR Hessai","ROS2","Python","Ubuntu 22.04"]},
{title:"Modelo de clima LSTM + IoT",subtitle:"Predicción de temperatura con series históricas",badge:"Producción",problem:"Sistema LSTM en R para predicción de temperatura con datos climatológicos desde 1950 (UNAM + Gobierno), imputación de brechas y modelado de ciclos estacionales. Integrado a infraestructura IoT para automatización de oficina.",highlights:["Series climatológicas históricas desde 1950 con imputación de brechas","Red IoT de 3 nodos LoRa sobre Raspberry Pi para control automatizado de ventilación y cortinas","Optimización medible de consumo energético"],stack:["R","LSTM","Raspberry Pi","LoRa","IoT"]},
{title:"NKSR for Industrial Infrastructure",subtitle:"Neural Kernel Surface Reconstruction",badge:"Producción",problem:"Pipeline de reconstrucción neuronal de superficies para nubes de puntos LiDAR a escala industrial, con procesamiento en chunks para datasets que exceden los flujos estándar.",highlights:["Pipeline para datasets que exceden límites estándar de memoria","Aplicado en múltiples proyectos geoespaciales reales (hasta 191M de puntos)"],stack:["Python","Ubuntu","Open3D"],techBadge:"NVIDIA NKSR"},
{title:"PiGuard",subtitle:"Nodo de seguridad de red transparente",badge:"En desarrollo",problem:"Bridge Ethernet transparente (Raspberry Pi 5) para monitoreo de red en tiempo real, con 11 daemons de detección de amenazas corriendo bajo systemd. Producto orientado a distribución masiva.",highlights:["Detección de anomalías, scoring de riesgo cuántico (EWMA sobre cifrados TLS) y detección de DGA vía entropía de DNS","21 reglas Suricata personalizadas para patrones post-cuánticos (harvest now, decrypt later) y beaconing C2","Kill switch físico vía relé GPIO autenticado con TOTP"],stack:["Raspberry Pi 5","Suricata","Zeek","Python","systemd"]}],
academic:[
{title:"PINN · Investigación en Quantum ML",subtitle:"Physics-Informed Neural Networks",badge:"Investigación",repoUrl:"https://github.com/ORDNAV/quantum-ml-pinn",problem:"Exploración del uso de Physics-Informed Neural Networks como herramienta de modelado en machine learning cuántico. Aplica razonamiento matemático formal (auditoría de pruebas, exploración pre-teorema) al diseño y validación de algoritmos en la intersección de simulación diferenciable y computación cuántica.",highlights:["Formulación de redes neuronales con restricciones físicas para problemas cuánticos","Razonamiento formal como herramienta de diseño: verificación de algoritmos antes de implementarlos","Intersección de ecuaciones diferenciales neuronales, mecánica hamiltoniana y QML"],stack:["Python","JAX","PINN","QML"]},
{title:"MODiPhy",subtitle:"Modular Intelligent Physics Engine",badge:"En desarrollo",problem:"Motor de simulación física distribuida para dinámicas diferenciables y aprendibles, corriendo sobre un cluster de cómputo propio.",highlights:["Núcleo diferenciable: ecuaciones diferenciales neuronales y mecánica hamiltoniana","Arquitectura distribuida: orquestador + workers sobre cluster doméstico · <a href=\"https://github.com/ORDNAV/cluster-guide\" target=\"_blank\" rel=\"noopener\" class=\"repo-inline-link\">cluster-guide ↗</a>"],stack:["JAX","Equinox","Diffrax","FastAPI"],roadmap:["Módulo de Quantum Machine Learning","Módulo de simulación en neurociencia computacional"]},{title:"EPDS",subtitle:"Edge Pedestrian Detection System",badge:"Prototipo",problem:"Sistema de visión computacional para detectar peatones infantiles en tiempo real sobre hardware embebido de bajo costo.",highlights:["Modelo y pipeline optimizados para inferencia en el borde","Arquitectura ROS2 para integración en stacks de robótica/vehículos"],stack:["OAK-D Lite","YOLOv8n","MediaPipe","ROS2"]}],
neuro:[{title:"Ingeniería inversa del control motor humano",badge:"Titulación",problem:"Modelado del sistema neural de control motriz para aplicaciones clínicas, enfocado en discapacidades motrices de extremidades superiores.",highlights:["Construcción y pre-entreno de una red neuronal artificial que aproxima el sistema de control biológico"],stack:["Redes neuronales","Neuroingeniería clínica"]},{title:"Madurez Matemática en Ingeniería",badge:"Investigación",problem:"Replicación de tesis doctoral de Brian Faulkner: evaluación cuantitativa de habilidades matemáticas en estudiantes de ingeniería vs. demanda real del mercado.",highlights:["Autopercepción de habilidades matemáticas contrastada con necesidades técnicas del mercado laboral"],stack:["Investigación educativa","Análisis cuantitativo"]}],
},
en:{
simLabel:"Spiking neural network · live simulation",
navHome:"Home",navProjects:"Projects",navAbout:"Profile",navContact:"Contact",navEditorial:"Editorial version ↗",navConnectome:"3D connectome ↗",
eyebrow:"ML Engineer · Neural Systems",
heroName:"Gerónimo Ordóñez Navarro",
heroTagline:"ML Engineer grounded in systems neuroscience and computational physics. I build differentiable simulation engines, industrial-scale data pipelines (190M+ points), and machine learning tools for problems that cross disciplines.",
metaFocusK:"Focus",metaFocusV:"ML · Neural Systems",
metaBaseK:"Base",metaBaseV:"CDMX / Querétaro",
metaStatusK:"Status",metaStatusV:"Open to roles",
ctaProjects:"View projects",ctaContact:"Send an email",
aboutHeading:"About",
aboutP1:"I chose to study systems neuroscience because I wanted to understand how neural systems organize and compute, biological and artificial alike. That led me to build neural networks from my undergraduate thesis, to specialize in differential equations and Hamiltonian mechanics as a modeling language, and to design my own distributed physics simulation engine. Mechatronics engineering was the formal vehicle; neuroscience, physics, and machine learning are the tools I chose to master.",
aboutP2:"In parallel, I've spent eight years working with data in production: from electoral analytics and georeferencing to geospatial pipelines processing over 190 million points. That experience of making systems work at real scale, not just on paper, is what sets my work apart from pure research.",
aboutMoreLink:"Read the full profile",
expHeading:"Experience & Stack",
projectsHeading:"Projects",industrialLabel:"Industrial",academicLabel:"R&D",neuroLabel:"Systems Neuroscience",
backgroundHeading:"Background",educationLabel:"Education",languagesLabel:"Languages",
contactHeading:"Contact",contactTagline:"Open to conversations on ML engineering, geospatial, or quantum computing roles.",
emailLabel:"Email",locationLabel:"Location",footNote:"Built with plain HTML/CSS/JS, no frameworks.",
pageEyebrow:"Profile · extended version",
backHome:"Back to home",
aboutTitle:"An engineer who learns systems by modeling them",
aboutLede:"The long version: why I chose systems neuroscience, how I ended up building differentiable simulation engines, and what I want to solve next.",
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
  "My core project is MODiPhy, a modular, distributed physics simulation engine written on JAX, Equinox, and Diffrax, running on a compute cluster I built at home. The idea is a differentiable core where the physics (neural differential equations, Hamiltonian mechanics) is learnable end to end, not hand-wired.",
  "The roadmap points at two fronts I am obsessed with: quantum machine learning and computational neuroscience simulation. Building the infrastructure myself, orchestrator and workers included, is not masochism: it is the only way I know to truly understand a system."
 ]},
 {no:"05",h:"Where I am headed",paras:[
  "I am looking for a team where serious ML engineering meets real scientific problems: simulation, geospatial systems, quantum computing, or complex-systems modeling. I move comfortably between the paper and the pipeline, and I enjoy projects where nobody has decided yet which of the two is in charge.",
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
nowText:"Developing MODiPhy (differentiable simulation engine) and working on industrial-scale geospatial pipelines at Traxión.",
factsLabel:"Quick facts",
facts:[
 {lab:"Base",val:"CDMX / Querétaro"},
 {lab:"Focus",val:"ML · Simulation · Geospatial"},
 {lab:"Experience",val:"8 years with data in production"},
 {lab:"Scale",val:"190M+ LiDAR points"}
],
focusLabel:"Areas of interest",
focus:["Differentiable simulation","Computational neuroscience","Quantum machine learning","Geospatial systems"],
education:[
  {primary:"B.Sc. in Mechatronics Engineering",secondary:"Universidad Anáhuac México · 2024"},
  {primary:"Diploma in Applied Robotics",secondary:"ARACT · UNAM · 2020"},
  {primary:"Diploma in Computational Neuroscience",secondary:"Neuromatch Academy · 2022"},
],
languages:[{primary:"English",secondary:"Bilingual · CAE C1"},{primary:"French",secondary:"Intermediate · DELF A2"}],
jobs:[
  {title:"Geospatial Developer",company:"Traxión",dates:"May 2026 - Present",current:true,bullets:["Real-time monitoring system for route alerts and quality reports","Route recalculation for quotation and payment refinement","Geospatial data engineering and API integration","Stack: Python, SQL, PowerShell, PHP, Java, Angular, AWS RDS, AWS S3, Docker"]},
  {title:"Geospatial Solutions Architect",company:"GeoEarth",dates:"Sept 2025 - May 2026",bullets:["Coupled sensor suite integration: GNSS Trimble Applanix + LiDAR Hessai for dump truck volumetry prototype (physical assembly, calibration, data pipeline on Ubuntu 22.04)","ROS2 dynamic simulation of LiDAR + camera system: node configuration and RViz visualization for prototype validation","Designed an LSTM model in R for temperature prediction (climatological data since 1950, seasonal-cycle imputation); integrated into an IoT network (Raspberry Pi, 3-node LoRa) to automate office ventilation","Pipe crawler robot (Raspberry Pi 5, AI HAT, YOLOv8) for autonomous pipeline inspection","Sentinel-2 imagery processing and data imputation in R; LiDAR point cloud processing with TerraScan and CloudCompare; RPAS drone operations with UgCS","Industrial Digital Twins (NVIDIA Omniverse, TerraExplorer). Contaminant modeling: WRF + CALPUFF","Full QMS for ISO 9001:2015 certification · QA Leader: all documentation and training rollout"]},
  {title:"Maker Team Leader",company:"Aerobot Summer Camp · CDMX",dates:"Summer 2025",bullets:["Managed robotics pedagogy for kids ages 7 to 17","Inventory control and client/supplier coordination"]},
  {title:"Site Engineer (Freelance)",company:"Abyssal Solutions",dates:"Aug 2024 - May 2025",bullets:["On-site surveys and thermal engineering for HVAC systems: thermal load calculations, equipment sizing and selection","Technical quotations for clients; infrastructure verification for quality control"]},
  {title:"Junior Data Analyst",company:"American Express",dates:"Aug 2021 - Jan 2022",bullets:["Migrated reporting system from Excel to Power BI for compliance (Agile Methodology). DAX, SQL, R"]},
  {title:"Database Analyst",company:"Mikel Arriola Campaign · Georeferencing",dates:"Jan - Jul 2018",bullets:["Visualization and statistical analysis of georeferenced electoral data in R/Python","Live interactive tool for election results"]},
],
skillGroups:[
  {label:"Languages",items:["Python","C++","R","SQL","PowerShell","PHP","Java"],accents:["Python","C++","SQL"]},
  {label:"ML / Simulation",items:["JAX","Equinox","Diffrax","PyTorch","Pandas","NumPy","Matplotlib","YOLOv8","MediaPipe"],accents:["JAX","Equinox","PyTorch","Pandas"]},
  {label:"Frameworks / Tools",items:["ROS2","Angular","FastAPI","Docker","Git","Power BI"],accents:["ROS2","FastAPI"]},
  {label:"Geospatial",items:["GeoPandas","NKSR","NVIDIA Omniverse","TerraScan","CloudCompare","UgCS","Sentinel-2","WRF","CALPUFF"],accents:["NKSR","GeoPandas","TerraScan"]},
  {label:"Hardware / CAD",items:["Raspberry Pi","Ubuntu 22.04","OAK-D Lite","SolidWorks","Fusion 360","FreeCAD","Creality"],accents:["Raspberry Pi","SolidWorks"]},
],
industrial:[
{title:"Dump Truck Volumetry System",subtitle:"Coupled GNSS + LiDAR sensor suite",badge:"Production",problem:"Automated volumetric measurement prototype for dump trucks using a coupled sensor suite: GNSS Trimble Applanix + LiDAR Hessai. Full physical integration: assembly, calibration, data pipeline, and field validation.",highlights:["Fusion of industrial-grade GNSS data with real-time LiDAR point cloud","ROS2 dynamic simulation (nodes, RViz) for prototype validation","Processing pipeline on Ubuntu 22.04"],stack:["GNSS Trimble Applanix","LiDAR Hessai","ROS2","Python","Ubuntu 22.04"]},
{title:"LSTM Climate Model + IoT Automation",subtitle:"Temperature prediction from historical series",badge:"Production",problem:"LSTM system in R predicting temperature from climatological data since 1950 (UNAM + Government), with data imputation for short and long-term seasonal cycles. Integrated with IoT infrastructure for office automation.",highlights:["Trained on historical climatological data since 1950 with gap imputation","3-node LoRa IoT network on Raspberry Pi for automated ventilation and blind control","Measurable energy consumption optimization"],stack:["R","LSTM","Raspberry Pi","LoRa","IoT"]},
{title:"NKSR for Industrial Infrastructure",subtitle:"Neural Kernel Surface Reconstruction",badge:"Production",problem:"Neural surface reconstruction pipeline for industrial-scale LiDAR point clouds, with chunked processing for datasets exceeding standard workflows.",highlights:["Pipeline for datasets exceeding standard memory limits","Applied across multiple real-world geospatial projects (up to 191M points)"],stack:["Python","Ubuntu","Open3D"],techBadge:"NVIDIA NKSR"},
{title:"PiGuard",subtitle:"Transparent network security node",badge:"In development",problem:"Transparent Ethernet bridge (Raspberry Pi 5) for real-time network monitoring, running 11 threat-detection daemons under systemd. Product aimed at mass distribution.",highlights:["Anomaly detection, quantum risk scoring (EWMA over TLS cipher usage), and DGA detection via DNS entropy","21 custom Suricata rules covering post-quantum harvest-now/decrypt-later patterns and C2 beaconing","TOTP-authenticated hardware kill switch (GPIO relay)"],stack:["Raspberry Pi 5","Suricata","Zeek","Python","systemd"]}],
academic:[
{title:"PINN · Quantum ML Research",subtitle:"Physics-Informed Neural Networks",badge:"Research",repoUrl:"https://github.com/ORDNAV/quantum-ml-pinn",problem:"Exploration of Physics-Informed Neural Networks as a modeling tool for quantum machine learning. Applies formal mathematical reasoning (proof auditing, pre-theorem exploration) to the design and validation of algorithms at the intersection of differentiable simulation and quantum computing.",highlights:["Neural network formulation with physical constraints for quantum problems","Formal reasoning as a design tool: algorithm verification before implementation","Intersection of neural differential equations, Hamiltonian mechanics, and QML"],stack:["Python","JAX","PINN","QML"]},
{title:"MODiPhy",subtitle:"Modular Intelligent Physics Engine",badge:"In development",problem:"A distributed physics simulation engine for differentiable, learnable dynamics, running across a home compute cluster.",highlights:["Differentiable core: neural differential equations and Hamiltonian mechanics","Distributed architecture: orchestrator + workers over a home cluster · <a href=\"https://github.com/ORDNAV/cluster-guide\" target=\"_blank\" rel=\"noopener\" class=\"repo-inline-link\">cluster-guide ↗</a>"],stack:["JAX","Equinox","Diffrax","FastAPI"],roadmap:["Quantum Machine Learning module","Computational neuroscience simulation module"]},{title:"EPDS",subtitle:"Edge Pedestrian Detection System",badge:"Prototype",problem:"A computer vision system for detecting child pedestrians in real time on low-cost embedded hardware.",highlights:["Model and pipeline optimized for edge inference","ROS2-based architecture for robotics/vehicle stack integration"],stack:["OAK-D Lite","YOLOv8n","MediaPipe","ROS2"]}],
neuro:[{title:"Reverse Engineering Human Motor Control",badge:"Thesis",problem:"Modeling the neural motor control system for clinical applications, focused on upper-limb motor impairments.",highlights:["Construction and pre-training of an artificial neural network approximating the biological control system"],stack:["Neural networks","Clinical neuroengineering"]},{title:"Mathematical Maturity in Engineering",badge:"Research",problem:"Replication of Brian Faulkner's doctoral thesis: quantitative evaluation of math skills in engineering students vs. real market demand.",highlights:["Self-perceived math abilities contrasted with actual technical labor-market needs"],stack:["Educational research","Quantitative analysis"]}],
}};
