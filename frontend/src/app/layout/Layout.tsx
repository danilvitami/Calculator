import { Outlet, useNavigation } from 'react-router-dom'
import { Footer } from '@/widgets/Footer'
import { Header } from '@/widgets/Header'
import { Loader } from '@/shared/ui'
import './Layout.scss'

export function Layout() {
  const navigation = useNavigation()
  const isNavigating = navigation.state !== 'idle'

  return (
    <div className="layout">
      <Header />
      <main className="layout__main">
        <div className="layout__container">
          <Outlet />
        </div>
      </main>
      {isNavigating && (
        <div className="layout__loader">
          <Loader />
        </div>
      )}
      <Footer />
    </div>
  )
}
