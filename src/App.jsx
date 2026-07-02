import { useRoutes, Link } from 'react-router-dom'
import ShowCreators from './pages/ShowCreators'
import ViewCreator from './pages/ViewCreator'
import AddCreator from './pages/AddCreator'
import EditCreator from './pages/EditCreator'
import './layout.css'

function App() {
  const routes = useRoutes([
    { path: '/', element: <ShowCreators /> },
    { path: '/creator/:id', element: <ViewCreator /> },
    { path: '/creator/:id/edit', element: <EditCreator /> },
    { path: '/new', element: <AddCreator /> },
  ])

  return (
    <>
      <header className="site-header">
        <Link to="/" className="brand">
          <span className="brand-mark">✦</span>
          Creatorverse
        </Link>
        <p className="tagline">a small constellation of creators worth following</p>
      </header>
      <main className="site-main">{routes}</main>
      <footer className="site-footer">
        <span>Built for CodePath WEB103</span>
      </footer>
    </>
  )
}

export default App
