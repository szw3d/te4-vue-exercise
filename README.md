# TE4 Vue Exercise

Applikationen består av en Vue-frontend och en Express-backend ansluten till MongoDB Atlas.

## Struktur

```text
te4-vue-exercise/
  backend/            # Express API + Mongoose
  te4-vue-exercise/   # Vue 3 + TypeScript + Vite + TailwindCSS
```

## MongoDB Atlas

1. Skapa ett kluster i MongoDB Atlas.
2. Lägg till en databasanvändare under `Database Access`.
3. Lägg till din IP-adress under `Network Access`, eller använd tillfälligt `0.0.0.0/0`.
4. Kopiera anslutningssträngen i formatet `mongodb+srv://...`.
5. Skapa filen `.env` i mappen `backend` från `.env.example`.

```env
PORT=3000
CLIENT_URL=http://localhost:5173,http://127.0.0.1:5173
MONGODB_URI=mongodb+srv://USER:URL_ENCODED_PASSWORD@cluster-name.mongodb.net/te4-projects?retryWrites=true&w=majority
SESSION_SECRET=byt-den-har-mot-en-lang-slumpmassig-hemlighet
```

Om lösenordet innehåller specialtecken ska du URL-koda dem. Exempel: `#` som `%23`, `@` som `%40`, `%` som `%25` och `/` som `%2F`.

## Backend

```bash
cd backend
npm install
npm run dev
```

API:et finns på:

```text
http://localhost:3000/api/projects
```

Ändpunkter:

```text
GET    /api/projects
POST   /api/projects
PATCH  /api/projects/:id
DELETE /api/projects/:id
```

## Autentisering och tvåstegsverifiering

Backendens formulärdata kan skickas som vanlig HTML-formulärdata (`application/x-www-form-urlencoded`) eller JSON. Express läser båda via `req.body`, vilket motsvarar Flask `request.form` för formulärfält.

Auth-endpoints:

```text
POST /api/auth/register
POST /api/auth/login
POST /api/auth/verify-2fa
GET  /api/auth/me
POST /api/auth/setup-2fa
POST /api/auth/enable-2fa
POST /api/auth/logout
```

Lösenord lagras endast som bcrypt-hashar. När tvåstegsverifiering har aktiverats kräver varje inloggning både lösenord och en sexsiffrig TOTP-kod. Sessionerna sparas i MongoDB och projekt-endpointsen kräver en aktiv session.

## Frontend

```bash
cd te4-vue-exercise
npm install
npm run dev
```

Frontend-appen ansluter som standard till:

```text
http://localhost:3000/api/projects
```

Om du vill ändra API-adressen skapar du filen `.env` i mappen `te4-vue-exercise`:

```env
VITE_API_URL=http://localhost:3000/api/projects
```

## Bygg

```bash
cd te4-vue-exercise
npm run build
```
