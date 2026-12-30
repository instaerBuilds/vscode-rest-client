# vscode-rest-client

Lightweight REST API Client for VS Code.

## Features

- Send HTTP requests from a VS Code sidebar, with custom HTTP methods
- Request bodies: JSON, Text/XML, Form (multipart), Form-encoded, Binary, GraphQL
- Authentication: Basic, Bearer, OAuth 2, NTLM, AWS
- Collections: organize requests in folders and run them in bulk with iterations
- Environments: variables for different setups (dev / prod), switchable with a shortcut
- Scriptless testing: assert response values from the UI, plus optional pre/post request scripts
- Responses: status, time, size, headers and body (JSON, HTML, XML, images)
- Code snippets for many languages and HTTP libraries
- Import cURL, Postman, Insomnia and OpenAPI data; convert collections to Postman format
- Cookie manager, activity history and Git sync
- Proxy, client certificates, HTTP/2 and configurable timeouts
- Store data in the workspace (`rest-client-tests` folder) or a custom location

## License

[MIT](LICENSE)

## Build and release

```sh
npm ci
npm run build
npm test
# Linux (requires xvfb):
xvfb-run -a npm run test:integration
npm exec --yes --package=@vscode/vsce@3.6.2 -- vsce package --no-dependencies
```

GitHub Actions builds, tests and packages the extension on pull requests and pushes to `main`.
The Linux integration suite uses Microsoft's `@vscode/test-electron` to launch a real
VS Code instance with an isolated settings profile. It verifies extension activation,
command registration, and real GET/POST/404 requests through the request webview,
using a loopback HTTP fixture server. Releases are blocked if these checks fail.
On a desktop with a graphical session, run `npm run test:integration` directly
after building. Set `VSCODE_TEST_VERSION` to use a different VS Code version.
To release, update the manifest, lockfile and changelog, then push a matching
`v<version>` tag, or run **Build and Release** from the Actions tab on `main`
with **publish** enabled. Alternatively, push an explicitly named commit
`Release v<version>` to `main` (the version must match the manifest).
The workflow publishes the VSIX only after the build
and tests succeed.
