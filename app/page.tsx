"use client"
import { useEffect, useState } from "react"
import Link from "next/link"
import { supabase } from "@/lib/supabase"

export default function Home() {
  const [offres, setOffres] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.from("offres").select("*").order("created_at", { ascending: false }).then(({ data, error }) => {
      if (error) {
        console.log("ERREUR OFFRES:", error.message)
        alert("Erreur Supabase: " + error.message)
      }
      setOffres(data || [])
      setLoading(false)
    })
  }, [])

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 20, fontFamily: "sans-serif" }}>
      <header style={{ textAlign: "center", padding: "40px 0" }}>
        <h1 style={{ fontSize: 42, margin: 0 }}>RecrutPro</h1>
        <p style={{ color: "#555", fontSize: 18 }}>Trouvez votre prochain emploi au Togo</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 16 }}>
          <Link href="/creer-offre" style={{ display: "inline-block", padding: "12px 24px", background: "black", color: "white", borderRadius: 8, textDecoration: "none", fontWeight: "bold" }}>
            Publier une offre
          </Link>
          <Link href="/dashboard" style={{ display: "inline-block", padding: "12px 24px", background: "#f0f0f0", color: "black", borderRadius: 8, textDecoration: "none", fontWeight: "bold" }}>
            Mon Dashboard
          </Link>
        </div>
      </header>

      {loading ? <p style={{ textAlign: "center" }}>Chargement des offres...</p> : offres.length === 0 ? (
        <p style={{ textAlign: "center" }}>Aucune offre pour le moment. Soyez le premier à publier !</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {offres.map((o) => (
            <div key={o.id} style={{ border: "1px solid #ddd", borderRadius: 12, padding: 20 }}>
              <h2 style={{ margin: "0 0 8px" }}>{o.titre}</h2>
              <p style={{ margin: "0 0 8px", color: "#555" }}>{o.entreprise} • 📍 {o.lieu}</p>
              <p style={{ margin: "0 0 8px", fontWeight: "bold" }}>💰 {o.salaire}</p>
              {o.avantages && <p style={{ margin: "0 0 8px", fontSize: 14, color: "#2e7d32" }}>✅ {o.avantages}</p>}
              <p style={{ margin: "0 0 16px" }}>{o.description?.slice(0, 150)}...</p>
              <div style={{ display: "flex", gap: 10 }}>
                <Link href={`/postuler/${o.slug}`} style={{ padding: "10px 18px", background: "black", color: "white", borderRadius: 8, textDecoration: "none", fontWeight: "bold" }}>
                  Postuler
                </Link>
                <Link href={`/offres/${o.slug}`} style={{ padding: "10px 18px", background: "#f0f0f0", color: "black", borderRadius: 8, textDecoration: "none" }}>
                  Voir détails
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}