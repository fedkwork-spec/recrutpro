"use client"
import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { supabase } from "@/lib/supabase"

export default function Postuler() {
  const params = useParams()
  const slug = params.slug as string
  const [offre, setOffre] = useState<any>(null)
  const [nom, setNom] = useState("")
  const [whatsapp, setWhatsapp] = useState("")
  const [quartier, setQuartier] = useState("")
  const [envoye, setEnvoye] = useState(false)

  useEffect(() => {
    async function load() {
      const { data } = await supabase.from("offres").select("*").eq("slug", slug).single()
      setOffre(data)
    }
    if (slug) load()
  }, [slug])

  async function postuler(e: React.FormEvent) {
    e.preventDefault()
    const { error } = await supabase.from("candidatures").insert([
      { offre_id: offre.id, nom, whatsapp_candidat: whatsapp, quartier_candidat: quartier, statut: "Nouveau" }
    ])
    if (error) alert(error.message)
    else setEnvoye(true)
  }

  const inputStyle = { padding: 12, borderRadius: 8, border: "1px solid #ccc", width: "100%" }

  if (!offre) return <div style={{ padding: 20 }}>Chargement de l'offre...</div>

  return (
    <div style={{ maxWidth: 500, margin: "40px auto", padding: 20, fontFamily: "sans-serif" }}>
      <h1>{offre.titre}</h1>
      <p style={{ fontWeight: "bold" }}>{offre.entreprise} - {offre.quartier}</p>
      <div style={{ background: "#f0f0f0", padding: 15, borderRadius: 12 }}>
        <p><b>💰 Salaire :</b> {offre.salaire}</p>
        <p><b>📝 Description :</b> {offre.description}</p>
        {offre.avantages && <p><b>✅ Avantages :</b> {offre.avantages}</p>}
        {offre.documents_demandes && <p><b>📁 Documents si retenu(e) :</b> {offre.documents_demandes}</p>}
      </div>

      {!envoye ? (
        <form onSubmit={postuler} style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 20 }}>
          <h3>Postuler</h3>
          <input style={inputStyle} placeholder="Ton nom complet" value={nom} onChange={e => setNom(e.target.value)} required />
          <input style={inputStyle} placeholder="Ton WhatsApp" value={whatsapp} onChange={e => setWhatsapp(e.target.value)} required />
          <input style={inputStyle} placeholder="Ton quartier" value={quartier} onChange={e => setQuartier(e.target.value)} required />
          <button style={{ padding: 14, background: "black", color: "white", borderRadius: 8, border: "none", fontWeight: "bold" }}>Envoyer ma candidature</button>
        </form>
      ) : (
        <div style={{ background: "#e6ffed", padding: 20, borderRadius: 12, marginTop: 20 }}>
          <h3>✅ Candidature envoyée !</h3>
          <p>Le recruteur va te contacter sur WhatsApp pour l'entretien.</p>
        </div>
      )}
    </div>
  )
}