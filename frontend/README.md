# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

---

## Backend API

This project uses a simple Express backend located in `../backend`. To start it:

```bash
cd backend
npm install
npm run dev
```

When the backend is running, the frontend development server proxies any request starting with `/api` to `http://localhost:5000`. This allows components to fetch data without specifying the full host, for example:

```js
axios.get('/api/products')
```

Refer to `vite.config.js` for the proxy configuration.

### Full‑stack commands

A root `package.json` (located one level up) provides convenient scripts:

```bash
# install both frontend & backend dependencies
npm run install:all

# start both servers concurrently
npm start
```

The root workspace becomes a monorepo—`frontend/` and `backend/` each remain separate projects but can be managed together.
