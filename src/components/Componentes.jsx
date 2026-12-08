import React from "react";
import { Heart, Search, MapPin, Calendar, CheckCircle2, AlertCircle } from "lucide-react";

export function Logo({ claro = false }) {
  return (
    <div className="flex items-center gap-2 select-none">
      <div className="w-8 h-8 rounded-lg bg-verde flex items-center justify-center">
        <Heart className="w-5 h-5 text-verde-accion" strokeWidth={2} />
      </div>
      <span className="text-xl font-bold tracking-tight">
        <span className={claro ? "text-white" : "text-bosque"}>Fund</span>
        <span className={claro ? "text-verde" : "text-[#7C9D2A]"}>Find</span>
      </span>
    </div>
  );
}

export function Avatar({ nombre = "", grande = false, oscuro = false }) {
  const iniciales = nombre
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("");

  const sizeClass = grande ? "w-16 h-16 text-xl" : "w-9 h-9 text-xs";
  const bgClass = oscuro
    ? "bg-bosque text-white"
    : grande
    ? "bg-verde text-bosque"
    : "bg-menta text-bosque";

  return (
    <div className={`${sizeClass} ${bgClass} rounded-full flex items-center justify-center font-semibold shrink-0`}>
      {iniciales || "FF"}
    </div>
  );
}

export function Etiqueta({ text, variante = "menta" }) {
  const styles =
    variante === "melocoton"
      ? "bg-melocoton text-terracota"
      : variante === "lima"
      ? "bg-[#EDF5C8] text-bosque"
      : "bg-menta text-bosque";

  return (
    <span className={`${styles} text-[11px] font-medium px-2.5 py-1 rounded-full inline-block`}>
      {text}
    </span>
  );
}

export function Aviso({ text, error = false }) {
  return (
    <div
      className={`p-3 rounded-xl text-xs leading-relaxed flex items-start gap-2 ${
        error ? "bg-melocoton text-terracota" : "bg-menta text-bosque"
      }`}
    >
      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
      <span>{text}</span>
    </div>
  );
}

export function FichaSolicitud({ solicitud, fundacion, onVerDetalle }) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-borde/60 flex flex-col gap-2.5 hover:shadow-md transition-shadow">
      <div className="flex items-center gap-2.5">
        <Avatar nombre={fundacion?.nombre} oscuro />
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-bosque truncate">{fundacion?.nombre}</p>
          <p className="text-[11px] text-gris flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-verde-accion" />
            {fundacion?.isVerificado ? "Organización verificada" : "Pendiente de verificación"}
          </p>
        </div>
        {solicitud.urgente && <Etiqueta text="Urgente" variante="melocoton" />}
      </div>

      <h3 className="text-base font-bold text-bosque leading-snug">{solicitud.titulo}</h3>

      <div>
        <Etiqueta
          text={solicitud.tipoDonacion}
          variante={solicitud.tipoDonacion === "Dinero" ? "lima" : "melocoton"}
        />
      </div>

      <div className="text-xs text-gris space-y-1">
        <p className="flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-verde-suave" />
          {solicitud.ubicacion || fundacion?.direccion}
        </p>
        <p className="flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5 text-verde-suave" />
          Hasta {solicitud.fechaLimite}
        </p>
      </div>

      <button
        onClick={() => onVerDetalle(solicitud)}
        className="mt-1 w-full py-2.5 px-4 rounded-xl bg-verde-accion hover:bg-bosque text-white text-sm font-semibold transition-colors cursor-pointer"
      >
        Ver solicitud
      </button>
    </div>
  );
}