"use client"
import { Suspense, useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { supabase } from "@/lib/supabase"
import PDFButton from "@/components/PDFButton"

function PostulerContent() {
  const params = useParams()
  const slug = params.slug as string
  const [offre, setOffre] = useState<any>(null)
  const [nom, setNom] = useState("")
  const [email, setEmail] = useState("")
  const [telephone, setTelephone] = useState("")
  const [cv, setCv] = useState("")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!slug) return
    supabase.from("offres").select("*").eq("slug", slug).single().then(({ data }) => setOffre(data))
  }, [slug])

  async function envoyer(e: any) {
    e.preventDefault()
    setLoading(true)
    const { error } = await supabase.from("candidatures").insert([{ offre_id: offre.id, nom, email, telephone, cv_url: cv, message, statut: "nouveau" }])
    setLoading(false)
    if (error) alert(error.message)
    else setDone(true)
  }

  if (!offre) return <div style={{ padding: 40, fontFamily: "sans-serif" }}>Chargement...</div>
  if (done) return (
    <div style={{ padding: 40, maxWidth: 500, margin: "40px auto", fontFamily: "sans-serif", textAlign: "center" }}>
      <h1>✅ Candidature envoyée !</h1>
      <p>Merci {nom}, nous vous recontacterons.</p>
      <a href={`https://wa.me/${offre.whatsapp_recruteur?.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(`Bonjour, je viens de postuler pour ${offre.titre} : ${nom} - ${telephone}`)}`} target="_blank" style={{ display: "inline-block", marginTop: 20, padding: 14, background: "#25D366", color: "white", borderRadius: 8, textDecoration: "none", fontWeight: "bold" }}>
        Confirmer sur WhatsApp
      </a>
    </div>
  )

  return (
    <div style={{ maxWidth: 600, margin: "40px auto", padding: 20, fontFamily: "sans-serif" }}>
      <div style={{ background: "#f7f7f7", padding: 20, borderRadius: 12 }}>
        {offre.logo_url && <img src={offre.logo_url} alt="logo" style={{ width: 80, height: 80, objectFit: "contain", borderRadius: 10, background: "white", marginBottom: 10 }} />}
        <h1 style={{ margin: 0 }}>{offre.titre}</h1>
        <p style={{ margin: "8px 0" }}>{offre.entreprise} - 📍 {offre.quartier}</p>
        <p style={{ fontWeight: "bold", fontSize: 18 }}>💰 {offre.salaire}</p>
        <p>{offre.description}</p>
        {offre.avantages && <p>✅ <b>Avantages :</b> {offre.avantages}</p>}
        {offre.documents_demandes && <p>📁 <b>Documents si retenu(e) :</b> {offre.documents_demandes}</p>}

        {/* --- BOUTON PDF PRO --- */}
        {offre.is_pro && <PDFButton offre={offre} />}
        {offre.is_pro && <p style={{ fontSize: 13, color: "#666", marginTop: 8 }}>⭐ Offre PRO RecrutPro - PDF pour la direction</p>}
      </div>

      <form onSubmit={envoyer} style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 20 }}>
        <input placeholder="Nom complet" value={nom} onChange={e => setNom(e.target.value)} required style={{ padding: 12, borderRadius: 8, border: "1px solid #ccc" }} />
        <input placeholder="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} required style={{ padding: 12, borderRadius: 8, border: "1px solid #ccc" }} />
        <input placeholder="Téléphone / WhatsApp" value={telephone} onChange={e => setTelephone(e.target.value)} required style={{ padding: 12, borderRadius: 8, border: "1px solid #ccc" }} />
        <input placeholder="Lien CV (Google Drive...)" value={cv} onChange={e => setCv(e.target.value)} required style={{ padding: 12, borderRadius: 8, border: "1px solid #ccc" }} />
        <textarea placeholder="Petit message de motivation..." value={message} onChange={e => setMessage(e.target.value)} rows={4} style={{ padding: 12, borderRadius: 8, border: "1px solid #ccc" }} />
        <button disabled={loading} style={{ padding: 14, background: "black", color: "white", border: 0, borderRadius: 8, fontWeight: "bold" }}>{loading ? "Envoi..." : "Envoyer ma candidature"}</button>
      </form>
    </div>
  )
}

export default function Postuler() {
  return (
    <Suspense fallback={<div style={{ padding: 40 }}>Chargement...</div>}>
      <PostulerContent />
    </Suspense>
  )
}