"use client"
import { useEffect, useState } from "react"
import Link from "next/link"
import { supabase } from "@/lib/supabase"

export default function Home() {
  const [offres, setOffres] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.from("offres").select("*").order("created_at", { ascending: false }).then(({ data }) => {
      setOffres(data || [])
      setLoading(false)
    })
  }, [])

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 20, fontFamily: "sans-serif" }}>
      <header style={{ textAlign: "center", padding: "40px 0" }}>
        <h1 style={{ fontSize: 42, margin: 0 }}>RecrutPro</h1>
        <p style={{ color: "#555", fontSize: 18 }}>Trouvez votre prochain emploi au Togo</p>
        <Link href="/publier" style={{ display: "inline-block", marginTop: 16, padding: "12px 24px", background: "black", color: "white", borderRadius: 8, textDecoration: "none" }}>
          Publier une offre
        </Link>
      </header>

      {loading ? <p style={{ textAlign: "center" }}>Chargement des offres...</p> : offres.length === 0 ? (
        <p style={{ textAlign: "center" }}>Aucune offre pour le moment. Soyez le premier à publier !</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {offres.map((o) => (
            <div key={o.id} style={{ border: "1px solid #ddd", borderRadius: 12, padding: 20 }}>
              <h2 style={{ margin: "0 0 8px" }}>{o.titre}</h2>
              <p style={{ margin: "0 0 8px", color: "#555" }}>{o.entreprise} • {o.lieu} • {o.type_contrat || o.type}</p>
              <p style={{ margin: "0 0 16px" }}>{o.description?.slice(0, 150)}...</p>
              <Link href={`/postuler/${o.slug}`} style={{ padding: "10px 18px", background: "black", color: "white", borderRadius: 8, textDecoration: "none" }}>
                Postuler
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}