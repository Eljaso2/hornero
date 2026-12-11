// Zotero JavaScript — Crear item "Obras Escogidas" de Fidel Castro
// y adjuntar los 24 PDFs como child attachments
//
// USO: En Zotero, ir a Herramientas → Desarrollador → Ejecutar JavaScript
//      Pegar este script y ejecutar.
//      Luego mover el item a la colección deseada arrastrándolo.

async function crearObrasEscogidas() {
  const baseDir = '/Users/eljaso/Downloads/Fidel Castro Ruz. Obras Escogidas';

  // 1. Crear item padre (Book)
  const newItem = new Zotero.Item('book');
  newItem.setField('title', 'Obras escogidas');
  newItem.setField('creator', 'Fidel Castro Ruz');
  newItem.setField('creatorType', 'author');
  newItem.setField('date', '2025');
  newItem.setField('publisher', 'Editora Política');
  newItem.setField('place', 'La Habana');
  newItem.setField('language', 'es');
  newItem.setField('numVolumes', '23');
  newItem.setField('abstractNote', 'Edición completa en 23 tomos de las obras escogidas de Fidel Castro Ruz, publicada por Editora Política, La Habana.');
  newItem.setField('url', 'https://www.editorapolitica.cu');

  await newItem.saveTx();
  const parentKey = newItem.key;
  Zotero.debug(`Item padre creado: key=${parentKey}, id=${newItem.id}`);

  // 2. Lista de archivos PDF
  const files = [
    'TOMO 1.pdf',
    'TOMO 2.pdf',
    'TOMO 3.pdf',
    'TOMO 4.pdf',
    'TOMO 5.pdf',
    'TOMO 6.pdf',
    'TOMO 7.pdf',
    'TOMO 8.pdf',
    'TOMO 9.pdf',
    'TOMO 10.pdf',
    'TOMO 11.pdf',
    'TOMO 12.pdf',
    'TOMO 13.pdf',
    'TOMO 14.pdf',
    'TOMO 15.pdf',
    'TOMO 16.pdf',
    'TOMO 17.pdf',
    'TOMO 18.pdf',
    'TOMO 19.pdf',
    'TOMO 20.pdf',
    'TOMO 21.pdf',
    'TOMO 22.pdf',
    'TOMO 23.pdf',
    'ÍNDICE GENERAL.pdf'
  ];

  // 3. Adjuntar cada PDF como linked file
  for (const fileName of files) {
    const filePath = baseDir + '/' + fileName;
    const title = fileName.replace('.pdf', '');

    const attachment = await Zotero.Attachments.linkFromFile({
      file: filePath,
      title: title,
      parentItemID: newItem.id
    });

    Zotero.debug(`Adjuntado: ${fileName} → attachment key=${attachment.key}`);
  }

  return `✅ Item creado con ${files.length} PDFs adjuntos.\n\n` +
         `Item: "${newItem.getField('title')}" (ID: ${newItem.id})\n` +
         `Autor: ${newItem.getCreator(0).firstName} ${newItem.getCreator(0).lastName}\n` +
         `PDFs: ${files.length} archivos vinculados\n\n` +
         `Ahora podés arrastrar el item a la colección que quieras.`;
}

crearObrasEscogidas();
