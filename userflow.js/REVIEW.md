# Userflow.js 2.14.0 · independent review fixture

This directory contains the unmodified loader source, tests, dependency lock, build configuration and [MIT license](LICENSE) from [userflow/userflow.js at 5517ad8](https://github.com/userflow/userflow.js/tree/5517ad8de8c0a3bce44ebce62ea670e86380e571). The upstream release automation is excluded. This branch is a comparison base in Andrei Tekhtelev’s repository. It is not an official Userflow distribution.

## Reproduce locally

Use Node 24 from this directory.

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm test -- --ci --runInBand
npm run build
```

The [interactive experiment](https://guide-timing-lab.androkzn.chatgpt.site) and [measurement notes](https://github.com/Androkzn/Androkzn/blob/main/labs/userflow-sdk/METHODS.md) are separate from the loader build.
