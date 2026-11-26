# CAHIER DES CHARGES - SaaS DE RECRUTEMENT AVEC SUIVI WHATSAPP

**Nom du projet :** RecrutPro
**Version :** V1.0 - MVP
**Date :** 26 Novembre 2026
**Auteur :** Fed Koffigan
**Stack :** Next.js + Supabase + Vercel + GitHub + WhatsApp

---

## 1. CONTEXTE ET PROBLÈME

Au Togo et en Afrique francophone, les recrutements se font par WhatsApp, Facebook, papier.
Les recruteurs perdent les CV, oublient de rappeler les candidats, les candidats ne savent jamais où en est leur dossier.

**Problèmes constatés :**
- Candidat : "J'ai envoyé mon CV, je n'ai jamais eu de réponse"
- Recruteur : "J'ai 200 messages WhatsApp, je ne sais plus qui est à quelle étape"

**Solution proposée :**
Une application web simple où :
- Le candidat postule seul via un lien
- Le recruteur voit tous les candidats dans un tableau Kanban
- À chaque changement de statut, le candidat reçoit un message WhatsApp automatique

---

## 2. OBJECTIFS DU PROJET

**Objectif principal :**
Permettre à une petite entreprise à Lomé de gérer 10 à 500 candidatures sans Excel, sans papier, juste avec WhatsApp.

**Objectifs mesurables V1 :**
- Un candidat peut postuler en moins de 2 minutes sur mobile
- Un recruteur peut changer le statut en 1 clic et le candidat est notifié
- 100% des candidats reçoivent au moins un message de suivi
- Temps de chargement < 2 secondes

---

## 3. UTILISATEURS CIBLES

| Utilisateur | Description | Accès |
| --- | --- | --- |
| Candidat | Cherche un emploi, utilise WhatsApp sur mobile | Page publique `/postuler/[slug]` sans compte |
| Recruteur / Admin | Patron, RH, responsable d'entreprise | Dashboard privé avec login |
| Super Admin | Propriétaire du SaaS | Gère toutes les entreprises (V2) |

---

## 4. FONCTIONNALITÉS - V1 (MVP)

### 4.1. Pour le Candidat

#### F1 - Consulter une offre
- Le candidat ouvre le lien : `monsite.com/postuler/caissiere-lome`
- Il voit : Titre du poste, Lieu, Description, Salaire (optionnel), Date limite

#### F2 - Postuler
- Formulaire :
    - Nom complet (obligatoire)
    - Numéro WhatsApp (obligatoire, format +228)
    - Email (optionnel)
    - Message de motivation (optionnel, 2-3 phrases)
    - CV (optionnel : PDF, JPG, PNG, max 5Mo)
- Bouton : "Envoyer ma candidature"
- Règle : 1 seule candidature par numéro WhatsApp par offre. Si déjà postulé, message : "Tu as déjà postulé à cette offre"
- Après envoi : Page de confirmation "Merci, ta candidature est bien reçue"
- Le candidat reçoit immédiatement un WhatsApp de confirmation

#### F3 - Suivi
- Le candidat ne se connecte pas. Il reçoit juste les messages WhatsApp à chaque changement de statut.

### 4.2. Pour le Recruteur

#### F4 - Créer une offre
- Titre, Description, Lieu, Salaire (optionnel), Date limite
- Génération automatique d'un lien unique : `/postuler/[slug]`
- Bouton "Copier le lien" + "Partager sur WhatsApp"
- Activer / Désactiver une offre

#### F5 - Dashboard Kanban
- 5 colonnes : Nouveau | Entretien | Retenu | Embauché | Refusé
- Chaque carte candidat affiche : Nom, Téléphone, Poste, Date de candidature, Message
- Glisser-déposer ou menu déroulant pour changer de colonne
- Recherche par nom / téléphone / poste
- Filtre par offre
- Compteur : Nombre de candidats par colonne

#### F6 - Fiche Candidat
- Quand on clique sur un candidat : voir tous ses détails, son CV, son historique de messages
- Ajouter une note privée : "Très bon en entretien, disponible lundi"
- Télécharger son CV

