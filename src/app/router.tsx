import { Navigate, Outlet, ScrollRestoration, createBrowserRouter } from 'react-router'
import HomePage from '@/features/home/ui/HomePage'
import { SiteLayout } from '@/features/site-layout/ui/SiteLayout'
import { RouteRipple } from '@/features/site-layout/ui/RouteRipple'
import StyleGuidePage from '@/features/style-guide/ui/StyleGuidePage'

function Root() {
  return (
    <>
      <Outlet />
      <ScrollRestoration />
      <RouteRipple />
    </>
  )
}

export const router = createBrowserRouter([
  {
    element: <Root />,
    children: [
      {
        element: <SiteLayout />,
        children: [{ index: true, element: <HomePage /> }],
      },
      { path: 'style-guide', element: <StyleGuidePage /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
])
