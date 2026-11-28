"use client"
import { jsPDF } from "jspdf"

export default function PDFButton({ offre }: { offre: any }) {
  async function telechargerPDF() {
    const doc = new jsPDF()

    // --- EN-TÊTE ---
    doc.setFillColor(0, 0, 0)
    doc.rect(0, 0, 210, 30, "F")
    doc.setTextColor(255, 215, 0)
    doc.setFontSize(22)
    doc.setFont("helvetica", "bold")
    doc.text("RecrutPro", 15, 20)
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(10)
    doc.text("Lomé - Togo | Recrutement Simple & Rapide", 95, 19)

    // --- LOGO si présent ---
    let y = 40
    if (offre.logo_url) {
      try {
        const res = await fetch(offre.logo_url)
        const blob = await res.blob()
        const reader = new FileReader()
        const base64: string = await new Promise((resolve) => {
          reader.onload = () => resolve(reader.result as string)
          reader.readAsDataURL(blob)
        })
        doc.addImage(base64, "JPEG", 15, y, 30, 30)
        y += 35
      } catch (e) {
        console.log("Logo non chargé")
      }
    }

    // --- TITRE ---
    doc.setTextColor(0, 0, 0)
    doc.setFontSize(20)
    doc.setFont("helvetica", "bold")
    doc.text(offre.titre || "", 15, y)
    y += 10

    doc.setFontSize(12)
    doc.setFont("helvetica", "normal")
    doc.text(`${offre.entreprise || ""} - ${offre.quartier || ""}`, 15, y)
    y += 10

    doc.setFontSize(14)
    doc.setFont("helvetica", "bold")
    doc.text(`Salaire : ${offre.salaire || ""}`, 15, y)
    y += 12

    // --- DESCRIPTION ---
    doc.setFontSize(11)
    doc.setFont("helvetica", "bold")
    doc.text("Description :", 15, y)
    y += 7
    doc.setFont("helvetica", "normal")
    const desc = doc.splitTextToSize(offre.description || "", 180)
    doc.text(desc, 15, y)
    y += desc.length * 6 + 5

    if (offre.avantages) {
      doc.setFont("helvetica", "bold")
      doc.text("Avantages :", 15, y)
      y += 7
      doc.setFont("helvetica", "normal")
      const av = doc.splitTextToSize(offre.avantages, 180)
      doc.text(av, 15, y)
      y += av.length * 6 + 5
    }

    if (offre.documents_demandes) {
      doc.setFont("helvetica", "bold")
      doc.text("Documents demandes si retenu(e) :", 15, y)
      y += 7
      doc.setFont("helvetica", "normal")
      const docs = doc.splitTextToSize(offre.documents_demandes, 180)
      doc.text(docs, 15, y)
      y += docs.length * 6 + 10
    }

    // --- PIED DE PAGE ---
    doc.setDrawColor(255, 215, 0)
    doc.setLineWidth(1)
    doc.line(15, 270, 195, 270)
    doc.setFontSize(9)
    doc.setTextColor(100, 100, 100)
    doc.text("Offre PRO RecrutPro - Generee depuis RecrutPro - Postulez sur RecrutPro", 15, 280)
    doc.text(`Offre : ${offre.titre} - ${offre.entreprise}`, 15, 286)

    doc.save(`RecrutPro-${offre.titre?.replace(/\s+/g, "-")}.pdf`)
  }

  return (
    <button
      onClick={telechargerPDF}
      style={{
        width: "100%",
        padding: 12,
        background: "#FFD700",
        color: "#000",
        border: "none",
        borderRadius: 8,
        fontWeight: "bold",
        cursor: "pointer",
        marginTop: 10
      }}
    >
      📄 Télécharger le PDF PRO
    </button>
  )
}