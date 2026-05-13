# Portfolio – LARE PAK-YENDU ESPERO

Portfolio personnel développé en React.js.

## 🚀 Déploiement sur Vercel (étape par étape)

### 1. Préparer le projet localement

```bash
npm install
npm start   # pour tester en local sur http://localhost:3000
```

### 2. Mettre sur GitHub

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/TON_USERNAME/portfolio.git
git push -u origin main
```

> Remplace `TON_USERNAME` par ton nom d'utilisateur GitHub.

### 3. Déployer sur Vercel

1. Va sur [vercel.com](https://vercel.com) → crée un compte avec GitHub
2. Clique **"New Project"** → sélectionne ton repo `portfolio`
3. Vercel détecte automatiquement React → clique **Deploy**
4. Ton site est en ligne sur : `https://portfolio-ton-username.vercel.app`

### 4. Personnaliser le domaine (optionnel)

Dans les paramètres Vercel → **Domains** → tu peux ajouter ton propre domaine ou modifier le sous-domaine Vercel gratuit.

## 📝 Modifier le contenu

Tout le contenu est dans `src/App.jsx` :
- Modifier `SKILLS` pour les compétences
- Modifier `PROJECTS` pour les projets
- Modifier `EXPERIENCES` pour l'expérience pro
- La section Hero contient ta bio

## 📸 Ajouter ta vraie photo

1. Mets ta photo dans `public/photo.jpg`
2. Dans `App.jsx`, remplace le bloc avatar `JL` par :
```jsx
<img src="/photo.jpg" alt="John Lare" style={{ width:"100%", height:"100%", borderRadius:"50%", objectFit:"cover" }} />
```
