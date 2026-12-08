import React, { useState, useMemo, useEffect } from "react";
import {
  Home, Compass, User, Building2, Search, Heart, ArrowLeft,
  Check, Download, MapPin, Clock, Globe, FileCheck, LogOut, PlusCircle, ShieldCheck, UserPlus, LogIn
} from "lucide-react";
import {
  CATEGORIAS_GENERALES,
  USUARIO_INICIAL,
  FUNDACIONES_INICIALES,
  SOLICITUDES_INICIALES,
  DONACIONES_INICIALES
} from "./data/fundFindData";
import { Logo, Avatar, Etiqueta, Aviso, FichaSolicitud } from "./components/Componentes";
import { descargarComprobantePDF } from "./utils/pdfGenerator";

// Cuentas iniciales con contraseña para poder iniciar sesión o crear nuevas
const DONADORES_SEED = [
  { ...USUARIO_INICIAL, clave: "12345678" },
  {
    idUsuario: 2,
    nombre: "Carlos",
    correo: "carlosserna@gmail.com",
    clave: "abcdef12",
    ubicacionTexto: "Zapopan, Jalisco",
    favoritos: []
  }
];

const FUNDACIONES_SEED = FUNDACIONES_INICIALES.map((f, idx) => ({
  ...f,
  claveAcceso: idx === 0 ? "12345678" : "fundacion123"
}));

