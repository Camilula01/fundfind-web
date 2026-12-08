import { jsPDF } from "jspdf";

export function descargarComprobantePDF(donacion, solicitud, fundacion) {
  const doc = new jsPDF();

  // Encabezado Bosque (#143E36)
  doc.setFillColor(20, 62, 54);
  doc.rect(0, 0, 210, 40, "F");

  doc.setTextColor(185, 223, 66); // Verde (#B9DF42)
  doc.setFontSize(22);
  doc.setFont("helvetica", "bold");
  doc.text("FundFind", 20, 22);

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");
  doc.text("Comprobante Oficial de Intención de Apoyo", 20, 31);

  // Cuerpo
  doc.setTextColor(20, 62, 54);
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.text(`Folio: ${donacion.comprobante}`, 20, 55);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  const filas = [
    ["Fecha de registro:", donacion.fecha],
    ["Donador:", donacion.nombreContacto],
    ["Contacto:", donacion.contacto],
    ["Fundación receptora:", fundacion?.nombre || "Fundación verificada"],
    ["RFC Fundación:", fundacion?.rfc || "N/A"],
    ["Solicitud:", solicitud?.titulo || "Apoyo general"],
    ["Categoría:", donacion.tipoDonativo],
    ["Aportación:", donacion.cantidadDescripcion],
    ["Estado:", donacion.estado === "CONFIRMADA" ? "Confirmada" : "Intención Registrada"]
  ];

  let y = 70;
  filas.forEach(([label, val]) => {
    doc.setFont("helvetica", "bold");
    doc.text(label, 20, y);
    doc.setFont("helvetica", "normal");
    doc.text(String(val), 75, y);
    y += 10;
  });

  // Nota al pie
  doc.setFillColor(227, 241, 232); // Menta
  doc.rect(20, y + 8, 170, 22, "F");
  doc.setFontSize(9.5);
  doc.setTextColor(20, 62, 54);
  doc.text(
    "Este documento acredita el registro de tu intención solidaria en FundFind.\nLa fundación se pondrá en contacto contigo para coordinar la entrega.",
    25,
    y + 17
  );

  doc.save(`${donacion.comprobante}_FundFind.pdf`);
}