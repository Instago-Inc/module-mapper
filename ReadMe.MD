module/mapper - V8 module

Mapper is a small helper module intended for simple, repeatable workflows where you want a stable entry point for mapping behavior without custom glue code.
It is designed to be called from flows and scripts and to keep your steps tidy; see https://instago.ai for the broader platform context.

## Technical reference

Exports:
- example(args) -> { ok, args }

Usage:
```
const mapper = require('mapper@latest');
const res = mapper.example({ hello: 'world' });
```

Configuration:
- No module configuration or env keys are required.

Examples:
```
const mapper = require('mapper@latest');

const result = mapper.example({ input: { a: 1 } });
if (!result || !result.ok) {
  console.error('mapper.example failed');
} else {
  console.log('mapper.example ok:', result.args);
}
```
