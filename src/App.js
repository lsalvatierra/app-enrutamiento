import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Inicio from './pages/Inicio'
import AcercaDe from './pages/AcercaDe'
import Contacto from './pages/Contacto'
import Ubicanos from './pages/Ubicanos'
import NoEncontrado from './pages/NoEncontrado';
import NavBar from './components/NavBar';

function App() {
  return (
    <BrowserRouter>
      <NavBar></NavBar>
      <Routes>
        <Route path='/' element={<Inicio />}></Route>
        <Route path='/acerca' element={<AcercaDe />} />
        <Route path='/contacto' element={<Contacto />} />
        <Route path='/ubicanos' element={<Ubicanos />} />
        <Route path='*' element={<NoEncontrado />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
