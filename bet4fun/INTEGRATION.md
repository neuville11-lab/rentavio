# BET4FUN dentro de Rentavio

La aplicación se sirve desde `/bet4fun/` con sus módulos, estilos, autenticación Supabase y configuración de la API existentes.

## Datos

- Las apuestas guardadas y sincronizadas en Supabase continúan ligadas a las mismas cuentas y deberían aparecer al iniciar sesión.
- Los datos guardados solo en el navegador (localStorage), las importaciones locales de SureBet y las capturas guardadas en IndexedDB pertenecen al origen antiguo y no migran automáticamente al nuevo dominio.
- Las capturas que ya se subieron al almacenamiento privado de Supabase siguen vinculadas a la cuenta.

## Ajustes externos necesarios antes de publicar

1. En Supabase Auth, permitir la URL de retorno `https://rentavio.xyz/bet4fun/` (y el dominio alternativo que se vaya a usar, si aplica).
2. En la configuración del Cloudflare Worker de comprobación, añadir `https://rentavio.xyz` a `ALLOWED_ORIGINS`. El Worker actual solo acepta su origen anterior.
3. Preparar una exportación/importación para datos que permanezcan únicamente en el almacenamiento local si se quiere trasladar ese histórico.

La propuesta está en revisión y no se ha publicado en la web.
