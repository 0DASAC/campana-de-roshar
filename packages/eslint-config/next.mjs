import next from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';
import base from './base.mjs';

export default [...base, ...next, ...nextTypescript];
