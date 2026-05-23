import { useState } from 'react'
import logoImg from './assets/logo.jpeg'
import feriaImg from './assets/feria.jpg'
import baqImg from './assets/baq.jpg'
import concImg from './assets/conc.jpg'

// Componente de navegación principal
function Navbar() {
  return (
    <nav style={{background:'#FF5333', padding:'10px 30px', display:'flex', justifyContent:'space-between', alignItems:'center'}}>
      <img src={logoImg} alt="EventPass" style={{height:'60px', borderRadius:'8px'}} />
      <div style={{display:'flex', gap:'25px'}}>
        <a href="#" style={{color:'white', textDecoration:'none', fontFamily:'Roboto, sans-serif'}}>Inicio</a>
        <a href="#" style={{color:'white', textDecoration:'none', fontFamily:'Roboto, sans-serif'}}>Eventos</a>
        <a href="#" style={{color:'white', textDecoration:'none', fontFamily:'Roboto, sans-serif'}}>Login</a>
        <a href="#" style={{color:'white', textDecoration:'none', fontFamily:'Roboto, sans-serif'}}>Dashboard</a>
      </div>
    </nav>
  )
}

// Componente tarjeta individual de evento
function EventoCard({nombre, fecha, lugar, imagen, onVerMas}) {
  return (
    <div style={{background:'white', borderRadius:'10px', padding:'20px', boxShadow:'0 2px 8px rgba(0,0,0,0.15)', width:'250px'}}>
      <img src={imagen} alt={nombre} style={{width:'100%', height:'120px', borderRadius:'8px', marginBottom:'10px', objectFit:'cover'}} />
      <h3 style={{margin:'0 0 5px', fontFamily:'Roboto, sans-serif', color:'#301111'}}>{nombre}</h3>
      <p style={{color:'gray', fontSize:'14px', margin:'3px 0', fontFamily:'Roboto, sans-serif'}}>📅 {fecha}</p>
      <p style={{color:'gray', fontSize:'14px', margin:'3px 0', fontFamily:'Roboto, sans-serif'}}>📍 {lugar}</p>
      <button onClick={() => onVerMas({nombre, fecha, lugar, imagen})} style={{marginTop:'10px', background:'#FF5333', color:'white', border:'none', padding:'10px 16px', borderRadius:'5px', cursor:'pointer', width:'100%', fontFamily:'Roboto, sans-serif', fontWeight:'bold'}}>Ver más</button>
    </div>
  )
}

// Componente listado de eventos disponibles
function ListaEventos({onVerMas}) {
  const eventos = [
    {nombre:'Festival Rock 2025', fecha:'15 Jun 2025', lugar:'Bogotá', imagen:concImg},
    {nombre:'Feria de Barranquilla', fecha:'22 Jun 2025', lugar:'Barranquilla', imagen:baqImg},
    {nombre:'Feria del Libro', fecha:'1 Jul 2025', lugar:'Medellín', imagen:feriaImg},
  ]
  return (
    <div style={{padding:'30px', background:'#fff'}}>
      <h2 style={{marginBottom:'20px', fontFamily:'Roboto, sans-serif', color:'#301111'}}>Eventos Disponibles</h2>
      <div style={{display:'flex', gap:'20px', flexWrap:'wrap'}}>
        {eventos.map((e, i) => <EventoCard key={i} {...e} onVerMas={onVerMas} />)}
      </div>
    </div>
  )
}

// Componente detalle de evento seleccionado
function DetalleEvento({evento, onVolver}) {
  if (!evento) return null
  return (
    <div style={{padding:'30px', background:'#f5f5f5', margin:'20px', borderRadius:'10px', maxWidth:'600px'}}>
      <button onClick={onVolver} style={{background:'#301111', color:'white', border:'none', padding:'8px 16px', borderRadius:'5px', cursor:'pointer', marginBottom:'15px', fontFamily:'Roboto, sans-serif'}}>← Volver</button>
      <img src={evento.imagen} alt={evento.nombre} style={{width:'100%', height:'200px', objectFit:'cover', borderRadius:'10px', marginBottom:'15px'}} />
      <h2 style={{color:'#FF5333', fontFamily:'Roboto, sans-serif'}}>{evento.nombre}</h2>
      <p style={{fontFamily:'Roboto, sans-serif'}}>📅 {evento.fecha}</p>
      <p style={{fontFamily:'Roboto, sans-serif'}}>📍 {evento.lugar}</p>
      <p style={{fontFamily:'Roboto, sans-serif', color:'gray'}}>Adquiere tu boleta y disfruta de este increíble evento. Cupos limitados.</p>
      <button style={{background:'#FF5333', color:'white', border:'none', padding:'12px 24px', borderRadius:'5px', cursor:'pointer', fontFamily:'Roboto, sans-serif', fontWeight:'bold', fontSize:'15px', marginTop:'10px'}}>Comprar Boleta</button>
    </div>
  )
}

