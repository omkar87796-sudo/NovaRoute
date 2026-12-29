# Contributing to NovaRoute

Thank you for considering contributing to NovaRoute! This is an open-source AI gateway that routes to 3 free Kilo Code models.

## How to Contribute

### 1. Fork & Clone
```bash
git clone https://github.com/omkar87796-sudo/NovaRoute.git
cd NovaRoute
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Create a Branch
```bash
git checkout -b feature/your-feature-name
```

### 4. Make Changes & Test
```bash
# TypeScript check
npx tsc --noEmit

# Start the server
npm start

# Test endpoints
curl http://localhost:4000/v1/models
curl http://localhost:4000/api/usage
```

### 5. Commit & Push
```bash
git add .
git commit -m "feat: your feature description"
git push origin feature/your-feature-name
```

### 6. Open a Pull Request
Go to the GitHub repository and open a PR from your branch to `main`.

## Guidelines

- Follow the existing code style (TypeScript, Express)
- Keep the project focused on exactly 3 free Kilo Code models
- Do not add paid model support or API key requirements — NovaRoute stays free
- Update README.md if you change features or endpoints
- Add tests for new functionality

## Code of Conduct

Please read and follow our [Code of Conduct](CODE_OF_CONDUCT.md).

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
