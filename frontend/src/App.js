import './App.css';
import LandingPage from './pages/LandingPage';
import './pages/LandingPage.css';
import { Toaster } from './components/ui/sonner';

function App() {
  return (
    <div className="App">
      <LandingPage />
      <Toaster position="top-center" />
    </div>
  );
}

export default App;