#### F7 - Changement de statut + WhatsApp
Quand le recruteur change le statut, le système doit :
1. Mettre à jour le statut en base
2. Générer le message adapté au statut
3. Envoyer le message WhatsApp (V1 : via lien wa.me, V2 : via API automatique)
4. Enregistrer le message dans l'historique

**Messages types :**
- **Nouveau :** "Bonjour [Nom], merci pour ta candidature pour [Poste]. On l'a bien reçue."
- **Entretien :** "Bonjour [Nom], bonne nouvelle ! Tu es retenu pour un entretien pour [Poste]. On t'appelle demain pour la date."
- **Retenu :** "Félicitations [Nom] ! Tu es retenu pour [Poste]."
- **Refusé :** "Bonjour [Nom], merci pour ta candidature pour [Poste]. Malheureusement on ne pourra pas donner suite."
- **Embauché :** "Félicitations [Nom] ! Bienvenue dans l'équipe pour [Poste]."

#### F8 - Historique des messages
- Pour chaque candidat, voir la liste des messages envoyés avec date et contenu.

#### F9 - Authentification Recruteur
- Inscription / Connexion par Email + Mot de passe (Supabase Auth)
- Seul le recruteur connecté voit son dashboard

---

## 5. FONCTIONNALITÉS - V2 (Après MVP, ne pas faire maintenant)

- WhatsApp automatique 100% via WhatsApp Cloud API (sans clic manuel)
- Multi-entreprises : chaque entreprise a son propre espace
- Abonnement payant : Gratuit (10 candidats) / Pro (5000 FCFA/mois, candidats illimités)
- Statistiques : Taux de conversion, temps moyen de recrutement
- Envoi de messages groupés : "Message à tous les candidats en Entretien"
- Export Excel des candidats
- Notifications email pour le recruteur

---

## 6. PARCOURS UTILISATEUR

**Parcours Candidat :**
1. Reçoit lien WhatsApp
2. Ouvre page
3. Remplit formulaire (2 min)
4. Reçoit confirmation WhatsApp
5. Reçoit message à chaque étape

**Parcours Recruteur :**
1. Se connecte
2. Crée une offre
3. Copie le lien
4. Envoie le lien sur WhatsApp / Facebook
5. Reçoit les candidatures dans Kanban
6. Change les statuts
7. Les candidats sont notifiés

---

## 7. ARCHITECTURE TECHNIQUE

| Brique | Technologie | Pourquoi |
| --- | --- | --- |
| Frontend | Next.js 14 (App Router) + Tailwind CSS | Rapide, SEO, facile à déployer |
| Backend / BDD | Supabase (PostgreSQL) | Gratuit, Auth + Storage inclus |
| Hébergement | Vercel | Déploiement automatique depuis GitHub |
| Code | VS Code + GitHub | Versioning |
| WhatsApp | V1 : Lien wa.me / V2 : WhatsApp Cloud API (Meta) | Gratuit pour démarrer |
| Stockage CV | Supabase Storage (bucket `cvs`) | PDF / Images |

---

## 8. BASE DE DONNÉES - SCHEMA SQL

```sql
-- Table offres
create table offres (
  id uuid default gen_random_uuid() primary key,
  titre text not null,
  slug text unique not null,
  description text,
  lieu text default 'Lomé',
  active boolean default true,
  created_at timestamptz default now()
);

-- Table candidats
create table candidats (
  id uuid default gen_random_uuid() primary key,
  offre_id uuid references offres(id),
  nom text not null,
  telephone text not null,
  email text,
  message_candidat text,
  cv_url text,
  statut text default 'nouveau',
  notes text,
  created_at timestamptz default now()
);

-- Table historique WhatsApp
create table messages (
  id uuid default gen_random_uuid() primary key,
  candidat_id uuid references candidats(id) on delete cascade,
  contenu text,
  statut_envoye text,
  created_at timestamptz default now()
);