export const CATEGORIAS_GENERALES = [
  "Dinero",
  "Alimentos y despensas",
  "Ropa y abrigo",
  "Salud y medicamentos",
  "Educación y útiles",
  "Higiene personal",
  "Voluntariado",
  "Otro"
];

export const USUARIO_INICIAL = {
  idUsuario: 1,
  nombre: "Camila",
  correo: "camijal06@gmail.com",
  ubicacionTexto: "Guadalajara, Jalisco",
  favoritos: [103]
};

export const FUNDACIONES_INICIALES = [
  {
    idFundacion: 1,
    nombre: "Fundación Sonrisas Jalisco",
    rfc: "FSR010101ABC",
    direccion: "Av. Vallarta 2450, Col. Arcos Vallarta, Guadalajara, JAL",
    categoria: "Alimentos y despensas",
    correoContacto: "contacto@sonrisas.org",
    telefonoContacto: "3330001122",
    documentacionLegal: "Acta Constitutiva #4821 · Donataria Autorizada SAT",
    isVerificado: true,
    latitud: 20.6744,
    longitud: -103.3872,
    descripcionMision: "Brindamos comedores comunitarios, despensas semanales y acompañamiento educativo a más de 300 niñas y niños en Guadalajara.",
    horarioAtencion: "Lunes a Sábado · 8:30 AM - 6:00 PM",
    sitioWeb: "www.fundacionsonrisas.org.mx",
    referenciasUbicacion: "A 2 cuadras de la Glorieta Minerva, portón verde."
  },
  {
    idFundacion: 2,
    nombre: "Fundación Patitas Seguras",
    rfc: "PAT020202DEF",
    direccion: "Av. Patria 1820, Col. Jacarandas, Zapopan, JAL",
    categoria: "Dinero",
    correoContacto: "info@patitas.org",
    telefonoContacto: "3331112233",
    documentacionLegal: "Registro Estatal OSC #9102 · Acta Notarial Vigente",
    isVerificado: true,
    latitud: 20.7089,
    longitud: -103.4125,
    descripcionMision: "Rescate, rehabilitación veterinaria y adopción responsable de animales en situación de calle en la Zona Metropolitana.",
    horarioAtencion: "Martes a Domingo · 10:00 AM - 5:00 PM",
    sitioWeb: "www.patitasseguras.org",
    referenciasUbicacion: "Frente al Parque Metropolitano, acceso sur."
  },
  {
    idFundacion: 3,
    nombre: "Hogar Esperanza Zapopan",
    rfc: "HEZ030303GHI",
    direccion: "Av. Hidalgo 450, Centro, Zapopan, JAL",
    categoria: "Educación y útiles",
    correoContacto: "contacto@hogaresperanza.org",
    telefonoContacto: "3332224455",
    documentacionLegal: "Donataria Autorizada SAT · Registro IJAS",
    isVerificado: true,
    latitud: 20.7214,
    longitud: -103.3918,
    descripcionMision: "Apoyo escolar, becas y entrega de paquetes educativos para niñas y niños en comunidades vulnerables de Zapopan.",
    horarioAtencion: "Lunes a Viernes · 9:00 AM - 5:00 PM",
    sitioWeb: "www.hogaresperanza.org.mx",
    referenciasUbicacion: "A media cuadra de la Basílica de Zapopan."
  }
];

export const SOLICITUDES_INICIALES = [
  {
    idSolicitud: 101,
    titulo: "Despensas para 120 familias",
    descripcion: "Reunimos alimentos no perecederos para entregar despensas mensuales a familias en situación vulnerable en Guadalajara.",
    tipoDonacion: "Alimentos y despensas",
    cantidad: "120 despensas",
    fechaLimite: "2027-01-25",
    ubicacion: "Guadalajara, Jalisco",
    urgente: true,
    activa: true,
    fundacionId: 1
  },
  {
    idSolicitud: 102,
    titulo: "Fondo para cirugías veterinarias",
    descripcion: "Recaudación para cubrir cirugías de emergencia y vacunas de 25 perritos rescatados esta semana.",
    tipoDonacion: "Dinero",
    cantidad: "$15,000.00 MXN",
    fechaLimite: "2027-01-20",
    ubicacion: "Zapopan, Jalisco",
    urgente: true,
    activa: true,
    fundacionId: 2
  },
  {
    idSolicitud: 103,
    titulo: "Útiles escolares para inicio de ciclo",
    descripcion: "Tu ayuda permite equipar con mochilas, cuadernos y lápices a 60 estudiantes de primaria.",
    tipoDonacion: "Educación y útiles",
    cantidad: "60 kits escolares",
    fechaLimite: "2027-02-05",
    ubicacion: "Zapopan, Jalisco",
    urgente: false,
    activa: true,
    fundacionId: 3
  }
];

export const DONACIONES_INICIALES = [
  {
    idDonacion: 1,
    comprobante: "FF-2026-0001",
    fecha: "2026-12-08",
    tipoDonativo: "Alimentos y despensas",
    cantidadDescripcion: "10 despensas básicas",
    nombreContacto: "Camila",
    contacto: "camijal06@gmail.com",
    estado: "CONFIRMADA",
    solicitudId: 101
  }
];