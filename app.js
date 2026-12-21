const _ = require('lodash');
const input = { name: 'student', role: 'admin' };
console.log(_.pick(input, ['name']));
