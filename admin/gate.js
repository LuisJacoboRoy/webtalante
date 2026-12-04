/* Pantalla inicial del /admin de Café Talante.
 *
 * SEGURIDAD — leer antes de desplegar:
 * - Aquí NO hay ninguna contraseña escrita. Los valores __ADMIN_USER__ y
 *   __ADMIN_PASS_SHA256__ son MARCADORES que se sustituyen en el despliegue
 *   por el workflow .github/workflows/pages.yml, desde los secretos del repo
 *   de GitHub (BLOG_ADMIN_USER y BLOG_ADMIN_PASS_SHA256). El secreto es solo
 *   el hash SHA-256 de la contraseña, nunca la contraseña en texto plano.
 * - Si los marcadores no se sustituyeron (p. ej. Pages despliega directo
 *   desde la rama, sin el workflow), esta pantalla se salta sola y queda
 *   únicamente el login de GitHub de Decap CMS.
 * - Esta pantalla es un FILTRO INICIAL, no seguridad real: cualquier persona
 *   puede ver el código de una página pública. La protección real es el
 *   login de GitHub con OAuth (Decap CMS): sin una cuenta de GitHub con
 *   acceso de escritura al repo, nadie puede guardar ni publicar nada,
 *   aunque pase esta pantalla. No confiar solo en esta pantalla.
 */
(function () {
  var ADMIN_USER = "__ADMIN_USER__";
  var ADMIN_PASS_SHA256 = "__ADMIN_PASS_SHA256__";
  var gate = document.getElementById("gate");
  var cms = document.getElementById("cms");

  function showCms() {
    gate.style.display = "none";
    cms.style.display = "block";
  }

  // Sin secretos inyectados: no hay pantalla de acceso; queda solo Decap/GitHub.
  if (!ADMIN_USER || ADMIN_USER.indexOf("__ADMIN_") === 0 ||
      !ADMIN_PASS_SHA256 || ADMIN_PASS_SHA256.indexOf("__ADMIN_") === 0) {
    showCms();
    return;
  }

  async function sha256Hex(text) {
    var buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf)).map(function (b) {
      return b.toString(16).padStart(2, "0");
    }).join("");
  }

  document.getElementById("gate-form").addEventListener("submit", async function (e) {
    e.preventDefault();
    var f = e.target;
    var hash = await sha256Hex(f.clave.value);
    if (f.usuario.value === ADMIN_USER && hash === ADMIN_PASS_SHA256.toLowerCase()) {
      sessionStorage.setItem("cafetalante-admin-gate", "ok");
      showCms();
    } else {
      document.getElementById("gate-error").style.display = "block";
    }
  });

  if (sessionStorage.getItem("cafetalante-admin-gate") === "ok") {
    showCms();
  }
})();
