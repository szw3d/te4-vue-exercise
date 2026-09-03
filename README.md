# TE4 Vue Exercise

Aplikacja sklada sie teraz z frontendu Vue oraz backendu Express podlaczonego do MongoDB Atlas.

## Struktura

```text
te4-vue-exercise/
  backend/            # Express API + Mongoose
  te4-vue-exercise/   # Vue 3 + TypeScript + Vite + TailwindCSS
```

## MongoDB Atlas

1. Utworz cluster w MongoDB Atlas.
2. Dodaj uzytkownika bazy w `Database Access`.
3. W `Network Access` dodaj swoje IP albo testowo `0.0.0.0/0`.
4. Skopiuj connection string w formacie `mongodb+srv://...`.
5. W folderze `backend` utworz plik `.env` na podstawie `.env.example`.

```env
PORT=3000
CLIENT_URL=http://localhost:5173,http://127.0.0.1:5173
MONGODB_URI=mongodb+srv://USER:URL_ENCODED_PASSWORD@cluster-name.mongodb.net/te4-projects?retryWrites=true&w=majority
```

Jesli haslo ma znaki specjalne, zakoduj je URL-owo. Przyklady: `#` jako `%23`, `@` jako `%40`, `%` jako `%25`, `/` jako `%2F`.

## Backend

```bash
cd backend
npm install
npm run dev
```

API bedzie dostepne pod:

```text
http://localhost:3000/api/projects
```

Endpointy:

```text
GET    /api/projects
POST   /api/projects
PATCH  /api/projects/:id
DELETE /api/projects/:id
```

## Frontend

```bash
cd te4-vue-exercise
npm install
npm run dev
```

Frontend domyslnie laczy sie z:

```text
http://localhost:3000/api/projects
```

Jesli chcesz zmienic adres API, utworz w folderze `te4-vue-exercise` plik `.env`:

```env
VITE_API_URL=http://localhost:3000/api/projects
```

## Build

```bash
cd te4-vue-exercise
npm run build
```
