import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CountryDetails from './pages/CountryDetails';
import Header from './components/Header';

const App = () => {
  return(
    <>
      <Header />
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/country/:code' element={<CountryDetails />} />
      </Routes>
    </>
    
  );
}

export default App
