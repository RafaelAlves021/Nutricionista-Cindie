(() => {
  "use strict";

  const config = window.CINDIE;
  const um = (seletor) => document.querySelector(seletor);
  const todos = (seletor) => document.querySelectorAll(seletor);
  const celular = window.matchMedia("(max-width: 760px)");

  todos(".mesa img, .capa img").forEach((foto) => {
    const alternativa = () => foto.parentElement.classList.add("sem-imagem");
    foto.addEventListener("error", alternativa);
    if (foto.complete && !foto.naturalWidth) alternativa();
  });

  function navegacao() {
    const menu = um(".menu");
    if (!menu) return;
    const cabecalho = um(".cabecalho");
    const barra = um(".barra");
    const agendar = um("#agendar");
    const contato = um("#contato");
    const aberto = () => menu.getAttribute("aria-expanded") === "true";

    function atualizar() {
      document.body.classList.toggle("rolou", window.scrollY > 4);
      barra.hidden = !celular.matches || aberto()
        || agendar.getBoundingClientRect().bottom > cabecalho.offsetHeight
        || contato.getBoundingClientRect().top <= window.innerHeight;
    }

    function mudarMenu(mostrar) {
      menu.setAttribute("aria-expanded", String(mostrar));
      menu.querySelector("span").textContent = mostrar ? "Fechar menu" : "Menu";
      atualizar();
    }

    menu.hidden = false;
    menu.addEventListener("click", () => mudarMenu(!aberto()));
    document.addEventListener("keydown", (evento) => {
      if (evento.key === "Escape" && aberto()) {
        mudarMenu(false);
        menu.focus();
      }
    });
    document.addEventListener("click", (evento) => {
      if (aberto() && (!cabecalho.contains(evento.target) || evento.target.closest("a"))) mudarMenu(false);
    });
    cabecalho.addEventListener("focusout", (evento) => {
      if (aberto() && evento.relatedTarget && !cabecalho.contains(evento.relatedTarget)) mudarMenu(false);
    });
    celular.addEventListener("change", () => mudarMenu(false));
    window.addEventListener("resize", atualizar);
    window.addEventListener("pageshow", atualizar);
    window.addEventListener("scroll", atualizar, { passive: true });
    atualizar();
  }

  function interesses() {
    const grupo = um(".interesses");
    if (!grupo) return;
    const opcoes = grupo.querySelectorAll("button");
    function escolher(escolha) {
      for (const botao of opcoes) {
        const atual = botao === escolha;
        botao.setAttribute("aria-pressed", String(atual));
        document.getElementById(botao.getAttribute("aria-controls")).hidden = !atual;
      }
    }
    opcoes.forEach((botao) => botao.addEventListener("click", () => escolher(botao)));
    escolher(opcoes[0]);
    grupo.hidden = false;
  }

  function configurarPerfis() {
    const { telefone, instagram, perfilNutrium } = config;
    const numero = telefone.replace(/^\+55(\d{2})(\d{4,5})(\d{4})$/, "($1) $2-$3");
    todos("[data-numero]").forEach((item) => item.textContent = numero);
    todos("[data-telefone]").forEach((item) => item.href = "tel:" + telefone);
    todos("[data-instagram]").forEach((item) => item.href = instagram);
    todos("[data-nutrium]").forEach((item) => item.href = perfilNutrium);
    todos("[data-ano]").forEach((item) => item.textContent = new Date().getFullYear());

    todos("[data-contagem]").forEach((item) => {
      const dado = config.contagens[item.dataset.contagem];
      item.hidden = !dado.exibir;
      if (dado.exibir) {
        item.querySelector("b").textContent = dado.valor;
        item.parentElement.hidden = false;
      }
    });
  }

  function mensagens() {
    const caixa = um(".mensagem");
    const texto = um("#texto-mensagem");
    const resultado = um("#resultado");
    const copiar = um("#copiar-mensagem");

    function mostrar(assunto) {
      texto.textContent = config.mensagens[assunto];
      resultado.textContent = "";
    }
    mostrar("geral");
    caixa.hidden = false;
    if (navigator.clipboard?.writeText) {
      copiar.hidden = false;
      copiar.addEventListener("click", async () => {
        const mensagem = texto.textContent;
        try {
          await navigator.clipboard.writeText(mensagem);
          if (mensagem === texto.textContent) resultado.textContent = "Mensagem copiada.";
        } catch {
          if (mensagem !== texto.textContent) return;
          resultado.textContent = "Selecione a mensagem acima e copie pelo seu dispositivo.";
          const selecao = window.getSelection();
          selecao.selectAllChildren(texto);
        }
      });
    }
    return mostrar;
  }

  function contato() {
    const numero = config.numeroWhatsApp.replace(/\D/g, "");
    const usarWhatsApp = config.whatsappConfirmado === true && /^\d{10,15}$/.test(numero);
    if (um("#aviso-whatsapp")) {
      um("#aviso-whatsapp").hidden = !usarWhatsApp;
      um("#aviso-externo").hidden = !(config.urlPublicaEbook || config.urlListaEspera);
    }
    if (!um("#canais")) return;
    const mostrar = usarWhatsApp ? null : mensagens();
    const espera = um("#lista-espera");
    if (/^https:\/\//.test(config.urlListaEspera)) {
      espera.href = config.urlListaEspera;
      espera.hidden = false;
    }
    um("#whatsapp").hidden = !usarWhatsApp;

    todos("[data-assunto]").forEach((botao) => {
      const assunto = botao.dataset.assunto;
      if (assunto === "ebook" && /^https:\/\//.test(config.urlPublicaEbook)) {
        botao.href = config.urlPublicaEbook;
        botao.querySelector("span").textContent = "Acessar e-book";
      } else if (usarWhatsApp) {
        botao.href = "https://wa.me/" + numero + "?text=" + encodeURIComponent(config.mensagens[assunto]);
        if (assunto === "geral") botao.querySelector("span").textContent = "Agendar pelo WhatsApp";
      } else {
        if (assunto !== "geral") botao.href = "#canais";
        botao.addEventListener("click", () => mostrar(assunto));
      }
    });
    if (mostrar) {
      todos('a[href="#contato"]:not([data-assunto])').forEach((link) => {
        link.addEventListener("click", () => mostrar("geral"));
      });
    }
  }

  navegacao();
  interesses();
  if (config) {
    configurarPerfis();
    contato();
  }
})();
