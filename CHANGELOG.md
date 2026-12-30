# Changelog

## 0.1.2

A recommended update focused on extension startup and request reliability.

### Fixes

- Fix Cookie Store initialization by using the supported file-store API, preventing an extension activation failure.
- Fix a request panel initialization race by waiting for pre-request editor data before sending or generating code. This prevents fast or automatic requests from failing before the editor is ready.

### Testing and CI

- Add real VS Code integration tests on GitHub Actions (Linux), covering extension activation, command registration, GET and POST requests, response headers and JSON bodies, and HTTP 404 handling.
- Add a Cookie Store persistence regression test.
- Require all build, smoke and integration checks to pass before packaging and publishing a release.

Install the attached VSIX using **Extensions: Install from VSIX...** in VS Code.

## 0.1.1

Initial GitHub release of VSCode REST Client.

- Send and inspect HTTP requests directly in VS Code, including JSON, form, binary and GraphQL requests.
- Organize requests into collections, switch environments, and run collection tests.
- Import cURL, Postman, Insomnia and OpenAPI data, and generate request code snippets.
- Includes cookie management, activity history, proxy settings, client certificates and HTTP/2 support.
- Adds automated build, smoke tests and VSIX packaging with GitHub Actions.

Install the attached VSIX from **Extensions: Install from VSIX...** in VS Code.
