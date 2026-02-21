import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Layout.jsx'
import Home from './components/Home/Home.jsx'
import About from './components/About/About.jsx'
import Contact from './components/Contact/ContactUs.jsx'
import { createRoutesFromElements, Route } from 'react-router-dom'
import User from './components/User/User.jsx'
import GitHub from './components/GitHub/GitHub.jsx'
import { githubLoaderInfo } from './components/GitHub/GitHub.jsx'
import Login from './components/Login/Login.jsx'
import GetStarted from './components/GetStarted/GetStarted.jsx'


// const router = createBrowserRouter([
//   {
//     path: '/',
//     element: <Layout />,
//     children: [
//       {
//         path: '/',
//         element: <Home />,
//       },
//       {
//         path: '/about',
//         element: <About />,
//       },
//       {
//         path: '/Contact',
//         element: <Contact />,
//       },
//     ],
//   },
// ])


const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Layout />}>
      <Route path='/' element={<Home />} />
      <Route path='/about' element={<About />} />
      <Route path='/contact' element={<Contact />} />
      <Route path='/user/:userId' element={<User />} />
      <Route path='/login' element={<Login />} />
      <Route path='/get-started' element={<GetStarted />} />
      <Route
        loader={githubLoaderInfo}
        path='/github'

        element={<GitHub />}
      />
    </Route>
  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
