# /admin de Café Talante — cómo funciona el login

## Las dos capas (no confundirlas)

1. **Pantalla inicial (filtro, no seguridad real).** Pide un usuario y una contraseña
   antes de mostrar Decap CMS. La contraseña **no está escrita en ningún archivo
   del repo ni de este paquete**. En el código solo hay marcadores
   (`__ADMIN_USER__` y `__ADMIN_PASS_SHA256__`) que el workflow de despliegue
   sustituye con los secretos del repo de GitHub. La comparación se hace contra
   el hash SHA-256, nunca contra la contraseña en texto plano.
   Como es una página pública, cualquiera puede leer su código: esta pantalla
   solo disuade, no protege. La protección real es la capa 2.
2. **Login de GitHub con OAuth (la protección real).** Decap CMS guarda cada
   cambio como un commit en el repo `LuisJacoboRoy/webtalante`. Para guardar,
   Decap exige iniciar sesión con una cuenta de GitHub que tenga acceso de
   escritura al repo. Sin ese login, nadie puede crear, editar, eliminar ni
   despublicar nada, aunque pase la pantalla inicial.

## Camino recomendado

Usar las dos capas juntas: la pantalla inicial como filtro y GitHub OAuth como
login real. **No** poner la contraseña en texto plano en ningún archivo, ni
en `admin/index.html`, ni en `gate.js`, ni en ningún commit. Si alguna vez la
contraseña aparece en un archivo del repo, cambiarla de inmediato y reescribir
el historial no basta: hay que darla por comprometida.

## Configurar la pantalla inicial (secretos fuera del repo)

1. En tu computadora, genera el hash SHA-256 de la contraseña (sin escribirla
   en ningún archivo; sustituye `<tu-contraseña>` al teclearla):
   `printf %s '<tu-contraseña>' | sha256sum`
2. En GitHub: repo `LuisJacoboRoy/webtalante` → Settings → Secrets and variables
   → Actions → New repository secret:
   - `BLOG_ADMIN_USER` = el usuario del /admin
   - `BLOG_ADMIN_PASS_SHA256` = el hash del paso 1 (solo el hash, nunca la contraseña)
3. El workflow `.github/workflows/pages.yml` inyecta esos secretos en
   `admin/index.html` / `gate.js` **en el momento de publicar**, sin que
   queden guardados en el repo. Para que esto funcione, GitHub Pages debe
   desplegar con origen **GitHub Actions** (Settings → Pages → Build and
   deployment → Source: GitHub Actions), no directo desde la rama.
4. Si Pages sigue desplegando directo desde la rama, la pantalla inicial se
   salta sola (ver `gate.js`) y queda solo el login de GitHub, que sigue
   siendo la protección real.

## Login de GitHub con OAuth (paso que solo Luis puede hacer)

Decap CMS en un sitio estático necesita una OAuth App de GitHub y un proxy
OAuth (GitHub no acepta el intercambio código→token desde el navegador):

1. Luis crea la OAuth App en GitHub → Settings → Developer settings →
   OAuth Apps → New OAuth App:
   - Application name: `Café Talante Admin`
   - Homepage URL: `https://cafetalante.com`
   - Authorization callback URL: `https://TU-OAUTH-PROXY.example.workers.dev/callback`
     (la URL del proxy del paso 2; se actualiza cuando el proxy esté desplegado)
   - Anotar el Client ID. El Client Secret **no** va al repo.
2. Desplegar el proxy OAuth de `oauth-proxy/worker.js` (Cloudflare Worker,
   plan gratuito): crear el Worker, poner como variables de entorno
   `GITHUB_CLIENT_ID` y `GITHUB_CLIENT_SECRET` (del paso 1), y anotar su URL.
3. Sustituir `TU-OAUTH-PROXY.example.workers.dev` por esa URL en
   `admin/config.yml` (`base_url`) y en la callback URL de la OAuth App.
4. Probar: entrar a `https://cafetalante.com/admin/`, pasar la pantalla
   inicial, pulsar “Login with GitHub” y guardar una nota de prueba.

Sin OAuth App ni proxy, Decap muestra el botón de login pero el login falla:
el /admin no queda usable. No hay atajo sin ese paso.

## Qué puede hacer el propietario en /admin

- Notas y eventos: crear, editar, eliminar y despublicar (campo `publicado`).
  El tipo se elige: nota, evento, reseña o entrevista. Para un evento, el
  schema `Event` solo se activa cuando se completan inicio, fin y lugar.
- Productos: editar nombres, precios y características (los oficiales).
- Team e Historia: editar fichas, premios y menciones (solo verificados, con fuente).
- Cada guardado es un commit en `main` y GitHub Pages republica el sitio solo.

## Qué NO se hizo por seguridad

- No se escribió ninguna contraseña ni usuario en ningún archivo, repo,
  memoria ni reporte.
- No se guardó el hash de ninguna contraseña en este paquete (se genera en el
  despliegue, desde los secretos de GitHub).
- No se inventó un login “propio” con credenciales en el JavaScript público.
- El Client Secret de la OAuth App no está en ningún archivo: vive como
  variable de entorno del Worker.
