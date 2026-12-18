const canopy = require('canopy');

module.exports = function(source) {
  this.cacheable();

  const builder = canopy.builders.javascript.create('');
  const buffers = canopy.compile(source, builder);

  return buffers.get('.js');
};
