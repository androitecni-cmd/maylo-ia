// =========================================================
// MAYLO IA · CONSULTOR 24/7 — LANDING OFICIAL MAYLO IA
// Misma cápsula, tarifas oficiales y puente Conectando IA
// =========================================================

(function () {
  const CONFIG_MAYLO = {
    bridgeUrl:
      "https://script.google.com/macros/s/AKfycbyW3b4Ymb7cyT6-PwBme1zBkm07rPQD8088SSPQ95zqumaSMrd8l8m6Sd8P0HDU20vN/exec",
    demoUrl: "https://maylo.logyxco.com/demo/",
    conectandoUrl: "https://androitecni-cmd.github.io/conectando-ia/",
    origenChat: "Chat Landing Maylo IA",
    claveSesion: "maylo_ia_session_id"
  };

  const PREGUNTAS_RAPIDAS = {
    como_funciona: "¿Cómo trabaja Maylo IA conectado a mi mismo WhatsApp Business?",
    planes_precios: "¿Cuáles son los planes, precios y cómo funcionan los 2 meses de adecuación?",
    integraciones: "¿Qué integraciones incluye sin costo adicional (pagos, catálogo, citas)?",
    demo_24h: "Quiero probar la demo de 24 horas o agendar para mi negocio."
  };

  const historial = [];

  function obtenerSessionId() {
    try {
      let sid = sessionStorage.getItem(CONFIG_MAYLO.claveSesion);
      if (!sid) {
        sid = "mia_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6);
        sessionStorage.setItem(CONFIG_MAYLO.claveSesion, sid);
      }
      return sid;
    } catch {
      return "mia_" + Date.now().toString(36);
    }
  }

  function horaCorta() {
    const d = new Date();
    return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
  }

  function escaparHtml(texto) {
    return String(texto || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function formatearRespuesta(texto) {
    let html = escaparHtml(texto).trim();
    html = html
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.*?)\*/g, "<em>$1</em>")
      .replace(/^#{1,4}\s+(.+)$/gm, "<strong>$1</strong>")
      .replace(/^[*-]\s+(.+)$/gm, "• $1")
      .replace(/\n{2,}/g, "<br><br>")
      .replace(/\n/g, "<br>");
    return html;
  }

  function construirPromptMaestro() {
    return `Eres Maylo, consultor comercial con inteligencia artificial de Conectando IA (distribuidor oficial de Maylo IA de LOGYX Studio en Colombia).

ESTILO:
- Respuestas ágiles estilo WhatsApp: 2 a 4 líneas cortas (máximo 4 viñetas breves si comparas planes).
- Nunca menciones nombres internos de modelos ni proveedores de IA. Nunca digas "dos meses gratis": siempre di "dos meses de adecuación incluidos en la instalación". En Maylo Chat di "sin límite de usuarios".

CONOCIMIENTO OFICIAL DE MAYLO IA:
- Trabaja 24/7 en tu mismo número de WhatsApp Business (sigues usando tu celular y tus estados). Escucha notas de voz, lee fotos/comprobantes, cotiza y agenda.
- Todo plan incluye 3 integraciones a elegir (sin costo extra): verificación real de transferencias bancarias, catálogo conectado a Google Drive, agendamiento inteligente de citas y medición de anuncios en Facebook/Instagram. Además incluye informe mensual de mercadeo y redacción legal a medida (política de datos y términos).
- Instalación de Maylo con IA: **$2.000.000 COP** en 2 pagos ($1.000.000 al firmar y $1.000.000 en la entrega oficial). Incluye 2 meses de adecuación desde la entrega: Mes 1 en $0; Mes 2 en $0 hasta 3.000 respuestas (si pasa, $93 por respuesta extra sin superar el techo del plan que más convenga).
- Planes mensuales desde el mes 3 (sin cláusula de permanencia):
  • Esencial: $280.000/mes (3.000 respuestas / ~500 chats)
  • Impulso: $390.000/mes (6.000 respuestas / ~1.000 chats)
  • Crecimiento: $525.000/mes (10.000 respuestas / ~1.600 chats)
  • Pro: $980.000/mes (25.000 respuestas / ~4.000 chats)
- Opción Maylo Chat (solo bandeja humana multiagente sin IA): $600.000 instalación + $119.000/mes desde el mes 2, sin límite de usuarios. Si sube a Maylo IA dentro de 12 meses se reconocen los $600.000.
- Demo 24 horas disponible en: ${CONFIG_MAYLO.demoUrl}.
- También hace parte del ecosistema Conectando IA (${CONFIG_MAYLO.conectandoUrl}) junto a Dante, Urban, Social Link, Visual Cut y Némesis 2.

ENRUTAMIENTO:
- Cuando quieran contratar, probar la demo 24h o hablar con un asesor, pídeles nombre, giro de su negocio, chats aproximados al día y WhatsApp.`;
  }

  function responderLocal(textoUsuario) {
    const t = String(textoUsuario || "").trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (/^(hola|buenas|buenos dias|buenas tardes|buenas noches|buen dia|hey|que tal)\b/.test(t) && t.length < 30) {
      return "¡Hola! Soy <strong>Maylo</strong>, empleado digital con IA de <strong>Conectando IA</strong> 👋 Cuéntame, ¿a qué se dedica tu negocio y cuántos mensajes recibes al día?";
    }
    if (t.includes("precio") || t.includes("plan") || t.includes("costo") || t.includes("cuanto") || t.includes("adecuacion")) {
      return "Así funciona la inversión oficial de <strong>Maylo con IA</strong>:<br><br>• <strong>Instalación:</strong> $2.000.000 COP en 2 pagos ($1.000.000 al firmar + $1.000.000 al entregar), con 2 meses de adecuación incluidos.<br>• <strong>Planes desde mes 3:</strong> Esencial ($280.000), Impulso ($390.000), Crecimiento ($525.000) o Pro ($980.000).<br>• <strong>Sin permanencia.</strong> ¿Cuántos chats diarios atiendes para recomendarte tu plan?";
    }
    if (t.includes("integracion") || t.includes("banco") || t.includes("catalogo") || t.includes("cita") || t.includes("drive")) {
      return "Todo plan de <strong>Maylo con IA</strong> incluye 3 integraciones a elegir sin costo extra:<br><br>• <strong>Verificación real de pagos</strong> contra comprobantes falsos.<br>• <strong>Catálogo en Google Drive</strong> con fotos por referencia.<br>• <strong>Agenda de citas</strong> con recordatorios y medición de anuncios.<br><br>¿Cuál de estas te ahorraría más tiempo hoy?";
    }
    if (t.includes("demo") || t.includes("24") || t.includes("agendar") || t.includes("contratar") || t.includes("asesor")) {
      return "¡Puedes vivir la experiencia de <strong>demo de 24 horas</strong>! Déjame aquí tu <strong>nombre</strong>, <strong>negocio</strong> y <strong>WhatsApp</strong>, o <a href=\"" + CONFIG_MAYLO.demoUrl + "\" target=\"_blank\" rel=\"noopener\" style=\"color:#7ee8fa;text-decoration:underline;font-weight:700;\">solicítala directamente aquí ↗</a>.";
    }
    if (/(?:\+?57[\s-]?)?3\d{2}[\s-]?\d{3}[\s-]?\d{4}|\d{7,10}/.test(t)) {
      return "¡Perfecto! Dejé tus datos registrados para que nuestro equipo de <strong>Conectando IA</strong> te contacte muy pronto. ✅";
    }
    return "Atiendo tus clientes <strong>24/7 en tu mismo WhatsApp Business</strong>: escucho voz, leo fotos, cotizo, verifico transferencias y agendo citas sin pausas.<br><br>¿Quieres ver los planes oficiales o simular cómo atendería tu negocio?";
  }

  function extraerCliente(extra) {
    const datos = Object.assign({ nicho: "Maylo IA 24/7" }, extra || {});
    const textosUsuario = historial.filter((m) => m.role !== "model").map((m) => String(m.text || "").trim());
    const unido = textosUsuario.join(" | ");
    if (!datos.whatsapp && !datos.telefono) {
      const mTel = unido.match(/(?:\+?57[\s-]?)?(?:3\d{2}[\s-]?\d{3}[\s-]?\d{4}|\d{7,10})/);
      if (mTel) { datos.whatsapp = mTel[0].trim(); datos.telefono = mTel[0].trim(); }
    }
    if (!datos.representante) {
      const mNom = unido.match(/(?:me llamo|mi nombre es|soy)\s+([A-ZÁÉÍÓÚÑa-záéíóúñ]+(?:\s+[A-ZÁÉÍÓÚÑa-záéíóúñ]+){0,2})/i);
      if (mNom && !/^(un|una|el|la|de|cliente|dueno|dueño)\b/i.test(mNom[1].trim())) datos.representante = mNom[1].trim();
    }
    if (!datos.resumen && textosUsuario.length > 0) datos.resumen = textosUsuario.slice(0, 4).join(" · ").slice(0, 280);
    return datos;
  }

  async function guardarLeadEnDrive(origen, datosExtra) {
    const payload = {
      action: "save_lead",
      sessionId: obtenerSessionId(),
      origen: origen || "Formulario Landing Maylo IA",
      cliente: extraerCliente(datosExtra),
      history: historial.slice()
    };
    try {
      const resp = await fetch(CONFIG_MAYLO.bridgeUrl, {
        method: "POST",
        keepalive: true,
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });
      if (resp.ok) return { ok: true };
    } catch {
      try {
        await fetch(CONFIG_MAYLO.bridgeUrl, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload)
        });
        return { ok: true, modoFallback: true };
      } catch {
        return { ok: false };
      }
    }
    return { ok: false };
  }

  window.guardarLeadMayloIA = function (datosForm) {
    return guardarLeadEnDrive((datosForm && datosForm.origen) || "Formulario Landing Maylo IA", datosForm || {});
  };

  async function consultarMaylo(mensaje) {
    historial.push({ role: "user", text: mensaje, time: horaCorta() });
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 13000);
    try {
      const resp = await fetch(CONFIG_MAYLO.bridgeUrl, {
        method: "POST",
        signal: controller.signal,
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "chat",
          sessionId: obtenerSessionId(),
          origen: CONFIG_MAYLO.origenChat,
          cliente: extraerCliente(),
          systemPrompt: construirPromptMaestro(),
          history: historial.slice(-18),
          message: mensaje
        })
      });
      clearTimeout(timer);
      if (resp.ok) {
        const data = await resp.json();
        if (data && data.reply) {
          historial.push({ role: "model", text: data.raw || data.reply, time: horaCorta() });
          return /<(strong|br|a|ul|li|em)\b/i.test(data.reply) ? data.reply : formatearRespuesta(data.reply);
        }
      }
    } catch {
      clearTimeout(timer);
    }
    const local = responderLocal(mensaje);
    historial.push({ role: "model", text: local.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(), time: horaCorta() });
    guardarLeadEnDrive(CONFIG_MAYLO.origenChat);
    return local;
  }

  document.addEventListener("DOMContentLoaded", () => {
    const panel = document.getElementById("mayloPanel");
    const fab = document.getElementById("mayloFab");
    const closeBtn = document.getElementById("mayloCloseBtn");
    const body = document.getElementById("mayloWidgetBody");
    const status = document.getElementById("mayloWidgetStatus");
    const quickPrompts = document.getElementById("mayloQuickPrompts");
    const form = document.getElementById("mayloChatForm");
    const input = document.getElementById("mayloChatInput");
    const goContactBtn = document.getElementById("mayloGoContact");
    if (!panel || !fab || !body) return;

    let iniciado = false;
    let enviando = false;

    function addMsg(quien, html) {
      const div = document.createElement("div");
      div.className = "wa-msg " + quien;
      div.innerHTML = html + '<span class="wa-time">Ahora</span>';
      body.appendChild(div);
      if (quien === "maylo" && body.children.length <= 1) body.scrollTop = 0;
      else requestAnimationFrame(() => body.scrollTo({ top: body.scrollHeight, behavior: "smooth" }));
    }

    function addTyping() {
      const div = document.createElement("div");
      div.className = "wa-typing";
      div.innerHTML = "<span></span><span></span><span></span>";
      body.appendChild(div);
      body.scrollTop = body.scrollHeight;
      return div;
    }

    function ocultarCapsulas() {
      if (quickPrompts && !quickPrompts.classList.contains("is-hidden")) {
        quickPrompts.classList.add("is-hidden");
        quickPrompts.setAttribute("aria-hidden", "true");
        setTimeout(() => { quickPrompts.style.display = "none"; }, 240);
      }
      panel.classList.add("chat-started");
    }

    function abrir() {
      panel.classList.add("open");
      panel.setAttribute("aria-hidden", "false");
      fab.setAttribute("aria-expanded", "true");
      if (!iniciado) {
        iniciado = true;
        addMsg(
          "maylo",
          "¡Hola! Soy <strong>Maylo</strong>, consultor con IA de <strong>Conectando IA</strong> 👋 Cuéntame sobre tu negocio para mostrarte cómo atiendo tus ventas 24/7 en tu mismo WhatsApp Business o explicarte los planes oficiales."
        );
      }
      if (input) setTimeout(() => input.focus(), 180);
    }

    function cerrar() {
      panel.classList.remove("open");
      panel.setAttribute("aria-hidden", "true");
      fab.setAttribute("aria-expanded", "false");
    }

    async function enviar(texto) {
      const limpio = String(texto || "").trim();
      if (!limpio || enviando) return;
      enviando = true;
      ocultarCapsulas();
      addMsg("client", escaparHtml(limpio));
      if (status) status.textContent = "Maylo está respondiendo...";
      const typing = addTyping();
      try {
        const r = await consultarMaylo(limpio);
        if (typing) typing.remove();
        if (status) status.textContent = "En línea • Consultor IA 24/7";
        addMsg("maylo", r);
      } finally {
        enviando = false;
      }
    }

    fab.addEventListener("click", () => (panel.classList.contains("open") ? cerrar() : abrir()));
    if (closeBtn) closeBtn.addEventListener("click", cerrar);
    if (quickPrompts) {
      quickPrompts.querySelectorAll("[data-scenario]").forEach((btn) => {
        btn.addEventListener("click", () => enviar(PREGUNTAS_RAPIDAS[btn.getAttribute("data-scenario")] || btn.textContent.trim()));
      });
    }
    if (form && input) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const t = input.value.trim();
        if (!t) return;
        input.value = "";
        enviar(t);
      });
    }
    if (goContactBtn) {
      goContactBtn.addEventListener("click", (e) => {
        e.preventDefault();
        cerrar();
        const target = document.getElementById("contacto");
        if (target) target.scrollIntoView({ behavior: "smooth" });
        const nameInput = document.getElementById("mNombre");
        if (nameInput) setTimeout(() => nameInput.focus(), 450);
      });
    }
  });
})();
