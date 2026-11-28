"use client"
import { useEffect, useState } from "react"
import Link from "next/link"
import { supabase } from "@/lib/supabase"

export default function Dashboard() {
  const [offres, setOffres] = useState<any[]>([])
  const [candidatures, setCandidatures] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedOffre, setSelectedOffre] = useState<string>("toutes")

  useEffect(() => {
    async function load() {
      const { data: offresData } = await supabase.from("offres").select("*").order("created_at", { ascending: false })
      const { data: candData } = await supabase.from("candidatures").select("*").order("created_at", { ascending: false })
      setOffres(offresData || [])
      setCandidatures(candData || [])
      setLoading(false)
    }
    load()
  }, [])

  async function changerStatut(id: string, statut: string) {
    await supabase.from("candidatures").update({ statut }).eq("id", id)
    setCandidatures(prev => prev.map(c => c.id === id ? { ...c, statut } : c))
  }

  const filtered = selectedOffre === "toutes" ? candidatures : candidatures.filter(c => c.offre_id === selectedOffre)

  if (loading) return <div style={{ padding: 40, fontFamily: "sans-serif" }}>Chargement...</div>

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: 20, fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Mon Dashboard</h1>
        <Link href="/creer-offre" style={{ padding: "10px 18px", background: "black", color: "white", borderRadius: 8, textDecoration: "none" }}>+ Nouvelle offre</Link>
      </div>

      <div style={{ display: "flex", gap: 16, margin: "20px 0" }}>
        <div style={{ background: "#f7f7f7", padding: 20, borderRadius: 12, flex: 1 }}><h2 style={{ margin: 0 }}>{offres.length}</h2><p style={{ margin: 0 }}>Offres</p></div>
        <div style={{ background: "#e6ffed", padding: 20, borderRadius: 12, flex: 1 }}><h2 style={{ margin: 0 }}>{candidatures.length}</h2><p style={{ margin: 0 }}>Candidatures</p></div>
        <div style={{ background: "#fff3cd", padding: 20, borderRadius: 12, flex: 1 }}><h2 style={{ margin: 0 }}>{candidatures.filter(c => c.statut === "nouveau").length}</h2><p style={{ margin: 0 }}>Nouveaux</p></div>
      </div>

      <h2>Mes Offres</h2>
      {offres.length === 0 ? <p>Aucune offre. Crée ta première offre !</p> : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 30 }}>
          {offres.map(o => (
            <div key={o.id} style={{ border: "1px solid #ddd", borderRadius: 10, padding: 14, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div><b>{o.titre}</b> - {o.entreprise} • {o.quartier} • 💰 {o.salaire}<br/><span style={{ fontSize: 13, color: "#666" }}>{candidatures.filter(c => c.offre_id === o.id).length} candidat(s)</span></div>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => { navigator.clipboard.writeText(`${window.location.origin}/postuler/${o.slug}`); alert("Lien copié !") }} style={{ padding: "8px 12px", borderRadius: 8, border: "1px solid #ccc", background: "white", cursor: "pointer" }}>Copier lien</button>
                <Link href={`/postuler/${o.slug}`} style={{ padding: "8px 12px", borderRadius: 8, background: "#f0f0f0", color: "black", textDecoration: "none" }}>Voir</Link>
              </div>
            </div>
          ))}
        </div>
      )}

      <h2>Candidatures</h2>
      <select value={selectedOffre} onChange={e => setSelectedOffre(e.target.value)} style={{ padding: 10, borderRadius: 8, border: "1px solid #ccc", marginBottom: 16, width: "100%" }}>
        <option value="toutes">Toutes les offres</option>
        {offres.map(o => <option key={o.id} value={o.id}>{o.titre} - {o.entreprise}</option>)}
      </select>

      {filtered.length === 0 ? <p>Aucune candidature pour le moment.</p> : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {filtered.map(c => {
            const offre = offres.find(o => o.id === c.offre_id)
            return (
              <div key={c.id} style={{ border: "1px solid #ddd", borderRadius: 12, padding: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <b>{c.nom}</b>
                  <span style={{ fontSize: 12, padding: "4px 8px", borderRadius: 20, background: c.statut === "retenu" ? "#e6ffed" : c.statut === "rejeté" ? "#ffe6e6" : "#fff3cd" }}>{c.statut || "nouveau"}</span>
                </div>
                <p style={{ margin: "8px 0", color: "#555", fontSize: 14 }}>Poste : {offre?.titre || "Offre supprimée"} • {c.telephone} • {c.email}</p>
                {c.message && <p style={{ fontSize: 14 }}>{c.message}</p>}
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {c.cv_url && <a href={c.cv_url} target="_blank" style={{ padding: "8px 12px", background: "#f0f0f0", borderRadius: 8, textDecoration: "none", color: "black", fontSize: 14 }}>Voir CV</a>}
                  <a href={`https://wa.me/${c.telephone?.replace(/[^0-9]/g, "")}`} target="_blank" style={{ padding: "8px 12px", background: "#25D366", borderRadius: 8, textDecoration: "none", color: "white", fontSize: 14, fontWeight: "bold" }}>WhatsApp</a>
                  <button onClick={() => changerStatut(c.id, "retenu")} style={{ padding: "8px 12px", borderRadius: 8, border: "none", background: "#e6ffed", cursor: "pointer" }}>✅ Retenu</button>
                  <button onClick={() => changerStatut(c.id, "rejeté")} style={{ padding: "8px 12px", borderRadius: 8, border: "none", background: "#ffe6e6", cursor: "pointer" }}>❌ Rejeté</button>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}