// Componente login y registro de usuarios
function Login() {
  return (
    <div style={{background:'#f5f5f5', padding:'40px 30px', margin:'20px', borderRadius:'10px', maxWidth:'420px'}}>
      <h2 style={{marginBottom:'20px', color:'#FF5333', fontFamily:'Roboto, sans-serif'}}>🔐 Login / Registro</h2>
      <input placeholder="Correo electrónico" style={{width:'100%', padding:'10px', marginBottom:'10px', borderRadius:'5px', border:'2px solid #FF5333', boxSizing:'border-box', fontFamily:'Roboto, sans-serif'}} />
      <input placeholder="Contraseña" type="password" style={{width:'100%', padding:'10px', marginBottom:'10px', borderRadius:'5px', border:'2px solid #FF5333', boxSizing:'border-box', fontFamily:'Roboto, sans-serif'}} />
      <button style={{width:'100%', padding:'12px', background:'#FF5333', color:'white', border:'none', borderRadius:'5px', cursor:'pointer', fontFamily:'Roboto, sans-serif', fontWeight:'bold', fontSize:'15px', marginBottom:'8px'}}>Iniciar Sesión</button>
      <button style={{width:'100%', padding:'12px', background:'#301111', color:'white', border:'none', borderRadius:'5px', cursor:'pointer', fontFamily:'Roboto, sans-serif', fontWeight:'bold', fontSize:'15px'}}>Registrarse</button>
    </div>
  )
}

// Componente formulario de compra de boletas
function FormularioCompra() {
  return (
    <div style={{background:'#f5f5f5', padding:'40px 30px', margin:'20px', borderRadius:'10px', maxWidth:'420px'}}>
      <h2 style={{marginBottom:'20px', color:'#FF5333', fontFamily:'Roboto, sans-serif'}}>🎟️ Comprar Boleta</h2>
      <input placeholder="Nombre completo" style={{width:'100%', padding:'10px', marginBottom:'10px', borderRadius:'5px', border:'2px solid #FF5333', boxSizing:'border-box', fontFamily:'Roboto, sans-serif'}} />
      <input placeholder="Correo electrónico" style={{width:'100%', padding:'10px', marginBottom:'10px', borderRadius:'5px', border:'2px solid #FF5333', boxSizing:'border-box', fontFamily:'Roboto, sans-serif'}} />
      <input placeholder="Número de documento" style={{width:'100%', padding:'10px', marginBottom:'10px', borderRadius:'5px', border:'2px solid #FF5333', boxSizing:'border-box', fontFamily:'Roboto, sans-serif'}} />
      <select style={{width:'100%', padding:'10px', marginBottom:'10px', borderRadius:'5px', border:'2px solid #FF5333', boxSizing:'border-box', fontFamily:'Roboto, sans-serif'}}>
        <option>Selecciona un evento</option>
        <option>Festival Rock 2025</option>
        <option>Feria de Barranquilla</option>
        <option>Feria del Libro</option>
      </select>
      <input placeholder="Cantidad de boletas" type="number" min="1" style={{width:'100%', padding:'10px', marginBottom:'10px', borderRadius:'5px', border:'2px solid #FF5333', boxSizing:'border-box', fontFamily:'Roboto, sans-serif'}} />
      <button style={{width:'100%', padding:'12px', background:'#FF5333', color:'white', border:'none', borderRadius:'5px', cursor:'pointer', fontFamily:'Roboto, sans-serif', fontWeight:'bold', fontSize:'15px'}}>Confirmar Compra y Generar QR</button>
    </div>
  )
}

// Componente validador de código QR
function QRValidator() {
  return (
    <div style={{background:'#f5f5f5', padding:'40px 30px', margin:'20px', borderRadius:'10px', maxWidth:'420px'}}>
      <h2 style={{marginBottom:'20px', color:'#FF5333', fontFamily:'Roboto, sans-serif'}}>📷 Validador de QR</h2>
      <div style={{background:'#301111', borderRadius:'10px', padding:'30px', textAlign:'center', marginBottom:'20px'}}>
        <div style={{fontSize:'80px'}}>📱</div>
        <p style={{color:'white', fontFamily:'Roboto, sans-serif', margin:'10px 0'}}>Escanea el código QR aquí</p>
        <div style={{border:'3px dashed #FF5333', borderRadius:'10px', padding:'20px', marginTop:'10px'}}>
          <div style={{fontSize:'50px'}}>⬛</div>
        </div>
      </div>
      <p style={{color:'gray', fontFamily:'Roboto, sans-serif', textAlign:'center', marginBottom:'10px'}}>— o ingresa el código manualmente —</p>
      <input placeholder="Ingresa el código QR" style={{width:'100%', padding:'10px', marginBottom:'10px', borderRadius:'5px', border:'2px solid #FF5333', boxSizing:'border-box', fontFamily:'Roboto, sans-serif'}} />
      <button style={{width:'100%', padding:'12px', background:'#FF5333', color:'white', border:'none', borderRadius:'5px', cursor:'pointer', fontFamily:'Roboto, sans-serif', fontWeight:'bold', fontSize:'15px'}}>Validar Entrada</button>
    </div>
  )
}

