import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import { NavigationBar } from './components/NavigationBar.tsx'
import {Transfers} from './pages/Transfers'
import {Accounts} from './pages/Accounts'
import { AccountDetails } from './pages/AccountDetails'
import { StatusBar } from './components/StatusBar.tsx'
import { useKeyboardNavigation } from './hooks/useKeyboardNavigation'

const AppContent = () => {

  useKeyboardNavigation();
  return (
      <div className={'flex flex-col'} style={{
        width: '100vw',
        height: '100vh',
        padding: '10px',
        paddingBottom: '40px',
        backgroundColor: 'rgba(0,0,0,50%)',
        backgroundClip: 'content-box',
        position: 'relative',
        overflow: 'auto'
      }}>
        <StatusBar />
        <NavigationBar />
        <div style={{ flex: 1, overflow: 'auto' }}>
          <Routes>
            <Route path="/" element={<Transfers />} />
            <Route path="/transfers" element={<Transfers />} />
            <Route path="/accounts" element={<Accounts />} />
            <Route path="/account/:address" element={ <AccountDetails />} />
          </Routes>
        </div>
      </div>
  );
};

const App = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App
