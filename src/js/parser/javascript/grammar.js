import grammar from './grammar.peg';
import { createTypes } from '../parser.js';

export const types = createTypes();
export default { grammar, types };