// Componente dashboard del organizador
function DashboardOrganizador() {
  return (
    <div style={{padding:'30px', background:'#fff'}}>
      <h2 style={{marginBottom:'20px', fontFamily:'Roboto, sans-serif', color:'#301111'}}>📊 Dashboard Organizador</h2>
      <div style={{display:'flex', gap:'20px', flexWrap:'wrap', marginBottom:'30px'}}>
        <div style={{background:'#FF5333', borderRadius:'10px', padding:'20px', color:'white', minWidth:'150px', textAlign:'center'}}>
          <div style={{fontSize:'36px', fontWeight:'bold'}}>124</div>
          <div style={{fontFamily:'Roboto, sans-serif', fontSize:'14px'}}>Boletas Vendidas</div>
        </div>
        <div style={{background:'#301111', borderRadius:'10px', padding:'20px', color:'white', minWidth:'150px', textAlign:'center'}}>
          <div style={{fontSize:'36px', fontWeight:'bold'}}>3</div>
          <div style={{fontFamily:'Roboto, sans-serif', fontSize:'14px'}}>Eventos Activos</div>
        </div>
        <div style={{background:'#FF5333', borderRadius:'10px', padding:'20px', color:'white', minWidth:'150px', textAlign:'center'}}>
          <div style={{fontSize:'36px', fontWeight:'bold'}}>87</div>
          <div style={{fontFamily:'Roboto, sans-serif', fontSize:'14px'}}>Accesos Validados</div>
        </div>
        <div style={{background:'#301111', borderRadius:'10px', padding:'20px', color:'white', minWidth:'150px', textAlign:'center'}}>
          <div style={{fontSize:'36px', fontWeight:'bold'}}>$2.4M</div>
          <div style={{fontFamily:'Roboto, sans-serif', fontSize:'14px'}}>Ingresos</div>
        </div>
      </div>
      <table style={{width:'100%', borderCollapse:'collapse', fontFamily:'Roboto, sans-serif'}}>
        <thead>
          <tr style={{background:'#FF5333', color:'white'}}>
            <th style={{padding:'10px', textAlign:'left'}}>Evento</th>
            <th style={{padding:'10px', textAlign:'left'}}>Fecha</th>
            <th style={{padding:'10px', textAlign:'left'}}>Boletas</th>
            <th style={{padding:'10px', textAlign:'left'}}>Estado</th>
          </tr>
        </thead>
        <tbody>
          <tr style={{borderBottom:'1px solid #eee'}}>
            <td style={{padding:'10px'}}>Festival Rock 2025</td>
            <td style={{padding:'10px'}}>15 Jun 2025</td>
            <td style={{padding:'10px'}}>54</td>
            <td style={{padding:'10px'}}><span style={{background:'#e6f4ea', color:'green', padding:'3px 8px', borderRadius:'5px'}}>Activo</span></td>
          </tr>
          <tr style={{borderBottom:'1px solid #eee'}}>
            <td style={{padding:'10px'}}>Feria de Barranquilla</td>
            <td style={{padding:'10px'}}>22 Jun 2025</td>
            <td style={{padding:'10px'}}>38</td>
            <td style={{padding:'10px'}}><span style={{background:'#e6f4ea', color:'green', padding:'3px 8px', borderRadius:'5px'}}>Activo</span></td>
          </tr>
          <tr>
            <td style={{padding:'10px'}}>Feria del Libro</td>
            <td style={{padding:'10px'}}>1 Jul 2025</td>
            <td style={{padding:'10px'}}>32</td>
            <td style={{padding:'10px'}}><span style={{background:'#fff3e0', color:'orange', padding:'3px 8px', borderRadius:'5px'}}>Próximo</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}

// Pie de página
function Footer() {
  return (
    <footer style={{background:'#FF5333', color:'white', textAlign:'center', padding:'25px', marginTop:'40px'}}>
      <img src={logoImg} alt="EventPass" style={{height:'50px', borderRadius:'8px', marginBottom:'10px'}} />
      <p style={{fontFamily:'Roboto, sans-serif', margin:'5px 0', color:'white'}}>© 2025 EventPass — Todos los derechos reservados</p>
      <p style={{fontSize:'13px', color:'#ffccbb', fontFamily:'Roboto, sans-serif', margin:'5px 0'}}>Gestión de eventos | Compra de boletas | Validación QR</p>
    </footer>
  )
}

// Componente principal de la aplicación
function App() {
  const [eventoSeleccionado, setEventoSeleccionado] = useState(null)
  return (
    <div style={{fontFamily:'Roboto, sans-serif', background:'#ffffff', minHeight:'100vh'}}>
      <Navbar />
      {eventoSeleccionado ? (
        <DetalleEvento evento={eventoSeleccionado} onVolver={() => setEventoSeleccionado(null)} />
      ) : (
        <ListaEventos onVerMas={setEventoSeleccionado} />
      )}
      <Login />
      <FormularioCompra />
      <QRValidator />
      <DashboardOrganizador />
      <Footer />
    </div>
  )
}

export default App