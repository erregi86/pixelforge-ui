# 🚀 PixelForge UI — Build & Publish Guide

Questa guida ti mostra come **buildare il design system** e **publisharlo su NPM**.

---

## 📦 Buildare il Package Localmente

### Step 1: Verifica che tutto funziona

```bash
npm run type-check
```

Se vedi ✅, procedi al prossimo step.

### Step 2: Buildizza il package

```bash
npm run build
```

Questo crea la cartella `dist/` con:
- `dist/index.js` — CommonJS (per Node.js)
- `dist/index.esm.js` — ES Modules (per bundler)
- `dist/index.d.ts` — Type definitions

Controlla che i file siano stati creati:

```bash
ls -la dist/
```

### Step 3: Testa localmente (opzionale)

Se vuoi testare il package prima di publisharlo:

```bash
# In un altro progetto
npm install /percorso/a/pixelforge-ui

# O con link locale
npm link pixelforge-ui
```

---

## 🌍 Publishare su NPM

### Prerequisiti

1. **Crea un account NPM** (se non ce l'hai): https://www.npmjs.com/signup
2. **Login nel terminale**:
   ```bash
   npm login
   ```
   Inserisci username, password, email

3. **Verifica il login**:
   ```bash
   npm whoami
   ```

### Step 1: Aggiorna la versione

Nel `package.json`, cambia la versione (segui [Semantic Versioning](https://semver.org/)):

```json
{
  "name": "@pixelforge/ui",
  "version": "1.0.1"  // major.minor.patch
}
```

Esempi:
- `1.0.0` → `1.0.1` (patch: bugfix)
- `1.0.0` → `1.1.0` (minor: feature nuova)
- `1.0.0` → `2.0.0` (major: breaking changes)

### Step 2: Buildizza

```bash
npm run build
```

### Step 3: Publishizza

```bash
npm publish
```

Se il nome del package è scoped (`@pixelforge/ui`), devi fare:

```bash
npm publish --access public
```

### Step 4: Verifica su NPM

Visita: `https://www.npmjs.com/package/@pixelforge/ui`

Dovresti vedere il tuo package pubblicato! 🎉

---

## 🔄 Updates & Versioning

Quando rilasci un aggiornamento:

```bash
# 1. Modifica i file sorgente
# 2. Aggiorna la versione in package.json
# 3. Buildizza
npm run build
# 4. Publishizza
npm publish
```

### Usa `npm version` per automatizzare (opzionale)

```bash
# Incrementa patch (1.0.0 → 1.0.1)
npm version patch

# Incrementa minor (1.0.0 → 1.1.0)
npm version minor

# Incrementa major (1.0.0 → 2.0.0)
npm version major
```

Questo aggiorna automaticamente `package.json` e crea un commit git.

---

## 🔐 NPM Token (per CI/CD)

Se vuoi automatizzare la publicazione con GitHub Actions:

1. **Vai a**: https://www.npmjs.com/settings/~/tokens
2. **Crea un nuovo token**: "Automation" type
3. **Copia il token**
4. **Su GitHub**: Settings → Secrets → Aggiungi `NPM_TOKEN`
5. **Il workflow `.github/workflows/publish.yml` automaticamente**:
   - Buildizza il package
   - Lo pubblica su NPM quando crei un release

---

## 📝 Commands Recap

```bash
# Development
npm run dev              # Watch mode
npm run type-check      # Type check
npm run build           # Build per produzione
npm run lint            # Lint il codice

# Publishing
npm login               # Login su NPM
npm publish             # Pubblica il package
npm publish --access public  # Scoped package
npm version major|minor|patch  # Aggiorna versione
```

---

## 🐛 Troubleshooting

### "403 Forbidden" on publish
- Verifica di aver fatto `npm login`
- Verifica il nome del package in `package.json`
- Per scoped packages, usa `npm publish --access public`

### "You do not have permission to publish"
- Sei loggato con l'account sbagliato
- Fai `npm logout` e `npm login` di nuovo

### Package non appare su NPM
- Aspetta 5-10 minuti (cache di NPM)
- Verifica la visibilità: `npm info @pixelforge/ui`

---

## 🚀 Prossimi Step

1. **Setup GitHub repo**: `git init && git remote add origin https://github.com/yourusername/pixelforge-ui.git`
2. **Push il codice**: `git push origin main`
3. **Crea un release su GitHub**: Triggers il workflow `publish.yml`
4. **Contribuire**: Accetta PR, tieni il progetto vivo! 🎮

---

**Fatto tutto? Sei pronto a condividere PixelForge UI con il mondo!** 🌟
