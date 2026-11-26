"use client"
import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabase"

export default function Test() {
  const [msg, setMsg] = useState("Test en cours...")
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  useEffect(() => {
    async function t() {
      const { data, error } = await supabase.from("offres").select("*").limit(1)
      if (error) setMsg("ERREUR: " + error.message)
      else setMsg("CONNEXION OK ! " + data.length)
    }
    t()
  }, [])
  return <div style={{ padding: 30 }}>
    <p>URL utilisée : <b>{url || "VIDE ! Pas de .env.local"}</b></p>
    <p style={{ fontSize: 20 }}>{msg}</p>
  </div>
}