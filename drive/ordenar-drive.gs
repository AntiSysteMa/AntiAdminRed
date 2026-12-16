/**
 * Orden del Drive de Alex (16-dic-2026). Preparado por Claude tras inventariar 1557 archivos.
 *
 * Cómo usarlo (una sola vez):
 *   1. Abre https://script.google.com con la cuenta de MAG (la del Drive) → Nuevo proyecto.
 *   2. Borra lo que haya, pega este archivo entero y guarda.
 *   3. Arriba elige la función «probar» y pulsa Ejecutar. Acepta los permisos.
 *      No cambia nada: escribe en el registro lo que haría.
 *   4. Si el registro está bien, elige «ordenar» y pulsa Ejecutar.
 *
 * Qué hace: mueve carpetas y archivos de la raíz a la estructura 0-4, manda a la papelera
 * duplicados y carpetas vacías (se pueden recuperar durante 30 días) y renombra dos carpetas.
 * No borra nada para siempre. No toca archivos que están dentro de carpetas compartidas de otras
 * personas (trabajos de clase en carpetas de compañeros).
 */

const DESTINOS = {
  // 0 · Lo que está vivo
  '0_ACTIVO/MAG_Industries': [
    '1z8HE5fmqQUtVCepQH5baM0iPeteAZFRaHTfCWS-pEXc', // MAG · Métricas
    '1_Nz_sKQhduyXhi_F-pLPnlKZAoFbY282arpRHfwqXDk', // MAG · Notas de la semana
  ],
  '0_ACTIVO/MAG_Industries/Estrategia': [
    '16aQkBb4Dy-9_NxPt985t2VAL_EWpkZaZ',            // Plans Financier EMPRESA RESTANTE.xlsx
    '1NxX8MBX5dUDbfHCCsg8WEZlFCvirUsWjYAjBlqh0ifA', // Cuadro comparativo HubSpot / Salesforce
  ],
  '0_ACTIVO/MAG_Industries/Contenido': [
    '1qaFC_JoeaItBPbXm0MV0ghpLt6I0aI09',            // MAG · referencias de vídeo
  ],
  '0_ACTIVO': [
    '1-t7K6CX87BZFPNyVxU7KdA4vhXqB2biz',            // CGB GYM AUTOMATIZATION
  ],

  // 1 · Documentos personales y de identidad
  '1_ADMINISTRATIVO/Identidad_Documentos': [
    '12vQEUNP07e1rhfnagS4chIr_bW57_f2Y',            // DOCUMENTOS IMPORTANTES ALEX TORRES
    '13zZpWriwdYP9oxURajyYLgU9xsguaS2EmeyIKRf0vd0', // CARTA PODER NOTARIO
    '11ZrZ7Xbw5Ru8ktZpNxkbwkukf3-GNfru',            // poder Alex Transito.pdf
    '1J7HCXwu-ct3oSYyJG7-a9aFM38LWjhzDhF0cO3gqEXM', // 1WMDF_tarjeta sanitaria
  ],
  '1_ADMINISTRATIVO/CV_Portfolio': [
    '1_3zuh6z9wPBaxpcZLLHAgIGlIOgrDokR',            // Future Designers (web)
    '1UqgFbBLDNJ_rUS9jkgOWUsA3PUA7M3Qy',            // Portfolio fotográfico (web)
  ],

  // 2 · Material de formación CAM
  '2_INGENIERIA_REFERENCIA/Recursos_CAM_CNC': [
    'RUTA:4_MULTIMEDIA_REVISIÓN/HEXAGON ',
    'RUTA:4_MULTIMEDIA_REVISIÓN/Videos_Procesos_CAM',
  ],

  // 3 · Histórico: formación 2018-2022
  '3_HISTORICO/Academico_2018-2022/Proyectos': [
    '1ERleuD1vVjWikjwdoQ948RHbxdt1mbTj', // Helicopter
    '1lDGrZQu0UQoiWuC2cSxaMjai675iUQEr', // Proyecto DFM
    '1sqkr3QACI-pOh-GNDpyOn6epRnORarwz', // Conformadora de chapa
    '1v_APcDOQqdMaoMXKaeMT0roqgpL02nHa', // Servo Ensamble
    '10y3ZiHlUDxgkbGVAv0dzdVF4QLHx2qMC', // Drive gear rack
    '1ApwQZ9xnJDkqtygi3Gx_6mUQnFXcIVxg', // Alicate Pico de Loro
    '1rJtJvpcxczR_jfsh8cwUZiUFEiV-B1Cz', // Moldes de Fosa Proyecto
    '1qtsBlyD9eb-2_0TyianEVd9Irhpnghnk', // Piezas Solid Ensamble de Mecanismo YT
    '1DrLpyRVSweasRjPebUrCVawlPZxOFKDG', // UF1
    '1Or8fByk98SoMApORl7H22zuRuejJJ5vy', // Analisis Estatico Nelson Torres 22-03-21
    '1jLGS-HR-WFMSlkACAZ2Sndfcsvtoo2vC', // Automatizacion
    '1jExenOiFG3B8L4hjejBmkokrpwD04rq2', // Moldes Polimericos
    '1k9TkJ1Y_qi4eEjdoDTlEWc3QIv2aqcMj', // Proyectos de Chapas Amor Becares
    '15PEUePW9IMLFYuh1QJRrcRgGZ0v4WGQR', // .Troquel Embuticion.wke (carpeta)
    '1HgxoNur3ci_0kp-rnszI3EAvSuG178CC', // Troquel Embuticion.wke (archivo)
  ],
  '3_HISTORICO/Academico_2018-2022/Examenes': [
    '10QgjvrhSHsSsjiovQ-b9ZBUyAf3_3Nmc', // Examen 19/04/2021
    '1IzDpIdODpK2AtFknHe_WUgsLw9369xyR', // Examen Pe3
    '1OKvaNb1hMrRc6ISGhaDjGZM4--p_XeCs', // EXAMEN 22/02/2021
    '1Hes4VH1MtP2xUqlAYXOey_2I2KEcJaUv', // PIEZA EXAMEN 04-03-2021
    '1fVSKL6620hqcG4chfmYch02_v8Dc9UOt', // Examen Pieza 1.SLDPRT
    '1NKTMGfVcXbXNUN8FV_Q7hMq_iL266lKb', // Examen Pieza2.SLDPRT
    '1k9alynkfW5a8YBVwsR96sgSToOIb5iaj', // examen.xlsx (estaba en 0_ACTIVO)
  ],
  '3_HISTORICO/Academico_2018-2022/Proyecto_de_empresa': [
    '1_yv8N4i70ha0H5M5OV32YTci3l1Nvl-G', // EIE PROJECTE D'EMPRESA (BUENO) GS .docx
    '188Kicht5elU4HH96gP6jQnawH_pxrPwI', // empresa-e-iniciativa-emprendedora (libro)
  ],
  '3_HISTORICO/Academico_2018-2022/Piezas_sueltas': [
    '1si5ZkqAvjqccbti7nX3mIAX-tNHQ8Us0', // A13.SLDPRT
    '1hcdc9XBgEo4QCoO1KSz91PIlTz67rFBv', // A14.SLDPRT
    '1d4XZCdbv4oRdg9WAxokL2JqYQR0kGBwa', // A15.SLDPRT
    '1OoszUB1w3R6nMYh-YNgu9NX76ETVZBdz', // A66.SLDPRT
    '1FoyGZ2Xj9Vjj43dg7h7dTrlJKXhlCae7', // A68.SLDPRT
    '1fTq566MXcZFNjgl9xEE9lYKVrBQnNxwE', // SkinHand NT.SLDPRT
    '1ZI1ouJnjPdBK7IylHlM_WmfmIm84Yt-1', // 32727.prt
    '1wsEhDrv5HKLr1q490zkp-9mtmTs3Yzz6', // CIF007.prt
    '1rBi-J0TgmoPGq6BIITU579zRxQwPBT2J', // FAS167-1.prt
    '17ch94mpk7GWyZAFKx5bUtXhxcO8-J-1D', // TUBOR0004-47_P3.prt
    '1IpFq1aqs7iV9trrMRrpM8K1WZX1gzfaH', // TUBOR0008-25_P2-P3.prt
    '0B5oucnkTTXaCek8tcjVub1JBSUhSNGs5YVVFd0dCM1NuX1M0', // EDIFICIO COLTEJER (2).MCX-5
    '1EPh_D_tQLedmDZoSh6gERByQ3aJyxRd0A5F_oh4sDLw', // Copia de Constant chvorinov (estaba en 0_ACTIVO)
  ],

  // 4 · Multimedia
  '4_MULTIMEDIA/Personal': [
    '1_qmAfhc8sUUg6RXr5UXyK6wT2dHcuSRg', // Andrade Fiesta.zip (2018)
  ],
};