export default function App() {
  // Persistencia en localStorage para conservar cuentas y registros creados
  const [donadores, setDonadores] = useState(() => {
    const saved = localStorage.getItem("ff_donadores");
    return saved ? JSON.parse(saved) : DONADORES_SEED;
  });
  const [fundaciones, setFundaciones] = useState(() => {
    const saved = localStorage.getItem("ff_fundaciones");
    return saved ? JSON.parse(saved) : FUNDACIONES_SEED;
  });
  const [solicitudes, setSolicitudes] = useState(() => {
    const saved = localStorage.getItem("ff_solicitudes");
    return saved ? JSON.parse(saved) : SOLICITUDES_INICIALES;
  });
  const [donaciones, setDonaciones] = useState(() => {
    const saved = localStorage.getItem("ff_donaciones");
    return saved ? JSON.parse(saved) : DONACIONES_INICIALES;
  });

  useEffect(() => { localStorage.setItem("ff_donadores", JSON.stringify(donadores)); }, [donadores]);
  useEffect(() => { localStorage.setItem("ff_fundaciones", JSON.stringify(fundaciones)); }, [fundaciones]);
  useEffect(() => { localStorage.setItem("ff_solicitudes", JSON.stringify(solicitudes)); }, [solicitudes]);
  useEffect(() => { localStorage.setItem("ff_donaciones", JSON.stringify(donaciones)); }, [donaciones]);

  // Sesión activa
  const [vista, setVista] = useState("INICIO"); // INICIO | EXPLORAR | DETALLE | DONAR | CONFIRMACION | PERFIL | FUNDACIONES | DETALLE_FUNDACION | AUTH | CREAR_SOLICITUD
  const [rol, setRol] = useState("donador"); // donador | fundacion | invitado
  const [usuarioId, setUsuarioId] = useState(1);
  const [fundacionSesionId, setFundacionSesionId] = useState(null);

  const usuario = useMemo(() => donadores.find((d) => d.idUsuario === usuarioId) || null, [donadores, usuarioId]);
  const fundacionSesion = useMemo(() => fundaciones.find((f) => f.idFundacion === fundacionSesionId) || null, [fundaciones, fundacionSesionId]);

  const [solicitudActiva, setSolicitudActiva] = useState(null);
  const [fundacionActiva, setFundacionActiva] = useState(null);
  const [ultimaDonacion, setUltimaDonacion] = useState(null);

  // Estados pantalla AUTH (Login / Registro Donador / Registro Fundación)
  const [modoAuth, setModoAuth] = useState("LOGIN"); // LOGIN | REG_DONADOR | REG_FUNDACION
  const [tipoLogin, setTipoLogin] = useState("donador"); // donador | fundacion
  const [loginCorreo, setLoginCorreo] = useState("");
  const [loginClave, setLoginClave] = useState("");
  const [errorAuth, setErrorAuth] = useState("");

  // Campos Registro Donador
  const [regNombre, setRegNombre] = useState("");
  const [regCorreo, setRegCorreo] = useState("");
  const [regClave, setRegClave] = useState("");
  const [regUbicacion, setRegUbicacion] = useState("Guadalajara, Jalisco");

  // Campos Registro Fundación
  const [regFunNombre, setRegFunNombre] = useState("");
  const [regFunRfc, setRegFunRfc] = useState("");
  const [regFunCorreo, setRegFunCorreo] = useState("");
  const [regFunClave, setRegFunClave] = useState("");
  const [regFunTel, setRegFunTel] = useState("");
  const [regFunDir, setRegFunDir] = useState("");
  const [regFunCat, setRegFunCat] = useState("Alimentos y despensas");
  const [regFunMision, setRegFunMision] = useState("");
  const [regFunHorario, setRegFunHorario] = useState("Lunes a Viernes · 9:00 AM - 5:00 PM");
  const [regFunWeb, setRegFunWeb] = useState("");

  // Filtros de Explorar
  const [busqueda, setBusqueda] = useState("");
  const [filtroUbicacion, setFiltroUbicacion] = useState("");
  const [filtroCategoria, setFiltroCategoria] = useState("");

  // Formulario de Donación
  const [catDonacion, setCatDonacion] = useState("Dinero");
  const [montoDinero, setMontoDinero] = useState("");
  const [cantidadEspecie, setCantidadEspecie] = useState("");
  const [nombreContacto, setNombreContacto] = useState(USUARIO_INICIAL.nombre);
  const [contacto, setContacto] = useState(USUARIO_INICIAL.correo);
  const [errorForm, setErrorForm] = useState("");

  // Formulario nueva solicitud (cuando entras como Fundación)
  const [nuevoTitulo, setNuevoTitulo] = useState("");
  const [nuevaDesc, setNuevaDesc] = useState("");
  const [nuevaCat, setNuevaCat] = useState("Alimentos y despensas");
  const [nuevaCant, setNuevaCant] = useState("");
  const [nuevaFecha, setNuevaFecha] = useState("2027-02-15");

  const getFundacion = (id) => fundaciones.find((f) => f.idFundacion === id);

  const resultados = useMemo(() => {
    return solicitudes.filter((s) => {
      const f = getFundacion(s.fundacionId);
      const matchTexto =
        !busqueda ||
        s.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
        f?.nombre.toLowerCase().includes(busqueda.toLowerCase());
      const matchUbic = !filtroUbicacion || s.ubicacion === filtroUbicacion;
      const matchCat = !filtroCategoria || s.tipoDonacion === filtroCategoria;
      return s.activa && matchTexto && matchUbic && matchCat;
    });
  }, [solicitudes, fundaciones, busqueda, filtroUbicacion, filtroCategoria]);

  const abrirAuth = (modo = "LOGIN") => {
    setModoAuth(modo);
    setErrorAuth("");
    setLoginCorreo("");
    setLoginClave("");
    setVista("AUTH");
  };

  // Lógica de Inicio de Sesión (Donador o Fundación)
  const handleLogin = (e) => {
    e.preventDefault();
    const correoLimpio = loginCorreo.trim().toLowerCase();
    if (!correoLimpio || !loginClave) {
      setErrorAuth("Ingresa tu correo y contraseña.");
      return;
    }

    if (tipoLogin === "donador") {
      const encontrado = donadores.find(
        (d) => d.correo.toLowerCase() === correoLimpio && d.clave === loginClave
      );
      if (!encontrado) {
        setErrorAuth("Correo o contraseña incorrectos para cuenta de donador.");
        return;
      }
      setRol("donador");
      setUsuarioId(encontrado.idUsuario);
      setFundacionSesionId(null);
      setNombreContacto(encontrado.nombre);
      setContacto(encontrado.correo);
      setVista("INICIO");
    } else {
      const encontrada = fundaciones.find(
        (f) =>
          f.correoContacto.toLowerCase() === correoLimpio &&
          (f.claveAcceso === loginClave || f.rfc.toLowerCase() === loginClave.toLowerCase())
      );
      if (!encontrada) {
        setErrorAuth("Correo o contraseña/RFC incorrectos para fundación.");
        return;
      }
      setRol("fundacion");
      setFundacionSesionId(encontrada.idFundacion);
      setUsuarioId(null);
      setVista("INICIO");
    }
  };

  // Lógica de Registro de Donador (idéntica a FundFindSistema.registrarUsuario)
  const handleRegistrarDonador = (e) => {
    e.preventDefault();
    if (!regNombre.trim() || !regUbicacion.trim()) {
      setErrorAuth("Completa tu nombre y ubicación.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(regCorreo.trim())) {
      setErrorAuth("Introduce un correo electrónico válido.");
      return;
    }
    if (regClave.length < 8) {
      setErrorAuth("La contraseña debe tener al menos 8 caracteres.");
      return;
    }
    const correoLower = regCorreo.trim().toLowerCase();
    if (donadores.some((d) => d.correo.toLowerCase() === correoLower)) {
      setErrorAuth("Este correo ya está registrado como donador.");
      return;
    }
    if (fundaciones.some((f) => f.correoContacto.toLowerCase() === correoLower)) {
      setErrorAuth("Este correo ya pertenece a una fundación.");
      return;
    }

    const nuevoId = (donadores.reduce((max, d) => Math.max(max, d.idUsuario), 0)) + 1;
    const nuevoDonador = {
      idUsuario: nuevoId,
      nombre: regNombre.trim(),
      correo: regCorreo.trim(),
      clave: regClave,
      ubicacionTexto: regUbicacion.trim(),
      favoritos: []
    };

    setDonadores((prev) => [...prev, nuevoDonador]);
    setRol("donador");
    setUsuarioId(nuevoId);
    setFundacionSesionId(null);
    setNombreContacto(nuevoDonador.nombre);
    setContacto(nuevoDonador.correo);
    setRegNombre("");
    setRegCorreo("");
    setRegClave("");
    setErrorAuth("");
    setVista("INICIO");
  };

  // Lógica de Registro de Fundación (idéntica a FundFindSistema.registrarFundacion)
  const handleRegistrarFundacion = (e) => {
    e.preventDefault();
    if (!regFunNombre.trim() || !regFunDir.trim() || !regFunCat.trim()) {
      setErrorAuth("Completa el nombre, dirección y categoría de la fundación.");
      return;
    }
    const rfcLimpio = regFunRfc.trim().toUpperCase();
    if (rfcLimpio.length < 12 || rfcLimpio.length > 13) {
      setErrorAuth("Introduce un RFC válido (12 o 13 caracteres).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(regFunCorreo.trim())) {
      setErrorAuth("Introduce un correo electrónico válido.");
      return;
    }
    if (regFunClave.length < 8) {
      setErrorAuth("La contraseña debe tener al menos 8 caracteres.");
      return;
    }
    if (regFunTel.replace(/\D/g, "").length < 7) {
      setErrorAuth("Introduce un teléfono válido de al menos 7 dígitos.");
      return;
    }
    const correoLower = regFunCorreo.trim().toLowerCase();
    if (fundaciones.some((f) => f.correoContacto.toLowerCase() === correoLower)) {
      setErrorAuth("Este correo ya está registrado por otra fundación.");
      return;
    }
    if (donadores.some((d) => d.correo.toLowerCase() === correoLower)) {
      setErrorAuth("Este correo ya está en uso por un donador.");
      return;
    }

    const nuevoId = (fundaciones.reduce((max, f) => Math.max(max, f.idFundacion), 0)) + 1;
    const nuevaFundacion = {
      idFundacion: nuevoId,
      nombre: regFunNombre.trim(),
      rfc: rfcLimpio,
      direccion: regFunDir.trim(),
      categoria: regFunCat,
      correoContacto: regFunCorreo.trim(),
      claveAcceso: regFunClave,
      telefonoContacto: regFunTel.trim(),
      documentacionLegal: "Acta constitutiva y constancia RFC verificadas",
      isVerificado: true,
      latitud: 20.6736 + fundaciones.length * 0.012,
      longitud: -103.344 - fundaciones.length * 0.010,
      descripcionMision:
        regFunMision.trim() ||
        `Organización comprometida con el bienestar comunitario en ${regFunDir.trim()}.`,
      horarioAtencion: regFunHorario.trim() || "Lunes a Viernes · 9:00 AM - 5:00 PM",
      sitioWeb: regFunWeb.trim() || "www.fundfind.org.mx"
    };

    setFundaciones((prev) => [...prev, nuevaFundacion]);
    setRol("fundacion");
    setFundacionSesionId(nuevoId);
    setUsuarioId(null);
    setRegFunNombre("");
    setRegFunRfc("");
    setRegFunCorreo("");
    setRegFunClave("");
    setRegFunTel("");
    setRegFunDir("");
    setRegFunMision("");
    setErrorAuth("");
    setVista("INICIO");
  };

  const cerrarSesion = () => {
    setRol("invitado");
    setUsuarioId(null);
    setFundacionSesionId(null);
    abrirAuth("LOGIN");
  };

  const abrirDetalle = (s) => {
    setSolicitudActiva(s);
    setCatDonacion(s.tipoDonacion || "Dinero");
    setErrorForm("");
    setVista("DETALLE");
  };

  const abrirFundacion = (f) => {
    setFundacionActiva(f);
    setVista("DETALLE_FUNDACION");
  };

  const toggleFavorito = (idSolicitud) => {
    if (!usuario) {
      abrirAuth("LOGIN");
      return;
    }
    setDonadores((prev) =>
      prev.map((d) => {
        if (d.idUsuario !== usuario.idUsuario) return d;
        const existe = d.favoritos.includes(idSolicitud);
        return {
          ...d,
          favoritos: existe
            ? d.favoritos.filter((id) => id !== idSolicitud)
            : [...d.favoritos, idSolicitud]
        };
      })
    );
  };

  const confirmarDonacion = (e) => {
    e.preventDefault();
    const esDinero = catDonacion === "Dinero";
    if (esDinero && (!montoDinero || Number(montoDinero) <= 0)) {
      setErrorForm("Ingresa un monto económico mayor a $0 MXN.");
      return;
    }
    if (!esDinero && !cantidadEspecie.trim()) {
      setErrorForm("Describe la cantidad o artículos que deseas donar.");
      return;
    }
    if (!nombreContacto.trim() || !contacto.trim()) {
      setErrorForm("Completa tu nombre y correo o teléfono de contacto.");
      return;
    }

    const nueva = {
      idDonacion: donaciones.length + 1,
      comprobante: `FF-2026-000${donaciones.length + 1}`,
      fecha: new Date().toISOString().split("T")[0],
      tipoDonativo: catDonacion,
      cantidadDescripcion: esDinero ? `$${Number(montoDinero).toFixed(2)} MXN` : cantidadEspecie.trim(),
      nombreContacto: nombreContacto.trim(),
      contacto: contacto.trim(),
      estado: "INTENCIONREGISTRADA",
      solicitudId: solicitudActiva.idSolicitud,
      usuarioId: usuario?.idUsuario || null
    };

    setDonaciones((prev) => [nueva, ...prev]);
    setUltimaDonacion(nueva);
    setMontoDinero("");
    setCantidadEspecie("");
    setErrorForm("");
    setVista("CONFIRMACION");
  };

  const crearSolicitud = (e) => {
    e.preventDefault();
    if (!nuevoTitulo.trim() || !nuevaDesc.trim() || !nuevaCant.trim()) {
      setErrorForm("Completa el título, descripción y cantidad requerida.");
      return;
    }
    const nueva = {
      idSolicitud: Date.now(),
      titulo: nuevoTitulo.trim(),
      descripcion: nuevaDesc.trim(),
      tipoDonacion: nuevaCat,
      cantidad: nuevaCant.trim(),
      fechaLimite: nuevaFecha,
      ubicacion: fundacionSesion.direccion.toLowerCase().includes("zapopan")
        ? "Zapopan, Jalisco"
        : "Guadalajara, Jalisco",
      urgente: true,
      activa: true,
      fundacionId: fundacionSesion.idFundacion
    };
    setSolicitudes((prev) => [nueva, ...prev]);
    setNuevoTitulo("");
    setNuevaDesc("");
    setNuevaCant("");
    setErrorForm("");
    setVista("INICIO");
  };

  const cambiarEstadoDonacion = (idDonacion, nuevoEstado) => {
    setDonaciones((prev) =>
      prev.map((d) => (d.idDonacion === idDonacion ? { ...d, estado: nuevoEstado } : d))
    );
  };

  const nombreActual = rol === "fundacion" ? fundacionSesion?.nombre : usuario?.nombre || "Invitado";
  const proximasACerrar = solicitudes.filter((s) => s.urgente).length;

  return (
    <div className="min-h-screen w-full bg-fondo text-bosque flex flex-col">
      {/* HEADER SUPERIOR ANCHO COMPLETO */}
      <header className="w-full bg-bosque text-white px-6 py-4 sticky top-0 z-20 shadow-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <div onClick={() => setVista("INICIO")} className="cursor-pointer">
            <Logo claro />
          </div>

          <div className="hidden md:flex items-center gap-6 text-sm">
            {[
              { id: "INICIO", label: "Inicio" },
              { id: "EXPLORAR", label: "Explorar" },
              { id: "FUNDACIONES", label: "Fundaciones" },
              { id: "PERFIL", label: rol === "fundacion" ? "Panel Fundación" : "Mi Perfil" }
            ].map(({ id, label }) => (
              <button
                key={id}
                onClick={() => setVista(id)}
                className={`cursor-pointer transition ${
                  vista === id ? "text-verde font-bold" : "text-white/80 hover:text-white"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            {rol === "invitado" ? (
              <button
                onClick={() => abrirAuth("LOGIN")}
                className="text-xs bg-verde text-bosque hover:bg-verde/90 font-semibold px-3.5 py-1.5 rounded-full transition cursor-pointer"
              >
                Iniciar sesión / Crear cuenta
              </button>
            ) : (
              <>
                <button
                  onClick={() => setVista("PERFIL")}
                  className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-full transition cursor-pointer"
                >
                  <Avatar nombre={nombreActual} />
                  <span className="text-xs font-medium hidden sm:inline max-w-[140px] truncate">{nombreActual}</span>
                </button>
                <button
                  onClick={cerrarSesion}
                  title="Cerrar sesión"
                  className="flex items-center gap-1.5 text-xs bg-white/10 hover:bg-terracota text-white px-3 py-1.5 rounded-full transition cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Salir</span>
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* CONTENIDO PRINCIPAL */}
      <main className="flex-1 w-full max-w-6xl mx-auto p-6 pb-24 space-y-6">
        {/* PANTALLA AUTH: LOGIN + REGISTRO DONADOR + REGISTRO FUNDACIÓN */}
        {vista === "AUTH" && (
          <div className="max-w-xl mx-auto bg-white p-6 md:p-8 rounded-2xl border border-borde shadow-sm space-y-5">
            {/* Pestañas principales */}
            <div className="grid grid-cols-3 gap-1.5 bg-fondo p-1.5 rounded-xl border border-borde">
              <button
                type="button"
                onClick={() => { setModoAuth("LOGIN"); setErrorAuth(""); }}
                className={`py-2 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition ${
                  modoAuth === "LOGIN" ? "bg-bosque text-white" : "text-gris hover:text-bosque"
                }`}
              >
                <LogIn className="w-3.5 h-3.5" /> Iniciar sesión
              </button>
              <button
                type="button"
                onClick={() => { setModoAuth("REG_DONADOR"); setErrorAuth(""); }}
                className={`py-2 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition ${
                  modoAuth === "REG_DONADOR" ? "bg-bosque text-white" : "text-gris hover:text-bosque"
                }`}
              >
                <UserPlus className="w-3.5 h-3.5" /> Soy Donador
              </button>
              <button
                type="button"
                onClick={() => { setModoAuth("REG_FUNDACION"); setErrorAuth(""); }}
                className={`py-2 px-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition ${
                  modoAuth === "REG_FUNDACION" ? "bg-bosque text-white" : "text-gris hover:text-bosque"
                }`}
              >
                <Building2 className="w-3.5 h-3.5" /> Soy Fundación
              </button>
            </div>

            {errorAuth && <Aviso text={errorAuth} error />}

            {/* FORMULARIO 1: INICIAR SESIÓN */}
            {modoAuth === "LOGIN" && (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <h1 className="text-xl font-bold text-bosque">Bienvenido de nuevo a FundFind</h1>
                  <p className="text-xs text-gris">Ingresa con tu cuenta de donador o de fundación.</p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setTipoLogin("donador")}
                    className={`py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                      tipoLogin === "donador"
                        ? "bg-menta border-verde-accion text-bosque"
                        : "bg-white border-borde text-gris"
                    }`}
                  >
                    Cuenta Donador
                  </button>
                  <button
                    type="button"
                    onClick={() => setTipoLogin("fundacion")}
                    className={`py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                      tipoLogin === "fundacion"
                        ? "bg-menta border-verde-accion text-bosque"
                        : "bg-white border-borde text-gris"
                    }`}
                  >
                    Cuenta Fundación
                  </button>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium">
                    {tipoLogin === "donador" ? "Correo electrónico" : "Correo de contacto de la fundación"}
                  </label>
                  <input
                    type="email"
                    value={loginCorreo}
                    onChange={(e) => setLoginCorreo(e.target.value)}
                    placeholder={tipoLogin === "donador" ? "tu@correo.com" : "contacto@tufundacion.org"}
                    className="w-full bg-fondo/50 border border-borde rounded-xl px-3 py-2.5 text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium">
                    {tipoLogin === "donador" ? "Contraseña" : "Contraseña o RFC"}
                  </label>
                  <input
                    type="password"
                    value={loginClave}
                    onChange={(e) => setLoginClave(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-fondo/50 border border-borde rounded-xl px-3 py-2.5 text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-verde-accion hover:bg-bosque text-white font-semibold text-sm cursor-pointer transition"
                >
                  Entrar
                </button>

                <div className="text-center pt-2 border-t border-borde/60 space-y-2">
                  <p className="text-[11px] text-gris">
                    ¿Aún no tienes cuenta?{" "}
                    <button
                      type="button"
                      onClick={() => setModoAuth("REG_DONADOR")}
                      className="text-verde-accion font-bold hover:underline cursor-pointer"
                    >
                      Regístrate como Donador
                    </button>{" "}
                    o{" "}
                    <button
                      type="button"
                      onClick={() => setModoAuth("REG_FUNDACION")}
                      className="text-verde-accion font-bold hover:underline cursor-pointer"
                    >
                      Registra tu Fundación
                    </button>
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setRol("invitado");
                      setUsuarioId(null);
                      setFundacionSesionId(null);
                      setVista("INICIO");
                    }}
                    className="text-xs text-gris hover:text-bosque underline cursor-pointer"
                  >
                    Continuar explorando como invitado
                  </button>
                </div>
              </form>
            )}

            {/* FORMULARIO 2: CREAR CUENTA DE DONADOR */}
            {modoAuth === "REG_DONADOR" && (
              <form onSubmit={handleRegistrarDonador} className="space-y-3.5">
                <div>
                  <h1 className="text-xl font-bold text-bosque">Crea tu perfil de Donador</h1>
                  <p className="text-xs text-gris">Apoya causas verificadas en Jalisco y genera comprobantes oficiales en PDF.</p>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium">Nombre completo *</label>
                  <input
                    type="text"
                    value={regNombre}
                    onChange={(e) => setRegNombre(e.target.value)}
                    placeholder="Ej. Camila González"
                    className="w-full bg-fondo/50 border border-borde rounded-xl px-3 py-2.5 text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium">Correo electrónico *</label>
                  <input
                    type="email"
                    value={regCorreo}
                    onChange={(e) => setRegCorreo(e.target.value)}
                    placeholder="nombre@correo.com"
                    className="w-full bg-fondo/50 border border-borde rounded-xl px-3 py-2.5 text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium">Ciudad / Municipio *</label>
                  <input
                    type="text"
                    value={regUbicacion}
                    onChange={(e) => setRegUbicacion(e.target.value)}
                    placeholder="Guadalajara, Jalisco"
                    className="w-full bg-fondo/50 border border-borde rounded-xl px-3 py-2.5 text-sm"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium">Contraseña (mínimo 8 caracteres) *</label>
                  <input
                    type="password"
                    value={regClave}
                    onChange={(e) => setRegClave(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-fondo/50 border border-borde rounded-xl px-3 py-2.5 text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-verde-accion hover:bg-bosque text-white font-semibold text-sm cursor-pointer transition"
                >
                  Crear mi cuenta de donador
                </button>
              </form>
            )}

            {/* FORMULARIO 3: CREAR PERFIL DE FUNDACIÓN */}
            {modoAuth === "REG_FUNDACION" && (
              <form onSubmit={handleRegistrarFundacion} className="space-y-3">
                <div>
                  <h1 className="text-xl font-bold text-bosque">Registra tu Fundación</h1>
                  <p className="text-xs text-gris">Publica solicitudes de apoyo y recibe donaciones monetarias, en especie o voluntariado.</p>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-medium">Nombre de la organización *</label>
                    <input
                      type="text"
                      value={regFunNombre}
                      onChange={(e) => setRegFunNombre(e.target.value)}
                      placeholder="Ej. Fundación Manos de Jalisco"
                      className="w-full bg-fondo/50 border border-borde rounded-xl px-3 py-2 text-sm"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium">RFC (12 o 13 caracteres) *</label>
                    <input
                      type="text"
                      maxLength={13}
                      value={regFunRfc}
                      onChange={(e) => setRegFunRfc(e.target.value.toUpperCase())}
                      placeholder="FMJ260101ABC"
                      className="w-full bg-fondo/50 border border-borde rounded-xl px-3 py-2 text-sm uppercase"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-medium">Correo institucional *</label>
                    <input
                      type="email"
                      value={regFunCorreo}
                      onChange={(e) => setRegFunCorreo(e.target.value)}
                      placeholder="contacto@fundacion.org"
                      className="w-full bg-fondo/50 border border-borde rounded-xl px-3 py-2 text-sm"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium">Teléfono de contacto *</label>
                    <input
                      type="tel"
                      value={regFunTel}
                      onChange={(e) => setRegFunTel(e.target.value)}
                      placeholder="3331234567"
                      className="w-full bg-fondo/50 border border-borde rounded-xl px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-medium">Causa principal *</label>
                    <select
                      value={regFunCat}
                      onChange={(e) => setRegFunCat(e.target.value)}
                      className="w-full bg-fondo/50 border border-borde rounded-xl px-3 py-2 text-sm"
                    >
                      {CATEGORIAS_GENERALES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium">Contraseña (mín. 8 caracteres) *</label>
                    <input
                      type="password"
                      value={regFunClave}
                      onChange={(e) => setRegFunClave(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-fondo/50 border border-borde rounded-xl px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium">Dirección completa *</label>
                  <input
                    type="text"
                    value={regFunDir}
                    onChange={(e) => setRegFunDir(e.target.value)}
                    placeholder="Calle, Colonia, Guadalajara / Zapopan, JAL"
                    className="w-full bg-fondo/50 border border-borde rounded-xl px-3 py-2 text-sm"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-xs font-medium">Horario de atención</label>
                    <input
                      type="text"
                      value={regFunHorario}
                      onChange={(e) => setRegFunHorario(e.target.value)}
                      className="w-full bg-fondo/50 border border-borde rounded-xl px-3 py-2 text-sm"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium">Sitio web o red social</label>
                    <input
                      type="text"
                      value={regFunWeb}
                      onChange={(e) => setRegFunWeb(e.target.value)}
                      placeholder="www.tufundacion.org.mx"
                      className="w-full bg-fondo/50 border border-borde rounded-xl px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium">Misión de la fundación</label>
                  <textarea
                    rows={2}
                    value={regFunMision}
                    onChange={(e) => setRegFunMision(e.target.value)}
                    placeholder="Describe brevemente el impacto social de tu organización..."
                    className="w-full bg-fondo/50 border border-borde rounded-xl px-3 py-2 text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-bosque hover:bg-verde-accion text-white font-semibold text-sm cursor-pointer transition"
                >
                  Registrar fundación y entrar
                </button>
              </form>
            )}
          </div>
        )}

        {/* VISTA 1: INICIO */}
        {vista === "INICIO" && (
          <>
            {rol === "fundacion" && fundacionSesion && (
              <div className="bg-menta border border-verde-accion/30 p-4 rounded-2xl flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold text-bosque">Panel activo: {fundacionSesion.nombre} (RFC: {fundacionSesion.rfc})</p>
                  <p className="text-xs text-verde-suave">Publica nuevas solicitudes de apoyo o confirma entregas desde tu panel.</p>
                </div>
                <button
                  onClick={() => {
                    setErrorForm("");
                    setVista("CREAR_SOLICITUD");
                  }}
                  className="flex items-center gap-1.5 bg-verde-accion text-white px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
                >
                  <PlusCircle className="w-4 h-4" /> Publicar solicitud
                </button>
              </div>
            )}

            <div className="grid md:grid-cols-3 gap-4 items-center">
              <div className="md:col-span-2 space-y-3">
                <h1 className="text-2xl md:text-3xl font-bold text-bosque">Encuentra una forma de ayudar en Jalisco</h1>
                <div className="relative">
                  <Search className="w-4 h-4 text-verde-suave absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && setVista("EXPLORAR")}
                    placeholder="Buscar fundaciones o solicitudes en Guadalajara y Zapopan..."
                    className="w-full pl-10 pr-4 py-2.5 bg-white rounded-xl border border-borde text-sm focus:outline-none focus:border-bosque"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-bosque text-white p-4 rounded-2xl">
                  <p className="text-2xl font-bold text-verde">{solicitudes.length}</p>
                  <p className="text-xs text-white/90 mt-1">Solicitudes activas</p>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-borde/60">
                  <p className="text-2xl font-bold text-bosque">{proximasACerrar}</p>
                  <p className="text-xs text-gris mt-1">Urgentes esta semana</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <h2 className="font-bold text-lg">Solicitudes de donación</h2>
              <button
                onClick={() => setVista("EXPLORAR")}
                className="text-xs font-semibold text-verde-accion hover:underline cursor-pointer"
              >
                Ver todas ({solicitudes.length})
              </button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {resultados.map((s) => (
                <FichaSolicitud
                  key={s.idSolicitud}
                  solicitud={s}
                  fundacion={getFundacion(s.fundacionId)}
                  onVerDetalle={abrirDetalle}
                />
              ))}
            </div>
          </>
        )}

        {/* VISTA 2: EXPLORAR */}
        {vista === "EXPLORAR" && (
          <>
            <h1 className="text-2xl font-bold text-verde-accion">Explorar solicitudes</h1>

            <div className="grid md:grid-cols-3 gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-verde-suave absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                  placeholder="Buscar por título o fundación..."
                  className="w-full pl-10 pr-4 py-2.5 bg-white rounded-xl border border-borde text-sm focus:outline-none focus:border-bosque"
                />
              </div>

              <select
                value={filtroUbicacion}
                onChange={(e) => setFiltroUbicacion(e.target.value)}
                className="bg-white border border-borde rounded-xl px-3 py-2.5 text-sm text-bosque"
              >
                <option value="">Todas las ubicaciones</option>
                <option value="Guadalajara, Jalisco">Guadalajara, Jalisco</option>
                <option value="Zapopan, Jalisco">Zapopan, Jalisco</option>
              </select>

              <select
                value={filtroCategoria}
                onChange={(e) => setFiltroCategoria(e.target.value)}
                className="bg-white border border-borde rounded-xl px-3 py-2.5 text-sm text-bosque"
              >
                <option value="">Todas las categorías</option>
                {CATEGORIAS_GENERALES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <p className="text-xs text-gris">{resultados.length} solicitudes encontradas</p>

            {resultados.length === 0 ? (
              <div className="text-center py-12 space-y-3 bg-white rounded-2xl border border-borde">
                <p className="font-bold text-bosque">No encontramos solicitudes con esos filtros</p>
                <button
                  onClick={() => {
                    setBusqueda("");
                    setFiltroUbicacion("");
                    setFiltroCategoria("");
                  }}
                  className="px-4 py-2 bg-verde-accion text-white rounded-xl text-xs font-semibold cursor-pointer"
                >
                  Limpiar filtros
                </button>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {resultados.map((s) => (
                  <FichaSolicitud
                    key={s.idSolicitud}
                    solicitud={s}
                    fundacion={getFundacion(s.fundacionId)}
                    onVerDetalle={abrirDetalle}
                  />
                ))}
              </div>
            )}
          </>
        )}

        {/* VISTA 3: DETALLE DE SOLICITUD + MAPA */}
        {vista === "DETALLE" && solicitudActiva && (() => {
          const f = getFundacion(solicitudActiva.fundacionId);
          const esFav = usuario?.favoritos?.includes(solicitudActiva.idSolicitud);
          return (
            <div className="max-w-3xl mx-auto space-y-4">
              <button
                onClick={() => setVista("EXPLORAR")}
                className="flex items-center gap-1.5 text-xs font-semibold text-verde-accion cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> Volver
              </button>

              <div
                onClick={() => f && abrirFundacion(f)}
                className="bg-white p-4 rounded-2xl border border-borde/60 flex items-center gap-3 cursor-pointer hover:border-verde-accion transition"
              >
                <Avatar nombre={f?.nombre} oscuro />
                <div className="flex-1">
                  <p className="font-bold text-sm hover:underline">{f?.nombre}</p>
                  <p className="text-[11px] text-gris">Organización verificada · {f?.rfc} (Clic para ver perfil y solicitudes)</p>
                </div>
                {rol !== "fundacion" && (
                  <button
                    onClick={(ev) => {
                      ev.stopPropagation();
                      toggleFavorito(solicitudActiva.idSolicitud);
                    }}
                    className="p-2 rounded-full hover:bg-menta cursor-pointer"
                    title="Guardar en favoritos"
                  >
                    <Heart
                      className={`w-5 h-5 ${esFav ? "fill-verde-accion text-verde-accion" : "text-verde-suave"}`}
                    />
                  </button>
                )}
              </div>

              <h1 className="text-2xl font-bold text-bosque">{solicitudActiva.titulo}</h1>
              <p className="text-sm text-gris leading-relaxed">{solicitudActiva.descripcion}</p>

              <div className="bg-white p-4 rounded-2xl border border-borde/60 space-y-2.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-gris">Categoría</span>
                  <span className="font-semibold">{solicitudActiva.tipoDonacion}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gris">Cantidad solicitada</span>
                  <span className="font-semibold">{solicitudActiva.cantidad}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gris">Fecha límite</span>
                  <span className="font-semibold">{solicitudActiva.fechaLimite}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-gris">Ubicación</span>
                  <span className="font-semibold text-right">{f?.direccion}</span>
                </div>
              </div>

              {f && (
                <div className="rounded-2xl overflow-hidden border border-borde h-52">
                  <iframe
                    title="Ubicación de la fundación"
                    width="100%"
                    height="100%"
                    loading="lazy"
                    src={`https://www.openstreetmap.org/export/embed.html?bbox=${f.longitud - 0.01}%2C${f.latitud - 0.01}%2C${f.longitud + 0.01}%2C${f.latitud + 0.01}&layer=mapnik&marker=${f.latitud}%2C${f.longitud}`}
                  />
                </div>
              )}

              <Aviso
                text="En esta fase se registra tu intención de apoyo y se genera tu comprobante oficial en PDF."
                error
              />

              {rol !== "fundacion" && (
                <button
                  onClick={() => (usuario ? setVista("DONAR") : abrirAuth("LOGIN"))}
                  className="w-full py-3 rounded-xl bg-verde-accion hover:bg-bosque text-white font-semibold text-sm transition cursor-pointer"
                >
                  {usuario ? "Quiero ayudar" : "Inicia sesión o regístrate como donador para ayudar"}
                </button>
              )}
            </div>
          );
        })()}

        {/* VISTA 4: FORMULARIO DONAR */}
        {vista === "DONAR" && solicitudActiva && (
          <form onSubmit={confirmarDonacion} className="max-w-2xl mx-auto space-y-4">
            <button
              type="button"
              onClick={() => setVista("DETALLE")}
              className="flex items-center gap-1.5 text-xs font-semibold text-verde-accion cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" /> Volver al detalle
            </button>

            <h1 className="text-xl font-bold">Registra tu intención de ayuda</h1>
            <p className="text-xs text-gris">Para: {solicitudActiva.titulo}</p>

            {errorForm && <Aviso text={errorForm} error />}

            <div className="space-y-1">
              <label className="text-xs font-medium">Categoría de apoyo</label>
              <select
                value={catDonacion}
                onChange={(e) => setCatDonacion(e.target.value)}
                className="w-full bg-white border border-borde rounded-xl px-3 py-2.5 text-sm"
              >
                {CATEGORIAS_GENERALES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {catDonacion === "Dinero" ? (
              <div className="space-y-1">
                <label className="text-xs font-medium">Monto a donar (MXN)</label>
                <input
                  type="number"
                  step="0.01"
                  value={montoDinero}
                  onChange={(e) => setMontoDinero(e.target.value)}
                  placeholder="Ej. 250.00"
                  className="w-full bg-white border border-borde rounded-xl px-3 py-2.5 text-sm"
                />
              </div>
            ) : (
              <div className="space-y-1">
                <label className="text-xs font-medium">Cantidad o descripción</label>
                <input
                  type="text"
                  value={cantidadEspecie}
                  onChange={(e) => setCantidadEspecie(e.target.value)}
                  placeholder="Ej. 10 kg de arroz y lentejas"
                  className="w-full bg-white border border-borde rounded-xl px-3 py-2.5 text-sm"
                />
              </div>
            )}

            <div className="space-y-1">
              <label className="text-xs font-medium">Nombre de contacto</label>
              <input
                type="text"
                value={nombreContacto}
                onChange={(e) => setNombreContacto(e.target.value)}
                className="w-full bg-white border border-borde rounded-xl px-3 py-2.5 text-sm"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium">Correo o teléfono</label>
              <input
                type="text"
                value={contacto}
                onChange={(e) => setContacto(e.target.value)}
                className="w-full bg-white border border-borde rounded-xl px-3 py-2.5 text-sm"
              />
            </div>

            <Aviso text="Al confirmar podrás descargar tu comprobante oficial en PDF." error />

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-verde-accion hover:bg-bosque text-white font-semibold text-sm transition cursor-pointer"
            >
              Confirmar intención
            </button>
          </form>
        )}

        {/* VISTA 5: CONFIRMACIÓN + DESCARGA PDF */}
        {vista === "CONFIRMACION" && ultimaDonacion && (() => {
          const sol = solicitudes.find((s) => s.idSolicitud === ultimaDonacion.solicitudId);
          const fun = getFundacion(sol?.fundacionId);
          return (
            <div className="max-w-xl mx-auto text-center space-y-4 py-4">
              <div className="w-20 h-20 rounded-full bg-verde mx-auto flex items-center justify-center">
                <Check className="w-10 h-10 text-bosque" strokeWidth={2.5} />
              </div>

              <h1 className="text-2xl font-bold text-bosque">¡Gracias por ayudar!</h1>
              <p className="text-xs text-gris max-w-md mx-auto">
                Registramos tu intención de apoyo. La fundación se pondrá en contacto contigo para coordinar la entrega.
              </p>

              <div className="bg-white p-4 rounded-2xl border border-borde/60 text-left space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-gris">Folio</span>
                  <span className="font-bold">{ultimaDonacion.comprobante}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gris">Fundación</span>
                  <span className="font-semibold">{fun?.nombre}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gris">Solicitud</span>
                  <span className="font-semibold">{sol?.titulo}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gris">Aportación</span>
                  <span className="font-semibold">{ultimaDonacion.cantidadDescripcion}</span>
                </div>
              </div>

              <button
                onClick={() => descargarComprobantePDF(ultimaDonacion, sol, fun)}
                className="w-full py-3 rounded-xl bg-verde-accion hover:bg-bosque text-white font-semibold text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" /> Descargar comprobante en PDF
              </button>

              <button
                onClick={() => setVista("INICIO")}
                className="w-full py-2.5 rounded-xl bg-white border border-verde-accion text-verde-accion font-semibold text-sm cursor-pointer"
              >
                Volver al inicio
              </button>
            </div>
          );
        })()}

        {/* VISTA 6: FUNDACIONES VERIFICADAS */}
        {vista === "FUNDACIONES" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h1 className="text-2xl font-bold text-bosque">Fundaciones verificadas</h1>
                <p className="text-xs text-gris">Selecciona una organización para conocer su misión y ver sus solicitudes activas.</p>
              </div>
              <button
                onClick={() => abrirAuth("REG_FUNDACION")}
                className="text-xs bg-bosque text-white px-3.5 py-2 rounded-xl font-semibold cursor-pointer hover:bg-verde-accion transition"
              >
                + Registrar mi fundación
              </button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {fundaciones.map((f) => {
                const countSol = solicitudes.filter((s) => s.fundacionId === f.idFundacion && s.activa).length;
                return (
                  <div
                    key={f.idFundacion}
                    onClick={() => abrirFundacion(f)}
                    className="bg-white p-5 rounded-2xl border border-borde/60 hover:border-verde-accion hover:shadow-md transition cursor-pointer flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-3">
                        <Avatar nombre={f.nombre} oscuro />
                        <div>
                          <h3 className="font-bold text-sm">{f.nombre}</h3>
                          <p className="text-[11px] text-verde-accion font-medium flex items-center gap-1">
                            <ShieldCheck className="w-3.5 h-3.5" /> RFC: {f.rfc} · Verificada
                          </p>
                        </div>
                      </div>
                      <p className="text-xs text-gris leading-relaxed line-clamp-3">{f.descripcionMision}</p>
                      <div className="text-[11px] text-gris space-y-1 pt-2 border-t border-borde/50">
                        <p className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-verde-suave shrink-0" /> {f.direccion}</p>
                        <p className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-verde-suave shrink-0" /> {f.horarioAtencion}</p>
                      </div>
                    </div>

                    <div className="pt-2 flex items-center justify-between">
                      <Etiqueta text={`${countSol} solicitud(es) activa(s)`} variante="menta" />
                      <span className="text-xs font-semibold text-verde-accion">Ver perfil →</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* VISTA 6B: DETALLE DE UNA FUNDACIÓN Y SUS SOLICITUDES */}
        {vista === "DETALLE_FUNDACION" && fundacionActiva && (() => {
          const solicitudesDeEsta = solicitudes.filter((s) => s.fundacionId === fundacionActiva.idFundacion);
          return (
            <div className="space-y-5">
              <button
                onClick={() => setVista("FUNDACIONES")}
                className="flex items-center gap-1.5 text-xs font-semibold text-verde-accion cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> Volver a fundaciones
              </button>

              <div className="bg-bosque text-white p-6 rounded-2xl flex flex-col md:flex-row md:items-center gap-4">
                <Avatar nombre={fundacionActiva.nombre} grande />
                <div className="space-y-1 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-xl font-bold text-white">{fundacionActiva.nombre}</h1>
                    <span className="text-[11px] bg-verde text-bosque font-bold px-2.5 py-0.5 rounded-full">
                      Verificada · {fundacionActiva.rfc}
                    </span>
                  </div>
                  <p className="text-xs text-menta/90 leading-relaxed">{fundacionActiva.descripcionMision}</p>
                  <div className="flex flex-wrap gap-4 pt-2 text-[11px] text-menta/80">
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {fundacionActiva.direccion}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {fundacionActiva.horarioAtencion}</span>
                    <span className="flex items-center gap-1"><FileCheck className="w-3.5 h-3.5" /> {fundacionActiva.documentacionLegal}</span>
                    <span className="flex items-center gap-1"><Globe className="w-3.5 h-3.5" /> {fundacionActiva.sitioWeb}</span>
                  </div>
                </div>
              </div>

              <h2 className="text-lg font-bold text-bosque">
                Solicitudes activas de {fundacionActiva.nombre} ({solicitudesDeEsta.length})
              </h2>

              {solicitudesDeEsta.length === 0 ? (
                <Aviso text="Esta fundación no tiene solicitudes publicadas en este momento." />
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {solicitudesDeEsta.map((s) => (
                    <FichaSolicitud
                      key={s.idSolicitud}
                      solicitud={s}
                      fundacion={fundacionActiva}
                      onVerDetalle={abrirDetalle}
                    />
                  ))}
                </div>
              )}
            </div>
          );
        })()}

        {/* VISTA CREAR SOLICITUD (ROL FUNDACIÓN) */}
        {vista === "CREAR_SOLICITUD" && rol === "fundacion" && fundacionSesion && (
          <form onSubmit={crearSolicitud} className="max-w-2xl mx-auto space-y-4">
            <button
              type="button"
              onClick={() => setVista("INICIO")}
              className="flex items-center gap-1.5 text-xs font-semibold text-verde-accion cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" /> Cancelar
            </button>

            <h1 className="text-xl font-bold">Publicar nueva solicitud — {fundacionSesion.nombre}</h1>
            {errorForm && <Aviso text={errorForm} error />}

            <div className="space-y-1">
              <label className="text-xs font-medium">Título de la solicitud</label>
              <input
                type="text"
                value={nuevoTitulo}
                onChange={(e) => setNuevoTitulo(e.target.value)}
                placeholder="Ej. Cobijas para invierno en Zapopan"
                className="w-full bg-white border border-borde rounded-xl px-3 py-2.5 text-sm"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium">Categoría</label>
              <select
                value={nuevaCat}
                onChange={(e) => setNuevaCat(e.target.value)}
                className="w-full bg-white border border-borde rounded-xl px-3 py-2.5 text-sm"
              >
                {CATEGORIAS_GENERALES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium">Cantidad necesaria</label>
              <input
                type="text"
                value={nuevaCant}
                onChange={(e) => setNuevaCant(e.target.value)}
                placeholder="Ej. 50 cobijas o $8,000 MXN"
                className="w-full bg-white border border-borde rounded-xl px-3 py-2.5 text-sm"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium">Fecha límite</label>
              <input
                type="date"
                value={nuevaFecha}
                onChange={(e) => setNuevaFecha(e.target.value)}
                className="w-full bg-white border border-borde rounded-xl px-3 py-2.5 text-sm"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium">Descripción</label>
              <textarea
                rows={3}
                value={nuevaDesc}
                onChange={(e) => setNuevaDesc(e.target.value)}
                placeholder="Explica a quién ayudará esta campaña y cómo se entregará..."
                className="w-full bg-white border border-borde rounded-xl px-3 py-2.5 text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-verde-accion hover:bg-bosque text-white font-semibold text-sm cursor-pointer"
            >
              Publicar solicitud
            </button>
          </form>
        )}

        {/* VISTA 7: PERFIL (DONADOR O FUNDACIÓN) */}
        {vista === "PERFIL" && (
          <div className="max-w-3xl mx-auto space-y-5">
            {rol === "invitado" ? (
              <div className="bg-white p-6 rounded-2xl border border-borde text-center space-y-3">
                <h2 className="text-lg font-bold">Estás navegando como invitado</h2>
                <p className="text-xs text-gris">Inicia sesión o crea tu cuenta como Donador o Fundación para gestionar tus solicitudes y donaciones.</p>
                <div className="flex flex-wrap justify-center gap-2">
                  <button
                    onClick={() => abrirAuth("LOGIN")}
                    className="px-4 py-2 rounded-xl bg-verde-accion text-white text-xs font-semibold cursor-pointer"
                  >
                    Iniciar sesión
                  </button>
                  <button
                    onClick={() => abrirAuth("REG_DONADOR")}
                    className="px-4 py-2 rounded-xl bg-white border border-verde-accion text-verde-accion text-xs font-semibold cursor-pointer"
                  >
                    Crear cuenta Donador
                  </button>
                  <button
                    onClick={() => abrirAuth("REG_FUNDACION")}
                    className="px-4 py-2 rounded-xl bg-bosque text-white text-xs font-semibold cursor-pointer"
                  >
                    Registrar Fundación
                  </button>
                </div>
              </div>
            ) : rol === "fundacion" && fundacionSesion ? (
              <>
                <div className="bg-bosque text-white p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <Avatar nombre={fundacionSesion.nombre} grande />
                    <div>
                      <h2 className="text-lg font-bold text-menta">{fundacionSesion.nombre}</h2>
                      <p className="text-xs text-menta/80">RFC: {fundacionSesion.rfc} · {fundacionSesion.correoContacto}</p>
                      <p className="text-xs text-menta/80">{fundacionSesion.direccion}</p>
                    </div>
                  </div>
                  <button
                    onClick={cerrarSesion}
                    className="flex items-center gap-1.5 bg-white/15 hover:bg-terracota px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition"
                  >
                    <LogOut className="w-4 h-4" /> Cerrar sesión
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-sm">Intenciones de apoyo recibidas</h3>
                  <button
                    onClick={() => {
                      setErrorForm("");
                      setVista("CREAR_SOLICITUD");
                    }}
                    className="text-xs font-semibold text-verde-accion hover:underline cursor-pointer"
                  >
                    + Nueva solicitud
                  </button>
                </div>

                <div className="space-y-3">
                  {donaciones
                    .filter((d) => {
                      const sol = solicitudes.find((s) => s.idSolicitud === d.solicitudId);
                      return sol?.fundacionId === fundacionSesion.idFundacion;
                    })
                    .map((d) => {
                      const sol = solicitudes.find((s) => s.idSolicitud === d.solicitudId);
                      return (
                        <div key={d.idDonacion} className="bg-white p-4 rounded-2xl border border-borde flex flex-wrap items-center justify-between gap-3">
                          <div>
                            <p className="text-xs font-bold">{sol?.titulo}</p>
                            <p className="text-xs text-gris">Donador: {d.nombreContacto} ({d.contacto})</p>
                            <p className="text-xs text-bosque font-medium">{d.tipoDonativo} · {d.cantidadDescripcion}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            {d.estado === "INTENCIONREGISTRADA" ? (
                              <>
                                <button
                                  onClick={() => cambiarEstadoDonacion(d.idDonacion, "CONFIRMADA")}
                                  className="px-3 py-1.5 rounded-lg bg-verde-accion text-white text-xs font-semibold cursor-pointer"
                                >
                                  Confirmar entrega
                                </button>
                                <button
                                  onClick={() => cambiarEstadoDonacion(d.idDonacion, "CANCELADA")}
                                  className="px-3 py-1.5 rounded-lg bg-melocoton text-terracota text-xs font-semibold cursor-pointer"
                                >
                                  Cancelar
                                </button>
                              </>
                            ) : (
                              <Etiqueta
                                text={d.estado === "CONFIRMADA" ? "Confirmada" : "Cancelada"}
                                variante={d.estado === "CONFIRMADA" ? "menta" : "melocoton"}
                              />
                            )}
                          </div>
                        </div>
                      );
                    })}
                </div>
              </>
            ) : (
              <>
                <div className="bg-bosque text-white p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <Avatar nombre={usuario.nombre} grande />
                    <div>
                      <h2 className="text-lg font-bold text-menta">{usuario.nombre}</h2>
                      <p className="text-xs text-menta/80">{usuario.correo}</p>
                      <p className="text-xs text-menta/80">{usuario.ubicacionTexto}</p>
                    </div>
                  </div>
                  <button
                    onClick={cerrarSesion}
                    className="flex items-center gap-1.5 bg-white/15 hover:bg-terracota px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition"
                  >
                    <LogOut className="w-4 h-4" /> Cerrar sesión
                  </button>
                </div>

                <h3 className="font-bold text-sm">Historial de intenciones</h3>
                <div className="space-y-2.5">
                  {donaciones
                    .filter((d) => !d.usuarioId || d.usuarioId === usuario.idUsuario)
                    .map((d) => {
                      const sol = solicitudes.find((s) => s.idSolicitud === d.solicitudId);
                      const fun = getFundacion(sol?.fundacionId);
                      return (
                        <div key={d.idDonacion} className="bg-white p-4 rounded-2xl border border-borde/60 flex items-center justify-between gap-2">
                          <div>
                            <p className="text-xs font-bold">{sol?.titulo}</p>
                            <p className="text-[11px] text-gris">{d.tipoDonativo} · {d.cantidadDescripcion}</p>
                            <button
                              onClick={() => descargarComprobantePDF(d, sol, fun)}
                              className="text-[11px] text-verde-accion font-semibold mt-1 hover:underline cursor-pointer"
                            >
                              Descargar PDF ({d.comprobante})
                            </button>
                          </div>
                          <Etiqueta
                            text={d.estado === "CONFIRMADA" ? "Confirmada" : d.estado === "CANCELADA" ? "Cancelada" : "En revisión"}
                            variante={d.estado === "CONFIRMADA" ? "menta" : "melocoton"}
                          />
                        </div>
                      );
                    })}
                </div>
              </>
            )}
          </div>
        )}
      </main>

      {/* BARRA DE NAVEGACIÓN INFERIOR (MÓVIL) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-borde px-4 py-2 flex justify-around z-20">
        {[
          { id: "INICIO", label: "Inicio", Icon: Home },
          { id: "EXPLORAR", label: "Explorar", Icon: Compass },
          { id: "FUNDACIONES", label: "Fundaciones", Icon: Building2 },
          { id: "PERFIL", label: "Perfil", Icon: User }
        ].map(({ id, label, Icon }) => {
          const activo = vista === id;
          return (
            <button
              key={id}
              onClick={() => setVista(id)}
              className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl text-[11px] font-medium cursor-pointer ${
                activo ? "text-verde-accion font-bold" : "text-gris"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}