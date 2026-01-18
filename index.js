// @instago/mapper v0.0.0
// Replace implementation, exports, and metadata before publishing.

(function () {
  const log = require('log@latest').create('mapper');

  function example(args) {
    log.info('example called');
    return { ok: true, args };
  }

  module.exports = {
    example
  };
})();