// A la papelera (recuperable 30 días)
const PAPELERA = [
  '1ejVcOm2Z_wMXnz9XkUnC341XADtMtgH4', // Papelera (la nombraste así en 2020)
  '1_lpyygIPiTLaOaj7En27NzQute04NOjq', // Papelera doble
  '1yMo6iUBJBMQlyeTYbNa3TZKFUXW9lcpB', // Piezas Solid Ensamble: copia exacta (26 de 26 archivos) de la carpeta «...de Mecanismo YT»
];

const RENOMBRAR = [
  ['19T3buwUBMoRz7o596XcxKGKEkXBaOdpe', '3_HISTORICO'],   // antes 3_HISTORICO_ACADEMICO: también guarda contratos y pagos
  ['19CzjWyno75SjicZAO5SDn_vtTtoGmmeo', '4_MULTIMEDIA'],  // antes 4_MULTIMEDIA_REVISIÓN
];

// Carpetas vacías que se conservan aunque estén vacías (son destino de cosas futuras)
const CONSERVAR_VACIAS = ['MAG · referencias de vídeo', 'Laborales_Vigentes', 'Personales', 'Contenido'];

function probar() { ejecutar_(true); }
function ordenar() { ejecutar_(false); }

function ejecutar_(simular) {
  const raiz = DriveApp.getRootFolder();
  const yo = Session.getEffectiveUser().getEmail();
  const log = (t) => Logger.log((simular ? '[PRUEBA] ' : '') + t);
  let n = { movidos: 0, papelera: 0, vacias: 0, fallos: 0 };

  // 1. Renombrar primero, para que las rutas nuevas existan
  RENOMBRAR.forEach(([id, nombre]) => {
    try {
      const c = DriveApp.getFolderById(id);
      log(`Renombrar «${c.getName()}» → «${nombre}»`);
      if (!simular) c.setName(nombre);
    } catch (e) { n.fallos++; log('FALLO renombrar ' + id + ': ' + e); }
  });

  // 2. Mover
  Object.keys(DESTINOS).forEach((ruta) => {
    const destino = simular ? null : asegurarRuta_(raiz, ruta);
    DESTINOS[ruta].forEach((ref) => {
      try {
        const item = resolver_(raiz, ref, simular);
        if (!item) { log(`(no encontrado, ya movido) ${ref}`); return; }
        log(`Mover «${item.getName()}» → ${ruta}`);
        if (!simular) item.moveTo(destino);
        n.movidos++;
      } catch (e) { n.fallos++; log('FALLO mover ' + ref + ': ' + e); }
    });
  });

  // 3. Papelera
  PAPELERA.forEach((id) => {
    try {
      const c = DriveApp.getFolderById(id);
      log(`Papelera: «${c.getName()}»`);
      if (!simular) c.setTrashed(true);
      n.papelera++;
    } catch (e) { n.fallos++; log('FALLO papelera ' + id + ': ' + e); }
  });

  // 4. Carpetas vacías (solo las tuyas), de dentro hacia fuera
  const vacias = [];
  buscarVacias_(raiz, yo, vacias);
  vacias.forEach((c) => {
    if (CONSERVAR_VACIAS.indexOf(c.getName()) >= 0) return;
    log(`Papelera (vacía): «${c.getName()}»`);
    if (!simular) c.setTrashed(true);
    n.vacias++;
  });

  log(`Resumen: ${n.movidos} movidos, ${n.papelera} a la papelera, ${n.vacias} carpetas vacías, ${n.fallos} fallos.`);
}

