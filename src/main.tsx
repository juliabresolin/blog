import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// No build, o HTML já vem pronto (pré-renderizado): só "hidratamos".
// No `npm run dev`, a página começa vazia e é renderizada no navegador.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
