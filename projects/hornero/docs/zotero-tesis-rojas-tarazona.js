// Zotero JavaScript — Crear item tesis maestría Rojas Tarazona
//
// USO: En Zotero, ir a Herramientas → Desarrollador → Ejecutar JavaScript
//      Pegar este script y ejecutar.
//      Luego mover el item a la colección deseada arrastrándolo.

async function crearTesisRojasTarazona() {
  // 1. Crear item padre (Thesis)
  const newItem = new Zotero.Item('thesis');
  newItem.setField('title', 'El trato diferencial de la justicia de Estados Unidos y la de Colombia a las empresas bananeras por los pagos a paramilitares');
  newItem.setField('thesisType', 'Tesis de maestría');
  newItem.setField('university', 'Universidad de los Andes');
  newItem.setField('place', 'Bogotá');
  newItem.setField('date', '2011-11-25');
  newItem.setField('department', 'Departamento de Ciencia Política, Facultad de Ciencias Sociales');
  newItem.setField('language', 'es');
  newItem.setField('abstractNote', 'Esta tesis analiza el trato diferencial que dieron la justicia estadounidense y la justicia colombiana a las empresas bananeras que realizaron pagos a grupos paramilitares en la región bananera de Colombia (Urabá). Examina cómo surgieron los pagos a grupos ilegales, las razones que los motivaron y por qué los mecanismos judiciales de ambos países produjeron resultados tan dispares frente a un mismo fenómeno de financiación empresarial al paramilitarismo.');

  // 2. Autora
  newItem.setCreators([{
    creatorType: 'author',
    firstName: 'Natalia María',
    lastName: 'Rojas Tarazona'
  }]);

  // 3. Etiquetas (solo existentes en la biblioteca)
  const tags = [
    'Colombia',
    'Empresas',
    'Derecho / Leyes',
    'Violencia',
    'Justicia',
    'responsabilidad empresarial'
  ];
  newItem.setTags(tags.map(t => ({ tag: t })));

  await newItem.saveTx();
  Zotero.debug(`Item creado: key=${newItem.key}, id=${newItem.id}`);

  // 4. Adjuntar el archivo DOCX como child attachment
  const filePath = '/Users/eljaso/Downloads/Rojas Tarajona Natalia TESIS MAESTRÍA_Entrega Final.docx';
  const attachment = await Zotero.Attachments.importFromFile({
    file: filePath,
    parentItemID: newItem.id
  });
  Zotero.debug(`Attachment creado: key=${attachment.key}`);

  return `✅ Item creado con ${tags.length} etiquetas y archivo adjunto.\nKey: ${newItem.key}\nID: ${newItem.id}`;
}

crearTesisRojasTarazona();
