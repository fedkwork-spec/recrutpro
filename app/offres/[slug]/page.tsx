"use client"
import { Suspense, useEffect, useState } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { supabase } from "@/lib/supabase"

function OffreContent() {
  const params = useParams()
  const slug = params.slug as string
  const [offre, setOffre] = useState<any>(null)

  useEffect(() => {
    if (!slug) return
    supabase.from("offres").select("*").eq("slug", slug).single().then(({ data }) => setOffre(data))
  }, [slug])

  if (!offre) return <div style={{ padding: 40, fontFamily: "sans-serif" }}>Chargement...</div>

  return (
    <div style={{ maxWidth: 700, margin: "40px auto", padding: 20, fontFamily: "sans-serif" }}>
      <Link href="/" style={{ color: "#555", textDecoration: "none" }}>← Retour aux offres</Link>
      <div style={{ background: "#f7f7f7", padding: 24, borderRadius: 12, marginTop: 16 }}>
        <h1 style={{ margin: 0 }}>{offre.titre}</h1>
        <p style={{ color: "#555" }}>{offre.entreprise} • 📍 {offre.quartier}</p>
        <p style={{ fontWeight: "bold", fontSize: 20 }}>💰 {offre.salaire}</p>
        <p style={{ lineHeight: 1.6 }}>{offre.description}</p>
        {offre.avantages && (
          <div style={{ marginTop: 16 }}>
            <b>✅ Avantages :</b>
            <p>{offre.avantages}</p>
          </div>
        )}
        {offre.documents_demandes && (
          <div style={{ marginTop: 16 }}>
            <b>📁 Documents à fournir si retenu(e) :</b>
            <p>{offre.documents_demandes}</p>
          </div>
        )}
      </div>
      <Link href={`/postuler/${offre.slug}`} style={{ display: "block", textAlign: "center", marginTop: 20, padding: 16, background: "black", color: "white", borderRadius: 10, textDecoration: "none", fontWeight: "bold" }}>
        Postuler à cette offre
      </Link>
    </div>
  )
}

export default function OffreDetail() {
  return (
    <Suspense fallback={<div style={{ padding: 40, fontFamily: "sans-serif" }}>Chargement...</div>}>
      <OffreContent />
    </Suspense>
  )
}