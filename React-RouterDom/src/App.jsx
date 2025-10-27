import './styles/stylesGlobales.css';
import './styles/stylesReusables.css';
import Home from './pages/Home.jsx';
import {Routes, Route} from "react-router-dom";
import Pagina2 from "./pages/Pagina2.jsx"
import Login from "./pages/Login.jsx"
import Contacto from "./pages/Contacto.jsx"
import Registro from "./pages/Registro.jsx"
import BigLayout from "./pages/BigLayout.jsx"
import ProductDetail from './pages/ProductDetail.jsx';
import PrivateRoute from './pages/protected/PrivateRoute.jsx';
import Dashboard from './pages/Dashboard.jsx';

function App() {
  return (
    <div>
      <Routes>
        <Route path='/' element ={<BigLayout />}>
          <Route index path='/' element ={<Home />}/>
          <Route path='/otraPagina' element ={<Pagina2 />}/>
          <Route path='/login' element ={<Login />}/>
          <Route path='/registro' element ={<Registro />}/>
          <Route path='/contacto' element ={<Contacto />}/>
          <Route path='home/:productId' element={<ProductDetail/>} />
          <Route path='dashboard' element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
          />
        </Route>
      </Routes>
    </div>
  );
}

export default App
