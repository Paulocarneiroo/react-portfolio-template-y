const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');

function patchFile(relativePath, apply) {
  const filePath = path.join(root, relativePath);
  if (!fs.existsSync(filePath)) {
    return;
  }

  const original = fs.readFileSync(filePath, 'utf8');
  const next = apply(original);
  if (next !== original) {
    fs.writeFileSync(filePath, next);
  }
}

patchFile(path.join('node_modules', 'react-dev-utils', 'checkRequiredFiles.js'), (source) =>
  source.replace('fs.accessSync(filePath, fs.F_OK);', 'fs.accessSync(filePath, fs.constants.F_OK);')
);

patchFile(path.join('node_modules', 'react-scripts', 'config', 'webpackDevServer.config.js'), (source) => {
  if (!source.includes('onBeforeSetupMiddleware') && !source.includes('onAfterSetupMiddleware')) {
    return source;
  }

  return source.replace(
    /    onBeforeSetupMiddleware\(devServer\) \{[\s\S]*?    onAfterSetupMiddleware\(devServer\) \{[\s\S]*?    \},\r?\n/,
    `    setupMiddlewares(middlewares, devServer) {
      // Keep evalSourceMapMiddleware before redirectServedPath so the error
      // overlay can still read source contents from webpack.
      middlewares.unshift(evalSourceMapMiddleware(devServer));

      if (fs.existsSync(paths.proxySetup)) {
        // This registers user provided middleware for proxy reasons
        require(paths.proxySetup)(devServer.app);
      }

      // Redirect to PUBLIC_URL or homepage from package.json if url not match
      middlewares.push(redirectServedPath(paths.publicUrlOrPath));

      // This service worker file is effectively a no-op that will reset any
      // previous service worker registered for the same host:port combination.
      // We do this in development to avoid hitting the production cache if
      // it used the same host and port.
      // https://github.com/facebook/create-react-app/issues/2272#issuecomment-302832432
      middlewares.push(noopServiceWorkerMiddleware(paths.publicUrlOrPath));

      return middlewares;
    },
`
  );
});
