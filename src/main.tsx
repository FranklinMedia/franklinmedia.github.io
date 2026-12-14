import { createRoot, hydrateRoot } from 'react-dom/client'
import { RouterProvider } from '@tanstack/react-router'

import { createAppRouter } from '@/router'
import '@/styles/index.css'

const container = document.getElementById('root')
const router = createAppRouter()

router.load().then(() => {
  if (!container) return
  const tree = <RouterProvider router={router} />
  // The prerendered pages ship markup, so those hydrate. The dev server has
  // an empty container, so that one renders.
  if (container.hasChildNodes()) hydrateRoot(container, tree)
  else createRoot(container).render(tree)
})
