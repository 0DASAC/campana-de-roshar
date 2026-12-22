import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const etiquetas = new Map([
  ['feat', 'Feature'], ['fix', 'Bugfix'], ['docs', 'Documentation'], ['refactor', 'Refactor'],
]);
const plantilla = readFileSync(new URL('../../../../.github/pull_request_template.md', import.meta.url), 'utf8');
const titulos = texto => [...texto.matchAll(/^## (.+)$/gm)].map(coincidencia => coincidencia[1].trim());

function consultar(ruta, ...opciones) {
  return execFileSync('gh', ['api', 'repos/{owner}/{repo}/' + ruta, ...opciones], { encoding: 'utf8' });
}

function comprobar(numero) {
  const pr = JSON.parse(consultar('pulls/' + numero));
  const problemas = [];
  const [tipo, nombre, ...resto] = pr.head.ref.split('/');
  if (!etiquetas.has(tipo) || resto.length || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(nombre ?? '')) {
    problemas.push('La rama debe seguir tipo/nombre con palabras en minúsculas separadas por guiones.');
  }
  if (pr.assignees.length !== 1 || pr.assignees[0].type !== 'User') {
    problemas.push('Asigna el PR a una persona.');
  }
  const etiqueta = etiquetas.get(tipo);
  if (etiqueta && !pr.labels.some(fila => fila.name === etiqueta)) {
    problemas.push('Falta la etiqueta ' + etiqueta + '.');
  }

  const cuerpo = (pr.body ?? '').replaceAll('\r', '').replace(/<!--[\s\S]*?-->/g, '');
  const secciones = titulos(plantilla);
  if (JSON.stringify(titulos(cuerpo)) !== JSON.stringify(secciones)) {
    problemas.push('Conserva los cinco encabezados de la plantilla en su orden original.');
  } else {
    const [, issue, problema, entrega, , pruebas] = cuerpo.split(/^## .+$/m).map(texto => texto.trim());
    const referencia = issue.match(/^(?:Closes )?#([1-9]\d*)$/i);
    if (issue && !referencia) problemas.push('Usa # y el número de la issue o deja la sección vacía.');
    else if (referencia && JSON.parse(consultar('issues/' + referencia[1])).pull_request) {
      problemas.push('La referencia corresponde a un PR. Indica el número de la issue.');
    }
    if (!problema || !entrega) problemas.push('Describe tanto el problema como la entrega.');
    if (!/\*\*Configuración\*\*\s*\S[\s\S]*\*\*Pasos\*\*\s*1\.\s+\S/u.test(pruebas)) {
      problemas.push('Completa la configuración y los pasos numerados de la plantilla.');
    }
  }

  const asuntos = consultar('pulls/' + numero + '/commits?per_page=100', '--paginate', '--jq',
    '.[].commit.message | split("\\n")[0]').trimEnd().split('\n');
  if (asuntos.length !== pr.commits) problemas.push('No se pudieron comprobar todos los commits.');
  asuntos.forEach((asunto, indice) => {
    const [tipoCommit] = asunto.split(':');
    if (!etiquetas.has(tipoCommit) || !/^[a-z]+: \S/.test(asunto)) {
      problemas.push('El commit ' + (indice + 1) + ' debe seguir el formato tipo: nombre.');
    }
  });
  return problemas;
}

const numero = process.argv[2];
if (!/^[1-9]\d*$/.test(numero ?? '')) {
  console.error('Indica el número de PR como argumento.');
  process.exitCode = 2;
} else {
  try {
    const problemas = comprobar(numero);
    if (problemas.length) {
      console.error(problemas.join('\n'));
      process.exitCode = 1;
    } else {
      console.log('PR #' + numero + ' con formato y metadatos correctos.');
    }
  } catch {
    console.error('No se pudo verificar el PR. Revisa el repositorio, la sesión de gh y los números del PR y la issue.');
    process.exitCode = 2;
  }
}
