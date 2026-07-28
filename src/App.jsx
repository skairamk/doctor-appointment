import { Route, Routes } from 'react-router-dom'
import Header from './components/Header.jsx'
import ResourceList from './components/ResourceList.jsx'
import ResourceDetail from './components/ResourceDetail.jsx'
import MyBookings from './components/MyBookings.jsx'
import SignIn from './components/SignIn.jsx'
import SignUp from './components/SignUp.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import './App.css'

export default function App() {
  return (
    <>
      <Header />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<ResourceList />} />
          <Route path="/doctors/:id" element={<ResourceDetail />} />
          <Route
            path="/bookings"
            element={
              <ProtectedRoute>
                <MyBookings />
              </ProtectedRoute>
            }
          />
          <Route path="/sign-in" element={<SignIn />} />
          <Route path="/sign-up" element={<SignUp />} />
          <Route path="*" element={<p className="empty-state">Page not found.</p>} />
        </Routes>
      </main>
    </>
  )
}
