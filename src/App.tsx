import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

import Footer from '~components/footer/footer';
import NavBar from '~components/NavBar/navBar';

import appRoutes from './config/routes';

function App() {
  return (
    <Router>
      <NavBar />
      <Routes>
        {appRoutes.map(({ path, element }) => (
          <Route key={path} path={path} element={element} />
        ))}
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
