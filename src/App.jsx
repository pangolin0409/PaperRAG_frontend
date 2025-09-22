import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Layout from './pages/Layouts';
import ResearchAssistant from './pages/ResearchAssistant';
import Paper from './pages/Paper';
import Database from './pages/Database';
import { ResearchAssistantProvider } from './context/ResearchAssistantContext';

function App() {
  return (
    <Router>
      <ResearchAssistantProvider>
        <Layout>
          <Routes>
            <Route path="/research" element={<ResearchAssistant />} />
            <Route path="/papers" element={<Paper />} />
            <Route path="/database" element={<Database />} />
          </Routes>
        </Layout>
      </ResearchAssistantProvider>
    </Router>
  );
}

export default App;
