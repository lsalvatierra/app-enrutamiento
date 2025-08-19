import { Link } from "react-router-dom"

export default function NavBar(){
    return (
        <nav style={{background: '#eee', padding: '10px'}}>
        <ul style={{display: 'flex', gap: '10px', listStyle: 'none'}}>
          <li><Link to="/">Inicio</Link></li>
          <li><Link to="/acerca">Acerca</Link></li>
          <li><Link to="/contacto">Contacto</Link></li>
          <li><Link to="/ubicanos">Ubicanos</Link></li>
        </ul>
      </nav>
    )
}