function resolver_(raiz, ref, simular) {
  if (ref.indexOf('RUTA:') === 0) {
    let c = raiz;
    for (const parte of ref.slice(5).split('/')) {
      // en la prueba los renombres aún no se han hecho; en la ejecución real, sí
      const nombres = [parte, parte.replace('4_MULTIMEDIA_REVISIÓN', '4_MULTIMEDIA')];
      let hallada = null;
      for (const nm of nombres) { const it = c.getFoldersByName(nm); if (it.hasNext()) { hallada = it.next(); break; } }
      if (!hallada) return null;
      c = hallada;
    }
    return c;
  }
  try { return DriveApp.getFolderById(ref); } catch (e) { return DriveApp.getFileById(ref); }
}

function asegurarRuta_(raiz, ruta) {
  let c = raiz;
  ruta.split('/').forEach((parte) => {
    const it = c.getFoldersByName(parte);
    c = it.hasNext() ? it.next() : c.createFolder(parte);
  });
  return c;
}

// Devuelve true si la carpeta queda vacía (sin archivos y con subcarpetas vacías)
function buscarVacias_(carpeta, yo, lista) {
  let vacia = !carpeta.getFiles().hasNext();
  const subs = carpeta.getFolders();
  while (subs.hasNext()) {
    const s = subs.next();
    let mia = false;
    try { mia = s.getOwner() && s.getOwner().getEmail() === yo; } catch (e) {}
    if (!mia) { vacia = false; continue; }
    const subVacia = buscarVacias_(s, yo, lista);
    if (subVacia) lista.push(s); else vacia = false;
  }
  return vacia && carpeta.getId() !== DriveApp.getRootFolder().getId();
}
