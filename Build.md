# Build

yarn
yarn run build
yarn run test

# Deploy package to NPM

Increase the version in package.json and merge to main. The Build workflow publishes any version that isn't on npm yet, using the trusted publisher set up on npmjs.com.
