# Evolution API en Render 🚀

Proyecto listo para desplegar en Render con JWT y PostgreSQL.

## Pasos rápidos

1. Crea una base de datos Postgres en Render y copia la DATABASE_URL.
2. Sube este proyecto a GitHub.
3. En Render → New → Web Service → conecta tu repo.
4. Configura las Environment Variables:
   - `PORT`
   - `DATABASE_URL`
   - `JWT_SECRET`
5. Render hará build y te dará una URL pública.
6. Prueba la API:
   - `/health` → estado de la API
   - `/login` → genera token JWT
   - `/users` → requiere token JWT en header Authorization: Bearer <token>
   - `/` → lista todos los endpoints
