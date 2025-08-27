# inception-frontend

## Custom configuration

`package.json` (example)

```
{
  "homepage": "/",
  "staticRoutes": {
    "buildFolderName": "build",
    "routes": [
      "unstaking",
      "unstaking/status"
    ]
  }
}
```

> ⚠️ `homepage` in `package.json` should be specified as absolute path.

- `staticRoutes` - this is the configuration to support the path structure in the application from the server side. The `copy-html.js` script copies the `index.html` file from the final build folder to the directories specified in the configuration.
  - `buildFolderName` - the name of the folder in which the application will be built.
  - `routes` - an array of paths to build the application.

The `copy-html.js` script should be executed after the `build` script.
