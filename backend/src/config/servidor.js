import path from 'node:path';

export const PORTA = 3001;

const RAIZ = path.resolve(import.meta.dirname, '../..');
export const PASTA_UPLOADS = path.join(RAIZ, 'uploads');

export const PASTA_SITE = path.resolve(RAIZ, '../frontend/dist');

export const MATERIAS = ['matematica', 'ciencias-da-natureza', 'ciencias-humanas', 'linguagens'];
export const BIMESTRES = [1, 2, 3, 4];
