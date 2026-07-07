import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './Context/AuthContext'
import NavBar from './Componets/NavBar.jsx'
import ProtectedRoute from './Componets/ProtectedRoute.jsx'
import HomePage from './Pages/HomePage.jsx'
import LoginPage from './Pages/LoginPage.jsx'
import RegisterPage from './Pages/RegisterPage.jsx'
import DashboardPage from './Pages/DashboardPage.jsx'
import VodUploadPage from './Pages/VodUploadPage.jsx'
import SelectedVod from './Pages/SelectedVod.jsx'
import HomeworkPage from './Pages/HomeworkPage.jsx'
import MessagesPage from './Pages/MessagesPage.jsx'
import SelectedConversation from './Pages/SelectedConversation.jsx'
import StudentsPage from './Pages/StudentsPage.jsx'
import SelectedStudent from './Pages/SelectedStudent.jsx'
import ErrorPage from './Pages/ErrorPage.jsx'

function App() {
  return (
    <AuthProvider>
      <div className='NavBarContainer'>
        <NavBar />

        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/login' element={<LoginPage />} />
          <Route path='/register' element={<RegisterPage />} />

          <Route path='/dashboard' element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />

          <Route path='/vods/upload' element={
            <ProtectedRoute allowedRoles={['student']}><VodUploadPage /></ProtectedRoute>
          } />
          <Route path='/vods/:vodId' element={<ProtectedRoute><SelectedVod /></ProtectedRoute>} />

          <Route path='/homework' element={
            <ProtectedRoute allowedRoles={['student']}><HomeworkPage /></ProtectedRoute>
          } />

          <Route path='/students' element={
            <ProtectedRoute allowedRoles={['coach']}><StudentsPage /></ProtectedRoute>
          } />
          <Route path='/students/:studentId' element={
            <ProtectedRoute allowedRoles={['coach']}><SelectedStudent /></ProtectedRoute>
          } />

          <Route path='/messages' element={<ProtectedRoute><MessagesPage /></ProtectedRoute>} />
          <Route path='/messages/:conversationId' element={
            <ProtectedRoute><SelectedConversation /></ProtectedRoute>
          } />

          <Route path='*' element={<ErrorPage />} />
        </Routes>
      </div>
    </AuthProvider>
  )
}

export default App
