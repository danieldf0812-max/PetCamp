/* Renderização e comportamento do protótipo PetVida. */
(() => {
  const dados = PETVIDA_DATA;
  const estadoAgendamento = {
    tutor: "",
    pet: "",
    servico: "",
    data: "",
    horario: "",
    telefone: ""
  };

  const elementos = {
    form: document.querySelector("#booking-form"),
    formView: document.querySelector("#form-view"),
    reviewView: document.querySelector("#review-view"),
    successView: document.querySelector("#success-view"),
    service: document.querySelector("#service-select"),
    date: document.querySelector("#requested-date"),
    slots: document.querySelector("#time-slots"),
    tutor: document.querySelector("#tutor-name"),
    pet: document.querySelector("#pet-name"),
    phone: document.querySelector("#phone"),
    stepper: [...document.querySelectorAll(".stepper li")]
  };

  function criarElemento(tag, classe, texto) {
    const elemento = document.createElement(tag);
    if (classe) elemento.className = classe;
    if (texto !== undefined) elemento.textContent = texto;
    return elemento;
  }

  function preencherConteudo() {
    document.querySelectorAll("[data-clinic-short]").forEach((item) => { item.textContent = dados.clinic.shortName; });
    document.querySelectorAll("[data-clinic-name]").forEach((item) => { item.textContent = dados.clinic.name; });
    document.querySelectorAll("[data-clinic-location]").forEach((item) => { item.textContent = dados.clinic.location; });
    document.title = `Cuidado veterinário com carinho | ${dados.clinic.shortName}`;
    const serviceGrid = document.querySelector("#service-grid");
    dados.services.forEach((servico) => {
      const card = criarElemento("article", "service-card");
      const imagem = document.createElement("img");
      imagem.src = servico.image;
      imagem.alt = servico.alt;
      imagem.width = 900;
      imagem.height = 600;
      imagem.loading = "lazy";
      imagem.decoding = "async";
      const midia = criarElemento("div", "service-media");
      midia.append(imagem);
      const icone = criarElemento("span", "service-icon");
      icone.setAttribute("aria-hidden", "true");
      const imagemIcone = document.createElement("img");
      imagemIcone.src = servico.icon;
      imagemIcone.alt = "";
      imagemIcone.width = 28;
      imagemIcone.height = 28;
      icone.append(imagemIcone);
      midia.append(icone);
      const conteudo = criarElemento("div", "service-content");
      conteudo.append(criarElemento("h3", "", servico.name), criarElemento("p", "", servico.description));
      const link = criarElemento("a", "button button-outline button-small", "Solicitar este serviço");
      link.href = "#agendamento";
      link.dataset.service = servico.id;
      conteudo.append(link);
      card.append(midia, conteudo);
      serviceGrid.append(card);

      const option = document.createElement("option");
      option.value = servico.id;
      option.textContent = servico.name;
      elementos.service.append(option);
    });

    const stepsGrid = document.querySelector("#steps-grid");
    dados.steps.forEach((etapa, indice) => {
      const card = criarElemento("article", "step-card");
      card.append(criarElemento("span", "step-number", String(indice + 1)));
      const texto = document.createElement("div");
      texto.append(criarElemento("h3", "", etapa.title), criarElemento("p", "", etapa.description));
      card.append(texto);
      stepsGrid.append(card);
    });

    const faqList = document.querySelector("#faq-list");
    dados.faqs.forEach((faq) => {
      const details = document.createElement("details");
      details.append(criarElemento("summary", "", faq.question), criarElemento("p", "", faq.answer));
      faqList.append(details);
    });

    const clinic = dados.clinic;
    document.querySelector("#clinic-address").textContent = clinic.address;
    document.querySelector("#clinic-phone").textContent = clinic.phoneDisplay;
    document.querySelector("#clinic-phone").href = `tel:+${clinic.whatsapp}`;
    document.querySelector("#map-link").href = clinic.mapUrl;
    const hoursMarkup = clinic.hours.map((item) => item.closed ? `${item.days}: fechado` : `${item.days}: ${item.open} às ${item.close}`).join("<br>");
    document.querySelector("#clinic-hours").innerHTML = hoursMarkup;
    document.querySelector("#footer-hours").innerHTML = hoursMarkup;
    document.querySelector("#footer-contact").textContent = `${clinic.phoneDisplay}\n${clinic.address}`;
    document.querySelector("#current-year").textContent = String(new Date().getFullYear());

    const mensagemInicial = `Olá, PetVida! Gostaria de tirar uma dúvida sobre os atendimentos.`;
    document.querySelectorAll("[data-whatsapp-link]").forEach((link) => {
      link.href = montarLinkWhatsApp(mensagemInicial);
      if (!link.getAttribute("aria-label") && link.tagName === "A") link.setAttribute("aria-label", `Conversar com a ${clinic.name} pelo WhatsApp`);
    });
  }

  function montarLinkWhatsApp(mensagem) {
    return `https://wa.me/${dados.clinic.whatsapp}?text=${encodeURIComponent(mensagem)}`;
  }

  function obterDataSenaMadureira() {
    const partes = new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/Rio_Branco", year: "numeric", month: "2-digit", day: "2-digit"
    }).formatToParts(new Date());
    const valores = Object.fromEntries(partes.map((parte) => [parte.type, parte.value]));
    return `${valores.year}-${valores.month}-${valores.day}`;
  }

  function atualizarStatusFuncionamento() {
    const agora = new Date();
    const semana = new Intl.DateTimeFormat("en-US", { timeZone: "America/Rio_Branco", weekday: "short" }).format(agora);
    const hora = Number(new Intl.DateTimeFormat("en-US", { timeZone: "America/Rio_Branco", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(agora).replace(":", ""));
    const diaFechado = semana === "Sun";
    const sabado = semana === "Sat";
    const aberto = !diaFechado && hora >= 800 && hora < (sabado ? 1200 : 1800);
    const status = document.querySelector("#open-status");
    status.classList.toggle("is-closed", !aberto);
    document.querySelector("#open-status-text").textContent = aberto ? "Aberta agora" : "Fechada agora";
  }

  function prepararAnimacoesSuaves() {
    const prefereReducao = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefereReducao || !("IntersectionObserver" in window)) return;
    const itens = document.querySelectorAll(".service-card, .step-card, .booking-card, .contact-card, .faq-list details");
    if (!itens.length) return;
    itens.forEach((item) => item.classList.add("reveal-item"));
    document.documentElement.classList.add("reveal-enabled");
    const observador = new IntersectionObserver((entradas, observer) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        entrada.target.classList.add("is-visible");
        observer.unobserve(entrada.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });
    itens.forEach((item) => observador.observe(item));
  }

  function obterHoraSenaMadureira() {
    return new Intl.DateTimeFormat("en-US", { timeZone: "America/Rio_Branco", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date());
  }

  function mostrarHorarios() {
    elementos.slots.replaceChildren();
    const data = elementos.date.value;
    if (!data) {
      elementos.slots.append(criarElemento("span", "field-hint", "Selecione uma data para ver os horários para solicitar."));
      return;
    }
    if (data < obterDataSenaMadureira()) {
      elementos.slots.append(criarElemento("span", "field-hint", "Selecione uma data de hoje em diante."));
      return;
    }
    const [ano, mes, dia] = data.split("-").map(Number);
    const diaDaSemana = new Date(Date.UTC(ano, mes - 1, dia)).getUTCDay();
    if (diaDaSemana === 0) {
      elementos.slots.append(criarElemento("span", "field-hint", "A clínica não atende aos domingos. Escolha outro dia."));
      return;
    }
    let horarios = diaDaSemana === 6 ? dados.requestTimes.filter((hora) => hora < "12:00") : dados.requestTimes;
    if (data === obterDataSenaMadureira()) horarios = horarios.filter((hora) => hora > obterHoraSenaMadureira());
    if (!horarios.length) {
      elementos.slots.append(criarElemento("span", "field-hint", "Não há mais horários sugeridos para solicitar nesta data. Escolha outro dia."));
      return;
    }
    horarios.forEach((hora, indice) => {
      const wrapper = criarElemento("span", "slot-option");
      const input = document.createElement("input");
      input.type = "radio";
      input.name = "requested-time";
      input.id = `time-${indice}`;
      input.value = hora;
      input.checked = estadoAgendamento.horario === hora;
      input.addEventListener("change", () => {
        estadoAgendamento.horario = input.value;
        limparErro("datetime");
      });
      const label = document.createElement("label");
      label.htmlFor = input.id;
      label.textContent = hora;
      wrapper.append(input, label);
      elementos.slots.append(wrapper);
    });
  }

  function limparErro(campo) {
    const entrada = document.getElementById(campo === "datetime" ? "requested-date" : campo === "tutor" ? "tutor-name" : campo === "pet" ? "pet-name" : campo === "service" ? "service-select" : "phone");
    const mensagem = document.getElementById(`${campo}-error`);
    if (entrada) entrada.removeAttribute("aria-invalid");
    if (mensagem) {
      mensagem.textContent = "";
      mensagem.classList.remove("is-visible");
    }
  }

  function exibirErro(campo, mensagem) {
    const entrada = document.getElementById(campo === "datetime" ? "requested-date" : campo === "tutor" ? "tutor-name" : campo === "pet" ? "pet-name" : campo === "service" ? "service-select" : "phone");
    const aviso = document.getElementById(`${campo}-error`);
    if (entrada) entrada.setAttribute("aria-invalid", "true");
    aviso.textContent = mensagem;
    aviso.classList.add("is-visible");
  }

  function validarFormulario() {
    document.querySelectorAll(".field-error").forEach((aviso) => { aviso.textContent = ""; aviso.classList.remove("is-visible"); });
    document.querySelectorAll("[aria-invalid='true']").forEach((entrada) => entrada.removeAttribute("aria-invalid"));
    const falhas = [];
    if (!elementos.tutor.value.trim()) falhas.push(["tutor", "Informe o nome do tutor."]);
    if (!elementos.pet.value.trim()) falhas.push(["pet", "Informe o nome do seu pet."]);
    if (!elementos.service.value) falhas.push(["service", "Escolha o serviço desejado."]);
    const horaSelecionada = elementos.form.querySelector("input[name='requested-time']:checked");
    if (!elementos.date.value || elementos.date.value < obterDataSenaMadureira() || !horaSelecionada) {
      falhas.push(["datetime", !elementos.date.value || elementos.date.value < obterDataSenaMadureira() ? "Selecione uma data válida." : "Escolha um horário para solicitar."]);
    }
    const telefone = elementos.phone.value.replace(/\D/g, "");
    if (telefone.length < 10 || telefone.length > 11) falhas.push(["phone", "Informe um telefone com DDD, usando 10 ou 11 números."]);
    falhas.forEach(([campo, mensagem]) => exibirErro(campo, mensagem));
    if (falhas.length) {
      const status = document.querySelector("#form-status");
      status.textContent = "Revise os campos indicados para continuar.";
      const primeiraEntrada = document.getElementById(falhas[0][0] === "datetime" ? "requested-date" : falhas[0][0] === "tutor" ? "tutor-name" : falhas[0][0] === "pet" ? "pet-name" : falhas[0][0] === "service" ? "service-select" : "phone");
      primeiraEntrada?.focus();
      return false;
    }
    document.querySelector("#form-status").textContent = "";
    Object.assign(estadoAgendamento, {
      tutor: elementos.tutor.value.trim(),
      pet: elementos.pet.value.trim(),
      servico: elementos.service.value,
      data: elementos.date.value,
      horario: horaSelecionada.value,
      telefone: elementos.phone.value.trim()
    });
    return true;
  }

  function dataPorExtenso(data) {
    const [ano, mes, dia] = data.split("-").map(Number);
    return new Intl.DateTimeFormat("pt-BR", { dateStyle: "long", timeZone: "UTC" }).format(new Date(Date.UTC(ano, mes - 1, dia, 12)));
  }

  function preencherResumo(destino) {
    destino.replaceChildren();
    const servico = dados.services.find((item) => item.id === estadoAgendamento.servico);
    const itens = [
      ["Nome do tutor", estadoAgendamento.tutor],
      ["Nome do pet", estadoAgendamento.pet],
      ["Serviço solicitado", servico?.name || ""],
      ["Data e horário", `${dataPorExtenso(estadoAgendamento.data)} às ${estadoAgendamento.horario}`],
      ["Telefone para contato", estadoAgendamento.telefone]
    ];
    itens.forEach(([rotulo, valor]) => {
      const linha = document.createElement("div");
      linha.className = "summary-row";
      linha.append(criarElemento("dt", "", rotulo), criarElemento("dd", "", valor));
      destino.append(linha);
    });
  }

  function atualizarEtapa(etapa) {
    elementos.stepper.forEach((item, indice) => {
      if (indice + 1 === etapa) item.setAttribute("aria-current", "step");
      else item.removeAttribute("aria-current");
    });
  }

  function mensagemWhatsApp() {
    const servico = dados.services.find((item) => item.id === estadoAgendamento.servico)?.name;
    return [
      `Olá, ${dados.clinic.shortName}! Gostaria de solicitar um agendamento:`,
      `Tutor: ${estadoAgendamento.tutor}`,
      `Pet: ${estadoAgendamento.pet}`,
      `Serviço: ${servico}`,
      `Data e horário desejados: ${dataPorExtenso(estadoAgendamento.data)} às ${estadoAgendamento.horario}`,
      `Telefone para contato: ${estadoAgendamento.telefone}`,
      "Sei que o horário depende da confirmação da equipe."
    ].join("\n");
  }

  function voltarAoFormulario(focar = false) {
    elementos.reviewView.hidden = true;
    elementos.successView.hidden = true;
    elementos.formView.hidden = false;
    atualizarEtapa(1);
    if (focar) elementos.tutor.focus();
  }

  function limparTudo() {
    elementos.form.reset();
    Object.assign(estadoAgendamento, { tutor: "", pet: "", servico: "", data: "", horario: "", telefone: "" });
    document.querySelectorAll(".field-error").forEach((aviso) => { aviso.textContent = ""; aviso.classList.remove("is-visible"); });
    document.querySelectorAll("[aria-invalid='true']").forEach((entrada) => entrada.removeAttribute("aria-invalid"));
    document.querySelector("#form-status").textContent = "";
    mostrarHorarios();
    voltarAoFormulario();
  }

  document.addEventListener("click", (evento) => {
    const link = evento.target.closest("[data-service]");
    if (!link) return;
    elementos.service.value = link.dataset.service;
    estadoAgendamento.servico = link.dataset.service;
  });

  elementos.date.min = obterDataSenaMadureira();
  elementos.date.addEventListener("change", () => {
    estadoAgendamento.data = elementos.date.value;
    estadoAgendamento.horario = "";
    mostrarHorarios();
    limparErro("datetime");
  });
  elementos.service.addEventListener("change", () => limparErro("service"));
  elementos.tutor.addEventListener("input", () => limparErro("tutor"));
  elementos.pet.addEventListener("input", () => limparErro("pet"));
  elementos.phone.addEventListener("input", () => limparErro("phone"));

  elementos.form.addEventListener("submit", (evento) => {
    evento.preventDefault();
    if (!validarFormulario()) return;
    preencherResumo(document.querySelector("#review-summary"));
    elementos.formView.hidden = true;
    elementos.reviewView.hidden = false;
    elementos.successView.hidden = true;
    atualizarEtapa(2);
    document.querySelector("#review-title").focus?.();
    elementos.reviewView.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  document.querySelector("#review-title").tabIndex = -1;
  document.querySelector("#edit-request").addEventListener("click", () => voltarAoFormulario(true));
  document.querySelector("#cancel-review").addEventListener("click", () => {
    if (window.confirm("Deseja cancelar esta solicitação e apagar os dados preenchidos?")) limparTudo();
  });
  document.querySelector("#clear-form").addEventListener("click", () => {
    const preenchido = elementos.tutor.value || elementos.pet.value || elementos.service.value || elementos.date.value || elementos.phone.value;
    if (!preenchido || window.confirm("Deseja limpar todos os dados preenchidos?")) limparTudo();
  });
  document.querySelector("#cancel-request").addEventListener("click", (evento) => {
    const preenchido = elementos.tutor.value || elementos.pet.value || elementos.service.value || elementos.date.value || elementos.phone.value;
    if (preenchido && !window.confirm("Deseja cancelar e apagar os dados preenchidos?")) evento.preventDefault();
    else if (preenchido) limparTudo();
  });
  document.querySelector("#confirm-request").addEventListener("click", () => {
    preencherResumo(document.querySelector("#success-summary"));
    const urlWhatsApp = montarLinkWhatsApp(mensagemWhatsApp());
    const botaoWhatsApp = document.querySelector("#send-whatsapp");
    botaoWhatsApp.href = urlWhatsApp;
    elementos.reviewView.hidden = true;
    elementos.successView.hidden = false;
    atualizarEtapa(3);
    window.open(urlWhatsApp, "_blank", "noopener,noreferrer");
    document.querySelector("#success-title").focus?.();
    elementos.successView.scrollIntoView({ behavior: "smooth", block: "center" });
  });
  document.querySelector("#success-title").tabIndex = -1;
  document.querySelector("#new-request").addEventListener("click", () => {
    limparTudo();
    elementos.formView.scrollIntoView({ behavior: "smooth", block: "center" });
    elementos.tutor.focus();
  });

  preencherConteudo();
  prepararAnimacoesSuaves();
  mostrarHorarios();
  atualizarStatusFuncionamento();
})();
