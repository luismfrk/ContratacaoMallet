const form = document.getElementById("dfd-form");
const tipoSelect = document.getElementById("tipo");
const contratadaFields = document.getElementById("contratada-fields");
const statusBox = document.getElementById("status");
const submitButton = document.getElementById("submit-button");
const previewSection = document.getElementById("preview-section");
const resultadoBox = document.getElementById("resultado");
const previewMode = document.getElementById("preview-mode");
const downloadButton = document.getElementById("download-button");
const dfdModule = document.getElementById("dfd-module");
const etpModule = document.getElementById("etp-module");
const showDfd = document.getElementById("show-dfd");
const showEtp = document.getElementById("show-etp");
const etpForm = document.getElementById("etp-form");
const etpItems = document.getElementById("etp-items");
const addEtpItem = document.getElementById("add-etp-item");
const etpStatus = document.getElementById("etp-status");
const etpSubmit = document.getElementById("etp-submit");
const etpPreview = document.getElementById("etp-preview");
const etpResult = document.getElementById("etp-result");
const etpDownload = document.getElementById("etp-download");
const showEtpCompras = document.getElementById("show-etp-compras");
const showEtpObras = document.getElementById("show-etp-obras");
const etpObrasForm = document.getElementById("etp-obras-form");
const etpObrasStatus = document.getElementById("etp-obras-status");
const etpObrasSubmit = document.getElementById("etp-obras-submit");
const etpObrasPreview = document.getElementById("etp-obras-preview");
const etpObrasResult = document.getElementById("etp-obras-result");
const etpObrasDownload = document.getElementById("etp-obras-download");
const showTr = document.getElementById("show-tr");
const trModule = document.getElementById("tr-module");
const showDfpp = document.getElementById("show-dfpp");
const dfppModule = document.getElementById("dfpp-module");
const dfppForm = document.getElementById("dfpp-form");
const dfppStatus = document.getElementById("dfpp-status");
const dfppSubmit = document.getElementById("dfpp-submit");
const dfppPreview = document.getElementById("dfpp-preview");
const dfppResult = document.getElementById("dfpp-result");
const dfppDownload = document.getElementById("dfpp-download");
const saveDfpp = document.getElementById("save-dfpp");
const showRequisicao = document.getElementById("show-requisicao");
const showAiWorkspace = document.getElementById("show-ai-workspace");
const aiWorkspaceModule = document.getElementById("ai-workspace-module");
const requisicaoModule = document.getElementById("requisicao-module");
const requisicaoForm = document.getElementById("requisicao-form");
const requisicaoArquivo = document.getElementById("requisicao-arquivo");
const requisicaoItens = document.getElementById("requisicao-itens");
const requisicaoResumo = document.getElementById("requisicao-resumo");
const requisicaoStatus = document.getElementById("requisicao-status");
const requisicaoDownload = document.getElementById("requisicao-download");
const requisicaoTipo = document.getElementById("requisicao-tipo");
const pneuSelecao = document.getElementById("pneu-selecao");
const pneuNumeros = document.getElementById("pneu-numeros");
const pneuFornecedores = document.getElementById("pneu-fornecedores");
const construcaoSaldo = document.getElementById("construcao-saldo");
const construcaoSaldoArquivo = document.getElementById("construcao-saldo-arquivo");
const construcaoLote = document.getElementById("construcao-lote");
const trForm = document.getElementById("tr-form");
const trTipo = document.getElementById("tr-tipo");
const trFornecedor = document.getElementById("tr-fornecedor");
const trItemsFieldset = document.getElementById("tr-items-fieldset");
const trItems = document.getElementById("tr-items");
const addTrItem = document.getElementById("add-tr-item");
const trStatus = document.getElementById("tr-status");
const trSubmit = document.getElementById("tr-submit");
const trPreview = document.getElementById("tr-preview");
const trResult = document.getElementById("tr-result");
const trDownload = document.getElementById("tr-download");
const currentContract = document.getElementById("current-contract");
const currentSecretariat = document.getElementById("current-secretariat");
const newContractTitle = document.getElementById("new-contract-title");
const newContractObject = document.getElementById("new-contract-object");
const createContract = document.getElementById("create-contract");
const documentHistory = document.getElementById("document-history");
const workspaceStatus = document.getElementById("workspace-status");
const saveDfd = document.getElementById("save-dfd");
const saveEtp = document.getElementById("save-etp");
const saveEtpObras = document.getElementById("save-etp-obras");
const saveTr = document.getElementById("save-tr");
const authOverlay = document.getElementById("auth-overlay");
const authForm = document.getElementById("auth-form");
const authTitle = document.getElementById("auth-title");
const authDescription = document.getElementById("auth-description");
const authNameField = document.getElementById("auth-name-field");
const authName = document.getElementById("auth-name");
const authLogin = document.getElementById("auth-login");
const authPassword = document.getElementById("auth-password");
const authConfirmField = document.getElementById("auth-confirm-field");
const authConfirmPassword = document.getElementById("auth-confirm-password");
const authPasswordHelp = document.getElementById("auth-password-help");
const authStatus = document.getElementById("auth-status");
const authSubmit = document.getElementById("auth-submit");
const currentUserName = document.getElementById("current-user-name");
const workspaceUserName = document.getElementById("workspace-user-name");
const secretariatSelectLabel = document.getElementById("secretariat-select-label");
const fixedSecretariat = document.getElementById("fixed-secretariat");
const fixedSecretariatName = document.getElementById("fixed-secretariat-name");
const userChip = document.getElementById("user-chip");
const logoutButton = document.getElementById("logout-button");
const manageUsers = document.getElementById("manage-users");
const usersOverlay = document.getElementById("users-overlay");
const closeUsers = document.getElementById("close-users");
const usersList = document.getElementById("users-list");
const userForm = document.getElementById("user-form");
const newUserName = document.getElementById("new-user-name");
const newUserLogin = document.getElementById("new-user-login");
const newUserPassword = document.getElementById("new-user-password");
const newUserRole = document.getElementById("new-user-role");
const newUserSecretariat = document.getElementById("new-user-secretariat");
const editUserId = document.getElementById("edit-user-id");
const editUserActive = document.getElementById("edit-user-active");
const editUserPassword = document.getElementById("edit-user-password");
const saveUserButton = document.getElementById("save-user-button");
const cancelUserEdit = document.getElementById("cancel-user-edit");
const userStatus = document.getElementById("user-status");
const loginTab = document.getElementById("login-tab");
const registerTab = document.getElementById("register-tab");
const authCarousel = document.getElementById("auth-carousel");
const carouselSlides = [...authCarousel.querySelectorAll(".carousel-slide")];
const carouselDots = [...authCarousel.querySelectorAll(".carousel-dots button")];
let carouselIndex = 0;
let carouselTimer = null;

function mostrarFoto(indice) {
  carouselIndex = (indice + carouselSlides.length) % carouselSlides.length;
  carouselSlides.forEach((slide, posicao) => slide.classList.toggle("active", posicao === carouselIndex));
  carouselDots.forEach((dot, posicao) => {
    const ativo = posicao === carouselIndex;
    dot.classList.toggle("active", ativo);
    dot.toggleAttribute("aria-current", ativo);
  });
}

function iniciarCarousel() {
  clearInterval(carouselTimer);
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    carouselTimer = setInterval(() => mostrarFoto(carouselIndex + 1), 5500);
  }
}

authCarousel.querySelector(".previous").addEventListener("click", () => { mostrarFoto(carouselIndex - 1); iniciarCarousel(); });
authCarousel.querySelector(".next").addEventListener("click", () => { mostrarFoto(carouselIndex + 1); iniciarCarousel(); });
carouselDots.forEach((dot, indice) => dot.addEventListener("click", () => { mostrarFoto(indice); iniciarCarousel(); }));
authCarousel.addEventListener("mouseenter", () => clearInterval(carouselTimer));
authCarousel.addEventListener("mouseleave", iniciarCarousel);
authCarousel.addEventListener("focusin", () => clearInterval(carouselTimer));
authCarousel.addEventListener("focusout", iniciarCarousel);
iniciarCarousel();

let tiposDFD = [];
let ultimaSolicitacao = null;
let ultimoETP = null;
let ultimoETPObras = null;
let tiposTR = [];
let ultimoTR = null;
let ultimoDFPP = null;
let itensRequisicao = [];
let gruposRequisicao = {};
let metadadosRequisicao = {};
let catalogoPneus = [];
let lotesConstrucao = [];

const palavrasLotesConstrucao = {
  "materiais hidraulicos": ["tubo pvc", "joelho", "luva", "sifao", "registro", "torneira", "caixa de gordura", "hidraulic"],
  "materiais eletricos": ["lampada", "tomada", "interruptor", "plafon", "fio", "cabo", "disjuntor", "soquete", "eletric"],
  "materiais de pintura": ["tinta", "massa acrilica", "rolo", "garfo gaiola", "pincel", "verniz", "solvente", "selador", "base acr", "lixa"],
  "materiais estruturais": ["parafuso", "bucha", "prego", "chumbador", "cimento", "cal", "argamassa", "tijolo", "bloco"],
  "ferramentais": ["broca", "martelo", "alicate", "chave", "serrote", "disco de corte", "trena"],
  "madeiras": ["madeira", "tabua", "caibro", "ripa", "compensado"],
  "cobertura": ["telha", "cumeeira", "calha"],
  "perfis metalicos e telas": ["perfil", "tela", "vergalhao"],
  "esquadrias metalicas e funilaria": ["porta metalica", "janela metalica", "rufo"],
  "acabamento interno e externo": ["piso", "revestimento", "rodape", "rejunte"],
  "artefatos de cimento": ["meio fio", "paver", "palanque de concreto"],
};

function normalizarTextoConstrucao(valor) {
  return String(valor || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function identificarLotesDosItens() {
  if (requisicaoTipo.value !== "material_construcao" || !lotesConstrucao.length || !itensRequisicao.length) return;
  const grupos = {};
  itensRequisicao.forEach((item) => {
    const descricao = normalizarTextoConstrucao(item.descricao);
    const categoria = Object.entries(palavrasLotesConstrucao)
      .find(([, palavras]) => palavras.some((palavra) => descricao.includes(palavra)))?.[0] || "";
    item.categoria_lote = categoria;
    if (categoria) (grupos[categoria] ||= []).push(item);
  });
  Object.entries(grupos).forEach(([categoria, itens]) => {
    const total = itens.reduce((soma, item) => soma + Number(item.quantidade) * Number(item.valor_unitario), 0);
    const candidatos = lotesConstrucao
      .filter((lote) => normalizarTextoConstrucao(lote.descricao).includes(categoria))
      .sort((a, b) => Number(a.numero) - Number(b.numero));
    const escolhido = candidatos.find((lote) => Number(lote.saldo_valor) >= total) || candidatos.at(-1);
    itens.forEach((item) => { item.lote_identificado = escolhido || null; });
  });
  const identificados = [...new Map(itensRequisicao.filter((item) => item.lote_identificado)
    .map((item) => [`${item.lote_identificado.contrato}-${item.lote_identificado.numero}`, item.lote_identificado])).values()];
  if (identificados.length) {
    const primeiro = lotesConstrucao.indexOf(identificados[0]);
    if (primeiro >= 0) construcaoLote.value = String(primeiro);
  }
  desenharItensRequisicao();
  const naoIdentificados = itensRequisicao.filter((item) => !item.lote_identificado).length;
  requisicaoResumo.textContent = `${itensRequisicao.length} item(ns) · ${identificados.length} lote(s) identificado(s)`
    + (naoIdentificados ? ` · ${naoIdentificados} item(ns) precisam de conferência` : "");
}
let modoAcesso = "login";
let primeiroUsuarioPendente = false;
let usuarioAtual = null;
let moduloAtual = null;
let contratacoesDisponiveis = [];

const fetchOriginal = window.fetch.bind(window);
window.fetch = async (input, options) => {
  const response = await fetchOriginal(input, options);
  const endereco = typeof input === "string" ? input : input.url;
  const rotaAutenticacao = endereco.includes("/api/auth/");
  if (response.status === 401 && !rotaAutenticacao) {
    usuarioAtual = null;
    userChip.classList.add("hidden");
    logoutButton.classList.add("hidden");
    manageUsers.classList.add("hidden");
    configurarTelaAcesso(false);
    authStatus.textContent = "Sua sessão expirou. Entre novamente.";
    authStatus.className = "status error";
  }
  return response;
};

newUserRole.addEventListener("change", () => {
  const administrador = newUserRole.value === "admin";
  newUserSecretariat.disabled = administrador;
  newUserSecretariat.required = !administrador;
  if (administrador) newUserSecretariat.value = "";
});

function mostrarModulo(nome) {
  moduloAtual = nome;
  dfdModule.classList.toggle("hidden", nome !== "dfd");
  etpModule.classList.toggle("hidden", nome !== "etp");
  trModule.classList.toggle("hidden", nome !== "tr");
  dfppModule.classList.toggle("hidden", nome !== "dfpp");
  requisicaoModule.classList.toggle("hidden", nome !== "requisicao");
  aiWorkspaceModule.classList.toggle("hidden", nome !== "ai-workspace");
  showDfd.classList.toggle("active", nome === "dfd");
  showEtp.classList.toggle("active", nome === "etp");
  showTr.classList.toggle("active", nome === "tr");
  showDfpp.classList.toggle("active", nome === "dfpp");
  showRequisicao.classList.toggle("active", nome === "requisicao");
  showAiWorkspace.classList.toggle("active", nome === "ai-workspace");
}

function alternarModulo(nome) {
  if (nome === "requisicao" && currentSecretariat.value) {
    document.getElementById("requisicao-destino").value = `SECRETARIA MUNICIPAL DE ${currentSecretariat.value.toUpperCase()}`;
    document.getElementById("requisicao-fonte").value = currentSecretariat.value === "Educação"
      ? "1000/ 1104 / 3104 / 1103"
      : "";
  }
  mostrarModulo(moduloAtual === nome ? null : nome);
}

showDfd.addEventListener("click", () => alternarModulo("dfd"));
showEtp.addEventListener("click", () => alternarModulo("etp"));
showTr.addEventListener("click", () => alternarModulo("tr"));
showDfpp.addEventListener("click", () => alternarModulo("dfpp"));
showRequisicao.addEventListener("click", () => alternarModulo("requisicao"));
showAiWorkspace.addEventListener("click", () => alternarModulo("ai-workspace"));

function mostrarTipoETP(tipo) {
  const compras = tipo === "compras";
  etpForm.classList.toggle("hidden", !compras);
  etpPreview.classList.toggle("hidden", !compras || !ultimoETP);
  etpObrasForm.classList.toggle("hidden", compras);
  etpObrasPreview.classList.toggle("hidden", compras || !ultimoETPObras);
  showEtpCompras.classList.toggle("active", compras);
  showEtpObras.classList.toggle("active", !compras);
}

showEtpCompras.addEventListener("click", () => mostrarTipoETP("compras"));
showEtpObras.addEventListener("click", () => mostrarTipoETP("obras"));

function configurarCamposContratada() {
  const tipo = tiposDFD.find((item) => item.id === tipoSelect.value);
  const obrigatorio = Boolean(tipo?.exige_contratada);
  contratadaFields.classList.toggle("hidden", !obrigatorio);
  contratadaFields.querySelectorAll("input").forEach((input) => {
    input.required = obrigatorio;
  });
}

async function carregarTipos() {
  try {
    const response = await fetch("/api/dfd/tipos");
    if (!response.ok) throw new Error("Não foi possível carregar os tipos de DFD.");
    const payload = await response.json();
    tiposDFD = payload.tipos;
    tipoSelect.innerHTML =
      '<option value="">Selecione...</option>' +
      tiposDFD
        .map((tipo) => `<option value="${tipo.id}">${tipo.titulo} — ${tipo.anexo}</option>`)
        .join("");
  } catch (error) {
    tipoSelect.innerHTML = '<option value="">Tipos indisponíveis</option>';
    statusBox.textContent = error.message;
    statusBox.className = "status error";
  }
}

tipoSelect.addEventListener("change", configurarCamposContratada);

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  statusBox.textContent = "Gerando a prévia...";
  statusBox.className = "status";
  submitButton.disabled = true;
  previewSection.classList.add("hidden");

  const formData = new FormData(form);
  const tipo = formData.get("tipo");
  const dados = Object.fromEntries(formData.entries());
  delete dados.tipo;
  ultimaSolicitacao = { tipo, dados };

  try {
    const response = await fetch("/api/dfd/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tipo, dados }),
    });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.detail || "Não foi possível gerar o DFD.");

    resultadoBox.textContent = payload.resultado.conteudo;
    previewMode.textContent = payload.resultado.modo;
    previewSection.classList.remove("hidden");
    statusBox.textContent =
      "Prévia gerada. Revise todas as informações antes de utilizar o documento.";
    statusBox.className = "status success";
    previewSection.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (error) {
    statusBox.textContent = error.message || "Erro de comunicação com o servidor.";
    statusBox.className = "status error";
  } finally {
    submitButton.disabled = false;
  }
});

downloadButton.addEventListener("click", async () => {
  if (!ultimaSolicitacao) return;
  downloadButton.disabled = true;
  statusBox.textContent = "Preparando o arquivo Word...";
  statusBox.className = "status";

  try {
    const response = await fetch("/api/dfd/download", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(ultimaSolicitacao),
    });
    if (!response.ok) {
      const payload = await response.json();
      throw new Error(payload.detail || "Não foi possível gerar o arquivo Word.");
    }

    const arquivo = await response.blob();
    const disposition = response.headers.get("Content-Disposition") || "";
    const correspondencia = disposition.match(/filename="([^"]+)"/);
    const nomeArquivo = correspondencia?.[1] || "DFD.docx";
    const url = URL.createObjectURL(arquivo);
    const link = document.createElement("a");
    link.href = url;
    link.download = nomeArquivo;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    statusBox.textContent = "Arquivo Word gerado e baixado com sucesso.";
    statusBox.className = "status success";
  } catch (error) {
    statusBox.textContent = error.message || "Erro de comunicação com o servidor.";
    statusBox.className = "status error";
  } finally {
    downloadButton.disabled = false;
  }
});

function adicionarItemETP(dado = {}) {
  const linha = document.createElement("div");
  linha.className = "item-row";
  linha.innerHTML = `
    <label>Descrição <span>*</span>
      <input class="item-description" required />
    </label>
    <label>Quantidade <span>*</span>
      <input class="item-quantity" required placeholder="Ex.: 500 unidades" />
    </label>
    <button class="remove-item" type="button" title="Remover item">×</button>
  `;
  linha.querySelector(".remove-item").addEventListener("click", () => {
    if (etpItems.children.length > 1) linha.remove();
  });
  linha.querySelector(".item-description").value = dado.descricao || "";
  linha.querySelector(".item-quantity").value = dado.quantidade || "";
  etpItems.appendChild(linha);
}

function dadosETP() {
  const formData = new FormData(etpForm);
  const dados = Object.fromEntries(formData.entries());
  dados.itens = [...etpItems.querySelectorAll(".item-row")].map((linha) => ({
    descricao: linha.querySelector(".item-description").value,
    quantidade: linha.querySelector(".item-quantity").value,
  }));
  return dados;
}

addEtpItem.addEventListener("click", adicionarItemETP);
adicionarItemETP();

etpForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!etpForm.reportValidity()) return;

  ultimoETP = { dados: dadosETP() };
  etpStatus.textContent = "Gerando a prévia...";
  etpStatus.className = "status";
  etpSubmit.disabled = true;
  etpPreview.classList.add("hidden");

  try {
    const response = await fetch("/api/etp/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(ultimoETP),
    });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.detail || "Não foi possível gerar o ETP.");
    etpResult.textContent = payload.resultado.conteudo;
    etpPreview.classList.remove("hidden");
    etpStatus.textContent = "Prévia gerada. Revise os dados antes de baixar o Word.";
    etpStatus.className = "status success";
    etpPreview.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (error) {
    etpStatus.textContent = error.message || "Erro de comunicação com o servidor.";
    etpStatus.className = "status error";
  } finally {
    etpSubmit.disabled = false;
  }
});

etpDownload.addEventListener("click", async () => {
  if (!ultimoETP) return;
  etpDownload.disabled = true;
  etpStatus.textContent = "Preparando o ETP em Word...";
  try {
    const response = await fetch("/api/etp/download", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(ultimoETP),
    });
    if (!response.ok) {
      const payload = await response.json();
      throw new Error(payload.detail || "Não foi possível gerar o arquivo Word.");
    }
    const arquivo = await response.blob();
    const disposition = response.headers.get("Content-Disposition") || "";
    const nome = disposition.match(/filename="([^"]+)"/)?.[1] || "ETP.docx";
    const url = URL.createObjectURL(arquivo);
    const link = document.createElement("a");
    link.href = url;
    link.download = nome;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    etpStatus.textContent = "ETP em Word gerado com sucesso.";
    etpStatus.className = "status success";
  } catch (error) {
    etpStatus.textContent = error.message || "Erro de comunicação com o servidor.";
    etpStatus.className = "status error";
  } finally {
    etpDownload.disabled = false;
  }
});

etpObrasForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!etpObrasForm.reportValidity()) return;
  ultimoETPObras = {
    dados: Object.fromEntries(new FormData(etpObrasForm).entries()),
  };
  etpObrasStatus.textContent = "Gerando a prévia...";
  etpObrasStatus.className = "status";
  etpObrasSubmit.disabled = true;
  etpObrasPreview.classList.add("hidden");
  try {
    const response = await fetch("/api/etp/obras/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(ultimoETPObras),
    });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.detail || "Não foi possível gerar o ETP.");
    etpObrasResult.textContent = payload.resultado.conteudo;
    etpObrasPreview.classList.remove("hidden");
    etpObrasStatus.textContent = "Prévia gerada. Revise os dados antes de baixar.";
    etpObrasStatus.className = "status success";
    etpObrasPreview.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (error) {
    etpObrasStatus.textContent = error.message || "Erro de comunicação com o servidor.";
    etpObrasStatus.className = "status error";
  } finally {
    etpObrasSubmit.disabled = false;
  }
});

etpObrasDownload.addEventListener("click", async () => {
  if (!ultimoETPObras) return;
  etpObrasDownload.disabled = true;
  etpObrasStatus.textContent = "Preparando o arquivo Word...";
  try {
    const response = await fetch("/api/etp/obras/download", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(ultimoETPObras),
    });
    if (!response.ok) {
      const payload = await response.json();
      throw new Error(payload.detail || "Não foi possível gerar o Word.");
    }
    const arquivo = await response.blob();
    const disposition = response.headers.get("Content-Disposition") || "";
    const nome = disposition.match(/filename="([^"]+)"/)?.[1] || "ETP_obras.docx";
    const url = URL.createObjectURL(arquivo);
    const link = document.createElement("a");
    link.href = url;
    link.download = nome;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    etpObrasStatus.textContent = "ETP de obras gerado com sucesso.";
    etpObrasStatus.className = "status success";
  } catch (error) {
    etpObrasStatus.textContent = error.message || "Erro de comunicação com o servidor.";
    etpObrasStatus.className = "status error";
  } finally {
    etpObrasDownload.disabled = false;
  }
});

async function carregarTiposTR() {
  try {
    const response = await fetch("/api/tr/tipos");
    if (!response.ok) throw new Error("Não foi possível carregar os tipos de TR.");
    tiposTR = (await response.json()).tipos;
    trTipo.innerHTML =
      '<option value="">Selecione...</option>' +
      tiposTR.map((tipo) => `<option value="${tipo.id}">${tipo.titulo}</option>`).join("");
  } catch (error) {
    trTipo.innerHTML = '<option value="">Tipos indisponíveis</option>';
    trStatus.textContent = error.message;
    trStatus.className = "status error";
  }
}

function configurarTR() {
  const config = tiposTR.find((tipo) => tipo.id === trTipo.value);
  const fornecedor = Boolean(config?.exige_fornecedor);
  const itens = Boolean(config?.exige_itens);
  trFornecedor.classList.toggle("hidden", !fornecedor);
  trFornecedor.querySelectorAll("input, textarea").forEach((campo) => {
    campo.required = fornecedor;
  });
  trItemsFieldset.classList.toggle("hidden", !itens);
  trItemsFieldset.querySelectorAll(".tr-description, .tr-quantity, .tr-unit-price")
    .forEach((campo) => {
      campo.required = itens;
    });
}

function adicionarItemTR(dado = {}) {
  const linha = document.createElement("div");
  linha.className = "tr-item-row";
  linha.innerHTML = `
    <label>Descrição <span>*</span><input class="tr-description" required /></label>
    <label>Código<input class="tr-code" /></label>
    <label>Qtd. <span>*</span><input class="tr-quantity" type="number" min="0.01" step="0.01" required /></label>
    <label>Valor unit. <span>*</span><input class="tr-unit-price" type="number" min="0" step="0.01" required /></label>
    <button class="remove-item" type="button" title="Remover item">×</button>
  `;
  linha.querySelector(".remove-item").addEventListener("click", () => {
    if (trItems.children.length > 1) linha.remove();
  });
  linha.querySelector(".tr-description").value = dado.descricao || "";
  linha.querySelector(".tr-code").value = dado.codigo || "";
  linha.querySelector(".tr-quantity").value = dado.quantidade || "";
  linha.querySelector(".tr-unit-price").value = dado.valor_unitario || "";
  trItems.appendChild(linha);
}

function solicitacaoTR() {
  const formData = new FormData(trForm);
  const tipo = formData.get("tipo");
  const dados = Object.fromEntries(formData.entries());
  delete dados.tipo;
  dados.itens = [...trItems.querySelectorAll(".tr-item-row")].map((linha) => ({
    descricao: linha.querySelector(".tr-description").value,
    codigo: linha.querySelector(".tr-code").value,
    quantidade: linha.querySelector(".tr-quantity").value,
    valor_unitario: linha.querySelector(".tr-unit-price").value,
  }));
  return { tipo, dados };
}

trTipo.addEventListener("change", configurarTR);
addTrItem.addEventListener("click", adicionarItemTR);
adicionarItemTR();

trForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!trForm.reportValidity()) return;
  ultimoTR = solicitacaoTR();
  trStatus.textContent = "Gerando a prévia...";
  trStatus.className = "status";
  trSubmit.disabled = true;
  trPreview.classList.add("hidden");
  try {
    const response = await fetch("/api/tr/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(ultimoTR),
    });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.detail || "Não foi possível gerar o TR.");
    trResult.textContent = payload.resultado.conteudo;
    trPreview.classList.remove("hidden");
    trStatus.textContent = "Prévia gerada. Revise os dados antes de baixar.";
    trStatus.className = "status success";
    trPreview.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (error) {
    trStatus.textContent = error.message || "Erro de comunicação com o servidor.";
    trStatus.className = "status error";
  } finally {
    trSubmit.disabled = false;
  }
});

trDownload.addEventListener("click", async () => {
  if (!ultimoTR) return;
  trDownload.disabled = true;
  trStatus.textContent = "Preparando o TR em Word...";
  try {
    const response = await fetch("/api/tr/download", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(ultimoTR),
    });
    if (!response.ok) {
      const payload = await response.json();
      throw new Error(payload.detail || "Não foi possível gerar o Word.");
    }
    const arquivo = await response.blob();
    const disposition = response.headers.get("Content-Disposition") || "";
    const nome = disposition.match(/filename="([^"]+)"/)?.[1] || "TR.docx";
    const url = URL.createObjectURL(arquivo);
    const link = document.createElement("a");
    link.href = url;
    link.download = nome;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    trStatus.textContent = "Termo de Referência gerado com sucesso.";
    trStatus.className = "status success";
  } catch (error) {
    trStatus.textContent = error.message || "Erro de comunicação com o servidor.";
    trStatus.className = "status error";
  } finally {
    trDownload.disabled = false;
  }
});

dfppForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!dfppForm.reportValidity()) return;
  ultimoDFPP = { dados: Object.fromEntries(new FormData(dfppForm).entries()) };
  dfppStatus.textContent = "Gerando a prévia...";
  dfppStatus.className = "status";
  dfppSubmit.disabled = true;
  dfppPreview.classList.add("hidden");
  try {
    const response = await fetch("/api/dfpp/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(ultimoDFPP),
    });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.detail || "Não foi possível gerar o DFPP.");
    dfppResult.textContent = payload.resultado.conteudo;
    dfppPreview.classList.remove("hidden");
    dfppStatus.textContent = "Prévia gerada. Revise os dados antes de baixar.";
    dfppStatus.className = "status success";
    dfppPreview.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (error) {
    dfppStatus.textContent = error.message || "Erro de comunicação com o servidor.";
    dfppStatus.className = "status error";
  } finally {
    dfppSubmit.disabled = false;
  }
});

dfppDownload.addEventListener("click", async () => {
  if (!ultimoDFPP) return;
  dfppDownload.disabled = true;
  dfppStatus.textContent = "Preparando o DFPP em Word...";
  try {
    const response = await fetch("/api/dfpp/download", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(ultimoDFPP),
    });
    if (!response.ok) {
      const payload = await response.json();
      throw new Error(payload.detail || "Não foi possível gerar o Word.");
    }
    const arquivo = await response.blob();
    const disposition = response.headers.get("Content-Disposition") || "";
    const nome = disposition.match(/filename="([^"]+)"/)?.[1] || "DFPP.docx";
    const url = URL.createObjectURL(arquivo);
    const link = document.createElement("a");
    link.href = url;
    link.download = nome;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    dfppStatus.textContent = "DFPP em Word gerado com sucesso.";
    dfppStatus.className = "status success";
  } catch (error) {
    dfppStatus.textContent = error.message || "Erro de comunicação com o servidor.";
    dfppStatus.className = "status error";
  } finally {
    dfppDownload.disabled = false;
  }
});

function preencherFormulario(formulario, dados) {
  Object.entries(dados).forEach(([nome, valor]) => {
    if (nome === "itens") return;
    const campo = formulario.elements.namedItem(nome);
    const campoDeSecretaria = ["secretaria", "unidade_requisitante", "solicitante"].includes(nome);
    if (campo && typeof valor !== "object" && !(usuarioAtual?.perfil !== "admin" && campoDeSecretaria)) {
      campo.value = valor ?? "";
    }
  });
}

function sincronizarSecretariaNosFormularios() {
  const secretaria = currentSecretariat.value;
  const nomeCompleto = secretaria ? `Secretaria Municipal de ${secretaria}` : "";
  document.querySelectorAll('[name="secretaria"], [name="unidade_requisitante"], [name="solicitante"]')
    .forEach((campo) => { campo.value = nomeCompleto; });
  document.getElementById("requisicao-destino").value = secretaria
    ? `SECRETARIA MUNICIPAL DE ${secretaria.toUpperCase()}`
    : "";
  document.getElementById("requisicao-fonte").value = secretaria === "Educação"
    ? "1000/ 1104 / 3104 / 1103"
    : "";
}

async function carregarContratacoes(selecionarId = null) {
  try {
    const response = await fetch("/api/contratacoes");
    if (!response.ok) throw new Error("Não foi possível carregar as contratações.");
    contratacoesDisponiveis = (await response.json()).contratacoes;
    atualizarContratacoesDaSecretaria(selecionarId);
  } catch (error) {
    workspaceStatus.textContent = error.message;
    workspaceStatus.className = "status error";
  }
}

function atualizarContratacoesDaSecretaria(selecionarId = null) {
    const secretaria = currentSecretariat.value;
    const valorAtual = selecionarId || currentContract.value;
    currentContract.innerHTML =
      '<option value="">Selecione ou crie uma contratação</option>' +
      contratacoesDisponiveis
        .filter((item) => !secretaria || item.secretaria === secretaria || item.secretaria === `Secretaria Municipal de ${secretaria}`)
        .map((item) => `<option value="${item.id}">${item.titulo}</option>`)
        .join("");
    if (valorAtual) currentContract.value = String(valorAtual);
    if (currentContract.value) carregarHistorico(true);
    else documentHistory.textContent = secretaria ? "Selecione ou crie uma contratação para consultar o histórico." : "Selecione uma secretaria.";
}

async function carregarHistorico(abrirMaisRecente = false) {
  const contratacaoId = currentContract.value;
  if (!contratacaoId) {
    documentHistory.textContent = "Selecione uma contratação para consultar o histórico.";
    return;
  }
  try {
    const response = await fetch(`/api/contratacoes/${contratacaoId}/documentos`);
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.detail || "Erro ao carregar histórico.");
    if (!payload.documentos.length) {
      documentHistory.textContent = "Nenhum rascunho salvo.";
      return;
    }
    documentHistory.innerHTML = "";
    payload.documentos.forEach((documento) => {
      const botao = document.createElement("button");
      botao.type = "button";
      botao.className = "history-button";
      const icone = document.createElement("span");
      icone.className = "ion-icon icon-time";
      icone.setAttribute("aria-hidden", "true");
      const rotulo = document.createElement("span");
      rotulo.textContent =
        `${documento.tipo.toUpperCase()} · ${documento.subtipo} · v${documento.versao}` +
        ` · ${documento.criado_por || "registro anterior"}`;
      botao.append(icone, rotulo);
      botao.addEventListener("click", () => carregarDocumento(documento.id));
      documentHistory.appendChild(botao);
    });
    if (abrirMaisRecente) {
      await carregarDocumento(payload.documentos[0].id);
    }
  } catch (error) {
    workspaceStatus.textContent = error.message;
    workspaceStatus.className = "status error";
  }
}

async function carregarDocumento(documentoId) {
  try {
    const response = await fetch(`/api/documentos/${documentoId}`);
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.detail || "Documento não encontrado.");
    const documento = payload.documento;
    if (documento.tipo === "dfd") {
      mostrarModulo("dfd");
      ultimaSolicitacao = null;
      previewSection.classList.add("hidden");
      tipoSelect.value = documento.subtipo;
      configurarCamposContratada();
      preencherFormulario(form, documento.dados);
    } else if (documento.tipo === "etp" && documento.subtipo === "compras_servicos") {
      mostrarModulo("etp");
      ultimoETP = null;
      etpPreview.classList.add("hidden");
      mostrarTipoETP("compras");
      preencherFormulario(etpForm, documento.dados);
      etpItems.innerHTML = "";
      (documento.dados.itens || [{}]).forEach(adicionarItemETP);
    } else if (documento.tipo === "etp") {
      mostrarModulo("etp");
      ultimoETPObras = null;
      etpObrasPreview.classList.add("hidden");
      mostrarTipoETP("obras");
      preencherFormulario(etpObrasForm, documento.dados);
    } else if (documento.tipo === "tr") {
      mostrarModulo("tr");
      ultimoTR = null;
      trPreview.classList.add("hidden");
      trTipo.value = documento.subtipo;
      configurarTR();
      preencherFormulario(trForm, documento.dados);
      trItems.innerHTML = "";
      (documento.dados.itens || [{}]).forEach(adicionarItemTR);
      configurarTR();
    } else if (documento.tipo === "dfpp") {
      mostrarModulo("dfpp");
      ultimoDFPP = null;
      dfppPreview.classList.add("hidden");
      preencherFormulario(dfppForm, documento.dados);
    }
    workspaceStatus.textContent =
      `${documento.tipo.toUpperCase()} versão ${documento.versao} carregado` +
      ` (${documento.criado_por || "registro anterior"}).`;
    workspaceStatus.className = "status success";
  } catch (error) {
    workspaceStatus.textContent = error.message;
    workspaceStatus.className = "status error";
  }
}

async function salvarRascunho(tipo, subtipo, dados) {
  const contratacaoId = currentContract.value;
  if (!contratacaoId) {
    workspaceStatus.textContent = "Selecione ou crie uma contratação antes de salvar.";
    workspaceStatus.className = "status error";
    return;
  }
  if (!subtipo) {
    workspaceStatus.textContent = "Selecione o tipo do documento antes de salvar.";
    workspaceStatus.className = "status error";
    return;
  }
  try {
    const response = await fetch(`/api/contratacoes/${contratacaoId}/documentos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tipo, subtipo, dados }),
    });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.detail || "Não foi possível salvar.");
    workspaceStatus.textContent =
      `${tipo.toUpperCase()} salvo como versão ${payload.documento.versao}.`;
    workspaceStatus.className = "status success";
    await carregarHistorico();
  } catch (error) {
    workspaceStatus.textContent = error.message;
    workspaceStatus.className = "status error";
  }
}

createContract.addEventListener("click", async () => {
  const titulo = newContractTitle.value.trim();
  const secretaria = currentSecretariat.value;
  if (!secretaria) {
    workspaceStatus.textContent = "Selecione a secretaria responsável.";
    workspaceStatus.className = "status error";
    return;
  }
  if (!titulo) {
    workspaceStatus.textContent = "Informe um título para a contratação.";
    workspaceStatus.className = "status error";
    return;
  }
  try {
    const response = await fetch("/api/contratacoes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        titulo,
        objeto: newContractObject.value,
        secretaria,
      }),
    });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.detail || "Não foi possível criar.");
    newContractTitle.value = "";
    newContractObject.value = "";
    await carregarContratacoes(payload.contratacao.id);
    workspaceStatus.textContent = "Contratação criada e selecionada.";
    workspaceStatus.className = "status success";
  } catch (error) {
    workspaceStatus.textContent = error.message;
    workspaceStatus.className = "status error";
  }
});

currentContract.addEventListener("change", () => carregarHistorico(true));
currentSecretariat.addEventListener("change", () => {
  atualizarContratacoesDaSecretaria();
  sincronizarSecretariaNosFormularios();
});
saveDfd.addEventListener("click", () => {
  const dados = Object.fromEntries(new FormData(form).entries());
  const subtipo = dados.tipo;
  delete dados.tipo;
  salvarRascunho("dfd", subtipo, dados);
});
saveEtp.addEventListener("click", () =>
  salvarRascunho("etp", "compras_servicos", dadosETP())
);
saveEtpObras.addEventListener("click", () =>
  salvarRascunho(
    "etp",
    "obras_engenharia",
    Object.fromEntries(new FormData(etpObrasForm).entries())
  )
);
saveTr.addEventListener("click", () => {
  const solicitacao = solicitacaoTR();
  salvarRascunho("tr", solicitacao.tipo, solicitacao.dados);
});
saveDfpp.addEventListener("click", () =>
  salvarRascunho("dfpp", "anexo_xiv", Object.fromEntries(new FormData(dfppForm).entries()))
);

function selecionarModoAutenticacao(modo) {
  modoAcesso = modo;
  const cadastro = modo === "register";
  loginTab.classList.toggle("active", !cadastro);
  registerTab.classList.toggle("active", cadastro);
  loginTab.setAttribute("aria-selected", String(!cadastro));
  registerTab.setAttribute("aria-selected", String(cadastro));
  authNameField.classList.toggle("hidden", !cadastro);
  authConfirmField.classList.toggle("hidden", !cadastro);
  authName.required = cadastro;
  authConfirmPassword.required = cadastro;
  authPasswordHelp.classList.toggle("hidden", !cadastro);
  authPassword.autocomplete = cadastro ? "new-password" : "current-password";
  authTitle.textContent = cadastro
    ? (primeiroUsuarioPendente ? "Criar conta administradora" : "Criar sua conta")
    : "Entrar no sistema";
  authDescription.textContent = cadastro
    ? (primeiroUsuarioPendente
      ? "Este é o primeiro acesso. A conta criada administrará os demais usuários."
      : "Cadastre-se para elaborar e salvar documentos com sua identificação.")
    : "Informe suas credenciais para continuar.";
  authSubmit.textContent = cadastro ? "Criar conta" : "Entrar";
  authStatus.textContent = "";
  authStatus.className = "status";
}

function configurarTelaAcesso(primeiroAcesso = false) {
  primeiroUsuarioPendente = primeiroAcesso;
  authOverlay.classList.remove("hidden");
  selecionarModoAutenticacao(primeiroAcesso ? "register" : "login");
}

async function ativarAplicacao(usuario) {
  usuarioAtual = usuario;
  mostrarModulo(null);
  authOverlay.classList.add("hidden");
  currentUserName.textContent = usuario.nome;
  workspaceUserName.textContent = usuario.nome;
  userChip.classList.remove("hidden");
  logoutButton.classList.remove("hidden");
  manageUsers.classList.toggle("hidden", usuario.perfil !== "admin");
  if (usuario.perfil !== "admin") {
    const secretaria = (usuario.secretaria || "")
      .replace(/^Secretaria Municipal d(?:e|a|o)\s+/i, "")
      .replace(/^Secretaria d(?:e|a|o)\s+/i, "");
    currentSecretariat.value = secretaria;
    currentSecretariat.disabled = true;
    currentSecretariat.title = "Sua conta possui acesso somente a esta secretaria.";
    currentSecretariat.classList.add("hidden");
    secretariatSelectLabel.textContent = "Secretaria vinculada";
    fixedSecretariatName.textContent = secretaria || "Secretaria não informada";
    fixedSecretariat.classList.remove("hidden");
    currentSecretariat.dispatchEvent(new Event("change"));
    document.querySelectorAll('[name="secretaria"], [name="unidade_requisitante"], [name="solicitante"]')
      .forEach((campo) => {
        campo.readOnly = true;
        campo.title = "Sua conta possui acesso somente a esta secretaria.";
      });
  } else {
    currentSecretariat.disabled = false;
    currentSecretariat.title = "";
    currentSecretariat.classList.remove("hidden");
    secretariatSelectLabel.textContent = "Secretaria selecionada";
    fixedSecretariat.classList.add("hidden");
  }
  await Promise.all([carregarTipos(), carregarTiposTR(), carregarContratacoes()]);
  await initializeAiAssistance();
}

async function verificarAutenticacao() {
  try {
    const response = await fetch("/api/auth/status");
    const payload = await response.json();
    if (payload.setup_required) {
      configurarTelaAcesso(true);
    } else if (!payload.authenticated) {
      configurarTelaAcesso(false);
    } else {
      await ativarAplicacao(payload.user);
    }
  } catch {
    configurarTelaAcesso(false);
    authStatus.textContent = "Não foi possível comunicar com o servidor.";
    authStatus.className = "status error";
  }
}

authForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const cadastro = modoAcesso === "register";
  if (cadastro && authPassword.value !== authConfirmPassword.value) {
    authStatus.textContent = "As senhas informadas não são iguais.";
    authStatus.className = "status error";
    return;
  }
  authSubmit.disabled = true;
  authStatus.textContent = cadastro
    ? "Criando sua conta..."
    : "Verificando credenciais...";
  authStatus.className = "status";
  try {
    const endpoint = cadastro
      ? (primeiroUsuarioPendente ? "/api/auth/setup" : "/api/auth/register")
      : "/api/auth/login";
    const body = {
      login: authLogin.value,
      senha: authPassword.value,
    };
    if (cadastro) body.nome = authName.value;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.detail || "Não foi possível entrar.");
    authForm.reset();
    await ativarAplicacao(payload.user);
  } catch (error) {
    authStatus.textContent = error.message;
    authStatus.className = "status error";
  } finally {
    authSubmit.disabled = false;
  }
});

loginTab.addEventListener("click", () => selecionarModoAutenticacao("login"));
registerTab.addEventListener("click", () => selecionarModoAutenticacao("register"));

logoutButton.addEventListener("click", async () => {
  await fetch("/api/auth/logout", { method: "POST" });
  usuarioAtual = null;
  userChip.classList.add("hidden");
  logoutButton.classList.add("hidden");
  manageUsers.classList.add("hidden");
  configurarTelaAcesso(false);
});

async function carregarUsuarios() {
  const response = await fetch("/api/usuarios");
  const payload = await response.json();
  if (!response.ok) throw new Error(payload.detail || "Erro ao carregar usuários.");
  usersList.innerHTML = "";
  payload.usuarios.forEach((usuario) => {
    const item = document.createElement("div");
    item.className = "user-list-item";
    const nome = document.createElement("strong");
    nome.textContent = usuario.nome;
    const login = document.createElement("small");
    login.textContent = `@${usuario.login}${usuario.secretaria ? ` · ${usuario.secretaria}` : " · Todas as secretarias"}`;
    const perfil = document.createElement("span");
    perfil.className = "role-badge";
    perfil.textContent = usuario.perfil;
    item.append(nome, login, perfil);
    item.title = "Clique para editar";
    item.addEventListener("click", () => iniciarEdicaoUsuario(usuario));
    usersList.appendChild(item);
  });
}

function iniciarEdicaoUsuario(usuario) {
  editUserId.value = usuario.id;
  newUserName.value = usuario.nome;
  newUserLogin.value = usuario.login;
  newUserPassword.value = "";
  newUserPassword.required = false;
  newUserRole.value = usuario.perfil;
  newUserSecretariat.value = usuario.secretaria || "";
  newUserSecretariat.disabled = usuario.perfil === "admin";
  editUserActive.value = usuario.ativo ? "1" : "0";
  editUserPassword.value = "";
  document.querySelectorAll(".edit-only").forEach((elemento) => elemento.classList.remove("hidden"));
  cancelUserEdit.classList.remove("hidden");
  saveUserButton.lastChild.textContent = "Salvar alterações";
  userStatus.textContent = `Editando ${usuario.nome}`;
}

function encerrarEdicaoUsuario() {
  userForm.reset();
  editUserId.value = "";
  newUserPassword.required = true;
  newUserSecretariat.disabled = false;
  document.querySelectorAll(".edit-only").forEach((elemento) => elemento.classList.add("hidden"));
  cancelUserEdit.classList.add("hidden");
  saveUserButton.lastChild.textContent = "Cadastrar usuário";
}

cancelUserEdit.addEventListener("click", () => { encerrarEdicaoUsuario(); userStatus.textContent = ""; });

manageUsers.addEventListener("click", async () => {
  usersOverlay.classList.remove("hidden");
  userStatus.textContent = "";
  try {
    await carregarUsuarios();
  } catch (error) {
    userStatus.textContent = error.message;
    userStatus.className = "status error";
  }
});

closeUsers.addEventListener("click", () => usersOverlay.classList.add("hidden"));

userForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  userStatus.textContent = "Cadastrando usuário...";
  userStatus.className = "status";
  try {
    const editando = Boolean(editUserId.value);
    const corpo = editando ? {
      nome: newUserName.value, login: newUserLogin.value, perfil: newUserRole.value,
      secretaria: newUserRole.value === "admin" ? "" : newUserSecretariat.value,
      ativo: editUserActive.value === "1", senha: editUserPassword.value,
    } : {
      nome: newUserName.value, login: newUserLogin.value, senha: newUserPassword.value,
      perfil: newUserRole.value,
      secretaria: newUserRole.value === "admin" ? "" : newUserSecretariat.value,
    };
    const response = await fetch(editando ? `/api/usuarios/${editUserId.value}` : "/api/usuarios", {
      method: editando ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(corpo),
    });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.detail || "Não foi possível cadastrar.");
    encerrarEdicaoUsuario();
    userStatus.textContent = editando ? "Usuário atualizado com sucesso." : "Usuário cadastrado com sucesso.";
    userStatus.className = "status success";
    await carregarUsuarios();
  } catch (error) {
    userStatus.textContent = error.message;
    userStatus.className = "status error";
  }
});

function desenharItensRequisicao() {
  requisicaoItens.innerHTML = "";
  if (requisicaoTipo.value === "pneu") {
    itensRequisicao.forEach((item) => {
      const linha = document.createElement("div");
      linha.className = "pneu-item-row";
      linha.innerHTML = `
        <div class="pneu-item-info"><strong>Item</strong><span class="pneu-numero"></span></div>
        <div class="pneu-item-info"><strong class="pneu-descricao"></strong><span class="pneu-contratacao"></span></div>
        <div class="pneu-item-info"><strong>Fornecedor</strong><span class="pneu-fornecedor"></span></div>
        <div class="pneu-item-info"><strong>Saldo</strong><span class="pneu-saldo"></span></div>
        <label>Quantidade <span>*</span><input class="pneu-quantidade" type="number" min="0.01" step="0.01" required /></label>`;
      linha.querySelector(".pneu-numero").textContent = item.numero;
      linha.querySelector(".pneu-descricao").textContent = item.descricao;
      linha.querySelector(".pneu-contratacao").textContent = `Contratação ${item.contratacao} · ${Number(item.valor_unitario).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}`;
      linha.querySelector(".pneu-fornecedor").textContent = item.fornecedor;
      linha.querySelector(".pneu-saldo").textContent = `${item.saldo_quantidade} unidade(s)`;
      const quantidade = linha.querySelector(".pneu-quantidade");
      quantidade.max = item.saldo_quantidade;
      quantidade.value = item.quantidade || 1;
      quantidade.addEventListener("input", () => { item.quantidade = Number(quantidade.value); });
      item.quantidade = Number(quantidade.value);
      requisicaoItens.appendChild(linha);
    });
    desenharFornecedoresPneus();
    return;
  }
  itensRequisicao.forEach((item, indice) => {
    const linha = document.createElement("div");
    linha.className = "requisicao-item-row";
    linha.innerHTML = `
      <label>Descrição<input class="req-descricao" value="" required /></label>
      <label>Quantidade<input class="req-quantidade" type="number" min="0.01" step="0.01" required /></label>
      <label>Valor unitário<input class="req-valor" type="number" min="0" step="0.01" required /></label>
      <label>Desconto (%)<input class="req-desconto-item" type="number" min="0" max="100" step="0.01" /></label>`;
    if (requisicaoTipo.value === "material_construcao") {
      const codigo = document.createElement("label");
      codigo.innerHTML = 'Código do produto<input class="req-codigo" />';
      codigo.querySelector("input").value = item.codigo || "";
      codigo.querySelector("input").addEventListener("input", (e) => itensRequisicao[indice].codigo = e.target.value);
      linha.prepend(codigo);
      const loteIdentificado = document.createElement("label");
      loteIdentificado.textContent = "Lote identificado";
      const campoLote = document.createElement("input");
      campoLote.readOnly = true;
      campoLote.value = item.lote_identificado
        ? `${item.lote_identificado.numero} - ${item.lote_identificado.descricao}`
        : "Não identificado — conferir";
      loteIdentificado.appendChild(campoLote);
      linha.prepend(loteIdentificado);
    }
    linha.querySelector(".req-descricao").value = item.descricao;
    linha.querySelector(".req-quantidade").value = item.quantidade;
    linha.querySelector(".req-valor").value = item.valor_unitario;
    linha.querySelector(".req-desconto-item").value = item.desconto || 0;
    linha.querySelector(".req-descricao").addEventListener("input", (e) => itensRequisicao[indice].descricao = e.target.value);
    linha.querySelector(".req-quantidade").addEventListener("input", (e) => itensRequisicao[indice].quantidade = Number(e.target.value));
    linha.querySelector(".req-valor").addEventListener("input", (e) => itensRequisicao[indice].valor_unitario = Number(e.target.value));
    linha.querySelector(".req-desconto-item").addEventListener("input", (e) => itensRequisicao[indice].desconto = Number(e.target.value));
    requisicaoItens.appendChild(linha);
  });
}

function desenharFornecedoresPneus() {
  const fornecedores = [...new Set(itensRequisicao.map((item) => item.fornecedor))];
  pneuFornecedores.innerHTML = "";
  pneuFornecedores.classList.toggle("hidden", !fornecedores.length);
  fornecedores.forEach((fornecedor) => {
    const card = document.createElement("section");
    card.className = "pneu-fornecedor-card";
    card.dataset.fornecedor = fornecedor;
    const titulo = document.createElement("h4");
    titulo.textContent = fornecedor;
    const grade = document.createElement("div");
    grade.className = "grid two";
    grade.innerHTML = `
      <label>Endereço do fornecedor <span>*</span><input class="pneu-fornecedor-endereco" required /></label>
      <label>Cidade do fornecedor <span>*</span><input class="pneu-fornecedor-cidade" required /></label>`;
    card.append(titulo, grade);
    pneuFornecedores.appendChild(card);
  });
}

document.getElementById("construcao-saldo-importar").addEventListener("click", async () => {
  if (!construcaoSaldoArquivo.files[0]) {
    requisicaoStatus.textContent = "Selecione o PDF do controle de saldo.";
    requisicaoStatus.className = "status error";
    return;
  }
  const formulario = new FormData();
  formulario.append("arquivo", construcaoSaldoArquivo.files[0]);
  requisicaoStatus.textContent = "Lendo controle de saldo...";
  try {
    const response = await fetch("/api/requisicoes/materiais-construcao/saldos", { method: "POST", body: formulario });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.detail || "Não foi possível ler o controle de saldo.");
    lotesConstrucao = payload.resultado.lotes;
    construcaoLote.innerHTML = '<option value="">Selecione o lote</option>';
    lotesConstrucao.forEach((lote, indice) => {
      const opcao = document.createElement("option");
      opcao.value = indice;
      opcao.textContent = `${lote.contrato} · item ${lote.numero} · ${lote.descricao} · saldo ${Number(lote.saldo_valor).toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}`;
      construcaoLote.appendChild(opcao);
    });
    identificarLotesDosItens();
    requisicaoStatus.textContent = `${lotesConstrucao.length} lote(s) com saldo encontrado(s).`;
    requisicaoStatus.className = "status success";
  } catch (error) {
    requisicaoStatus.textContent = error.message;
    requisicaoStatus.className = "status error";
  }
});

document.getElementById("requisicao-importar").addEventListener("click", async () => {
  const tipoAntesDaImportacao = requisicaoTipo.value;
  if (!requisicaoArquivo.files[0]) {
    requisicaoStatus.textContent = requisicaoTipo.value === "pneu"
      ? "Selecione o PDF da relação atualizada dos itens."
      : "Selecione a planilha do orçamento.";
    requisicaoStatus.className = "status error";
    return;
  }
  const dados = new FormData();
  dados.append("arquivo", requisicaoArquivo.files[0]);
  requisicaoStatus.textContent = "Lendo orçamento...";
  requisicaoStatus.className = "status";
  try {
    const pneus = requisicaoTipo.value === "pneu";
    const impressoras = requisicaoTipo.value === "impressora";
    if (impressoras) dados.append("secretaria", currentSecretariat.value);
    const rota = pneus ? "/api/requisicoes/pneus/importar"
      : impressoras ? "/api/requisicoes/impressoras/importar" : "/api/requisicoes/importar";
    const response = await fetch(rota, { method: "POST", body: dados });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.detail || "Não foi possível ler o orçamento.");
    if (pneus) {
      catalogoPneus = payload.resultado.itens;
      itensRequisicao = [];
      requisicaoItens.innerHTML = "";
      pneuFornecedores.innerHTML = "";
      pneuFornecedores.classList.add("hidden");
      requisicaoResumo.textContent = `${payload.resultado.total_itens} itens encontrados na relação. Informe os números desejados.`;
      requisicaoStatus.textContent = "Relação importada. Agora informe os números dos itens.";
      requisicaoStatus.className = "status success";
      requisicaoDownload.disabled = true;
      pneuNumeros.focus();
      return;
    }
    if (impressoras) {
      itensRequisicao = payload.resultado.grupos.map((grupo) => ({
        descricao: grupo.categoria === "colorida" ? "Impressões coloridas" :
          (Number(grupo.valor_unitario) >= 0.09 ? "Multifuncional Laser P&B" : "Impressora Laser P&B Monocromática"),
        quantidade: grupo.producao, valor_unitario: grupo.valor_unitario, desconto: 0,
      }));
      desenharItensRequisicao();
      const total = itensRequisicao.reduce((soma, item) => soma + item.quantidade * item.valor_unitario, 0);
      requisicaoResumo.textContent = `${itensRequisicao.length} tarifa(s) agrupada(s) para ${currentSecretariat.value} · Total: ${total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}`;
      requisicaoDownload.disabled = false;
      requisicaoStatus.textContent = "Demonstrativo conferido. Revise os totais antes de gerar.";
      requisicaoStatus.className = "status success";
      return;
    }
    gruposRequisicao = payload.resultado.grupos || {};
    itensRequisicao = gruposRequisicao[payload.resultado.tipo]?.itens || payload.resultado.itens;
    const descontos = [...new Set(itensRequisicao.map((item) => Number(item.desconto || 0)))];
    if (descontos.length === 1) document.getElementById("requisicao-desconto").value = descontos[0];
    const metadados = payload.resultado.metadados || {};
    metadadosRequisicao = metadados;
    document.getElementById("requisicao-tipo").value = tipoAntesDaImportacao === "material_construcao"
      ? "material_construcao" : (payload.resultado.tipo || "material");
    if (metadados.fornecedor) document.getElementById("requisicao-fornecedor").value = metadados.fornecedor;
    if (metadados.endereco) document.getElementById("requisicao-endereco").value = metadados.endereco;
    if (metadados.cidade) document.getElementById("requisicao-cidade").value = metadados.cidade;
    if (metadados.identificacao) document.getElementById("requisicao-identificacao").value = metadados.identificacao;
    if (requisicaoTipo.value === "material_construcao" && lotesConstrucao.length) identificarLotesDosItens();
    else desenharItensRequisicao();
    const total = payload.resultado.total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
    if (payload.resultado.misto) {
      const materiais = gruposRequisicao.material?.itens.length || 0;
      const servicos = gruposRequisicao.servico?.itens.length || 0;
      requisicaoResumo.textContent = `Orçamento misto: ${materiais} material(is) e ${servicos} serviço(s). Selecione o tipo acima e gere uma requisição de cada vez.`;
    } else {
      requisicaoResumo.textContent = `${itensRequisicao.length} item(ns) encontrado(s) · Total bruto: ${total}`;
    }
    requisicaoDownload.disabled = false;
    requisicaoStatus.textContent = "Orçamento importado. Confira os itens antes de gerar.";
    requisicaoStatus.className = "status success";
  } catch (error) {
    requisicaoStatus.textContent = error.message;
    requisicaoStatus.className = "status error";
  }
});

document.getElementById("pneu-localizar").addEventListener("click", () => {
  if (!catalogoPneus.length) {
    requisicaoStatus.textContent = "Importe primeiro a relação atualizada dos itens.";
    requisicaoStatus.className = "status error";
    return;
  }
  const numeros = [...new Set((pneuNumeros.value.match(/\d+/g) || []).map(Number))];
  const inexistentes = numeros.filter((numero) => !catalogoPneus.some((item) => item.numero === numero));
  const semSaldo = numeros.filter((numero) => catalogoPneus.some((item) => item.numero === numero && item.saldo_quantidade <= 0));
  if (!numeros.length || inexistentes.length || semSaldo.length) {
    const erros = [];
    if (!numeros.length) erros.push("Informe ao menos um número de item.");
    if (inexistentes.length) erros.push(`Não encontrados: ${inexistentes.join(", ")}.`);
    if (semSaldo.length) erros.push(`Sem saldo: ${semSaldo.join(", ")}.`);
    requisicaoStatus.textContent = erros.join(" ");
    requisicaoStatus.className = "status error";
    return;
  }
  itensRequisicao = numeros.map((numero) => ({
    ...catalogoPneus.find((item) => item.numero === numero), quantidade: 1,
  }));
  desenharItensRequisicao();
  const fornecedores = new Set(itensRequisicao.map((item) => item.fornecedor)).size;
  requisicaoResumo.textContent = `${itensRequisicao.length} item(ns) selecionado(s) · ${fornecedores} fornecedor(es).`;
  requisicaoDownload.disabled = false;
  requisicaoStatus.textContent = "Itens localizados. Confira as quantidades e os dados dos fornecedores.";
  requisicaoStatus.className = "status success";
});

function configurarTipoRequisicao() {
  const pneus = requisicaoTipo.value === "pneu";
  const impressoras = requisicaoTipo.value === "impressora";
  const construcao = requisicaoTipo.value === "material_construcao";
  pneuSelecao.classList.toggle("hidden", !pneus);
  construcaoSaldo.classList.toggle("hidden", !construcao);
  document.querySelectorAll(".construcao-only").forEach((elemento) => elemento.classList.toggle("hidden", !construcao));
  document.querySelectorAll(".pneu-only").forEach((elemento) => elemento.classList.toggle("hidden", !pneus));
  document.querySelectorAll(".impressora-only").forEach((elemento) => elemento.classList.toggle("hidden", !impressoras));
  document.querySelectorAll(".orcamento-only").forEach((elemento) => elemento.classList.toggle("hidden", pneus || impressoras));
  ["pneu-responsavel-nome", "pneu-responsavel-cargo"].forEach((id) => {
    document.getElementById(id).required = pneus;
  });
  ["requisicao-fornecedor", "requisicao-cidade", "requisicao-endereco"].forEach((id) => {
    document.getElementById(id).required = !pneus && !impressoras;
  });
  ["impressora-contrato", "impressora-responsavel-nome", "impressora-responsavel-cargo"]
    .forEach((id) => { document.getElementById(id).required = impressoras; });
  ["construcao-responsavel-nome", "construcao-responsavel-cargo"]
    .forEach((id) => { document.getElementById(id).required = construcao; });
  document.getElementById("requisicao-identificacao-campo").classList.toggle("hidden", pneus || impressoras || construcao);
  document.getElementById("requisicao-identificacao").required = !pneus && !impressoras && !construcao;
  requisicaoArquivo.accept = pneus || impressoras ? ".pdf,application/pdf" : ".pdf,.xlsx,application/pdf";
  document.getElementById("requisicao-arquivo-label").textContent = pneus
    ? "Relação atualizada dos itens (PDF)"
    : impressoras ? "Demonstrativo de impressoras (PDF)" : "Orçamento (PDF ou .xlsx)";
  document.getElementById("requisicao-importar").textContent = pneus ? "Ler relação de itens" : impressoras ? "Ler demonstrativo" : "Ler orçamento";
  requisicaoDownload.textContent = pneus ? "Gerar requisições de pneus em ZIP"
    : impressoras ? "Gerar requisição de impressoras"
      : construcao ? "Gerar requisições por lote em ZIP" : "Gerar e baixar requisição em Excel";
  itensRequisicao = [];
  requisicaoItens.innerHTML = "";
  pneuFornecedores.innerHTML = "";
  pneuFornecedores.classList.add("hidden");
  requisicaoDownload.disabled = true;
  requisicaoResumo.textContent = pneus
    ? "Importe a relação atualizada e informe os números dos itens."
    : impressoras ? "Importe o demonstrativo PB ou colorido para agrupar a produção da secretaria." : "Importe um orçamento para visualizar os itens.";
}

requisicaoTipo.addEventListener("change", (event) => {
  if (["pneu", "impressora", "material_construcao"].includes(event.target.value)) {
    configurarTipoRequisicao();
    return;
  }
  pneuSelecao.classList.add("hidden");
  document.querySelectorAll(".pneu-only").forEach((elemento) => elemento.classList.add("hidden"));
  document.querySelectorAll(".orcamento-only").forEach((elemento) => elemento.classList.remove("hidden"));
  ["pneu-responsavel-nome", "pneu-responsavel-cargo"].forEach((id) => { document.getElementById(id).required = false; });
  ["requisicao-fornecedor", "requisicao-cidade", "requisicao-endereco"].forEach((id) => { document.getElementById(id).required = true; });
  document.getElementById("requisicao-identificacao-campo").classList.remove("hidden");
  document.getElementById("requisicao-identificacao").required = true;
  requisicaoArquivo.accept = ".pdf,.xlsx,application/pdf";
  document.getElementById("requisicao-arquivo-label").textContent = "Orçamento (PDF ou .xlsx)";
  document.getElementById("requisicao-importar").textContent = "Ler orçamento";
  requisicaoDownload.textContent = "Gerar e baixar requisição em Excel";
  const grupo = gruposRequisicao[event.target.value];
  if (!grupo) {
    if (Object.keys(gruposRequisicao).length) {
      itensRequisicao = [];
      requisicaoItens.innerHTML = "";
      requisicaoResumo.textContent = `O orçamento não possui itens de ${event.target.value === "material" ? "material" : "serviço"}.`;
      requisicaoDownload.disabled = true;
    }
    return;
  }
  itensRequisicao = grupo.itens;
  desenharItensRequisicao();
  const total = grupo.total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
  requisicaoResumo.textContent = `${itensRequisicao.length} item(ns) de ${event.target.value === "material" ? "material" : "serviço"} · Total bruto: ${total}`;
  requisicaoDownload.disabled = false;
});

// O navegador pode restaurar a opção selecionada ao recarregar a página sem
// disparar o evento change. Sincroniza a interface com o valor restaurado.
configurarTipoRequisicao();

requisicaoForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!itensRequisicao.length) return;
  requisicaoDownload.disabled = true;
  requisicaoStatus.textContent = "Gerando requisição...";
  try {
    if (requisicaoTipo.value === "material_construcao") {
      const naoIdentificados = itensRequisicao.filter((item) => !item.lote_identificado);
      if (naoIdentificados.length) throw new Error(`${naoIdentificados.length} item(ns) ainda não possuem lote identificado.`);
      const gruposMap = new Map();
      itensRequisicao.forEach((item) => {
        const lote = item.lote_identificado;
        const chave = `${lote.contrato}-${lote.numero}`;
        if (!gruposMap.has(chave)) gruposMap.set(chave, { lote, itens: [] });
        gruposMap.get(chave).itens.push(item);
      });
      const gruposLotes = [...gruposMap.values()];
      const dadosConstrucao = {
        fornecedor: document.getElementById("requisicao-fornecedor").value,
        endereco: document.getElementById("requisicao-endereco").value,
        cidade: document.getElementById("requisicao-cidade").value,
        destino: document.getElementById("requisicao-destino").value,
        fonte_recurso: document.getElementById("requisicao-fonte").value,
        desconto: document.getElementById("requisicao-desconto").value,
        responsavel_nome: document.getElementById("construcao-responsavel-nome").value,
        responsavel_cargo: document.getElementById("construcao-responsavel-cargo").value,
        responsavel_ato: document.getElementById("construcao-responsavel-ato").value,
        grupos_lotes: gruposLotes, secretaria: currentSecretariat.value,
        numero_orcamento: metadadosRequisicao.numero_orcamento || "",
      };
      const response = await fetch("/api/requisicoes/materiais-construcao/download-zip", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tipo: "material_construcao", dados: dadosConstrucao }),
      });
      if (!response.ok) {
        const payload = await response.json();
        throw new Error(payload.detail || "Não foi possível gerar a requisição.");
      }
      const blob = await response.blob();
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "REQUISICOES_MATERIAIS_CONSTRUCAO.zip";
      link.click();
      URL.revokeObjectURL(link.href);
      requisicaoStatus.textContent = `${gruposLotes.length} requisição(ões) gerada(s) no arquivo ZIP.`;
      requisicaoStatus.className = "status success";
      return;
    }
    if (requisicaoTipo.value === "pneu") {
      const fornecedores = {};
      pneuFornecedores.querySelectorAll(".pneu-fornecedor-card").forEach((card) => {
        fornecedores[card.dataset.fornecedor] = {
          endereco: card.querySelector(".pneu-fornecedor-endereco").value,
          cidade: card.querySelector(".pneu-fornecedor-cidade").value,
        };
      });
      const dadosPneus = {
        itens: itensRequisicao.map((item) => ({ numero: item.numero, quantidade: item.quantidade })),
        fornecedores,
        destino: document.getElementById("requisicao-destino").value,
        fonte_recurso: document.getElementById("requisicao-fonte").value,
        responsavel_nome: document.getElementById("pneu-responsavel-nome").value,
        responsavel_cargo: document.getElementById("pneu-responsavel-cargo").value,
        responsavel_ato: document.getElementById("pneu-responsavel-ato").value,
        secretaria: currentSecretariat.value,
      };
      const formulario = new FormData();
      formulario.append("arquivo", requisicaoArquivo.files[0]);
      formulario.append("dados_json", JSON.stringify(dadosPneus));
      const response = await fetch("/api/requisicoes/pneus/download", { method: "POST", body: formulario });
      if (!response.ok) {
        const payload = await response.json();
        throw new Error(payload.detail || "Não foi possível gerar as requisições de pneus.");
      }
      const blob = await response.blob();
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "requisicoes_pneus.zip";
      link.click();
      URL.revokeObjectURL(link.href);
      requisicaoStatus.textContent = "Requisições separadas por fornecedor e geradas com sucesso.";
      requisicaoStatus.className = "status success";
      return;
    }
    if (requisicaoTipo.value === "impressora") {
      const dadosImpressoras = {
        secretaria: currentSecretariat.value,
        destino: document.getElementById("requisicao-destino").value,
        fonte_recurso: document.getElementById("requisicao-fonte").value,
        contrato: document.getElementById("impressora-contrato").value,
        responsavel_nome: document.getElementById("impressora-responsavel-nome").value,
        responsavel_cargo: document.getElementById("impressora-responsavel-cargo").value,
        responsavel_ato: document.getElementById("impressora-responsavel-ato").value,
      };
      const formulario = new FormData();
      formulario.append("arquivo", requisicaoArquivo.files[0]);
      formulario.append("dados_json", JSON.stringify(dadosImpressoras));
      const response = await fetch("/api/requisicoes/impressoras/download", { method: "POST", body: formulario });
      if (!response.ok) {
        const payload = await response.json();
        throw new Error(payload.detail || "Não foi possível gerar a requisição de impressoras.");
      }
      const blob = await response.blob();
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "requisicao_impressoras.xlsx";
      link.click();
      URL.revokeObjectURL(link.href);
      requisicaoStatus.textContent = "Requisição de impressoras gerada com sucesso.";
      requisicaoStatus.className = "status success";
      return;
    }
    const dados = {
      fornecedor: document.getElementById("requisicao-fornecedor").value,
      endereco: document.getElementById("requisicao-endereco").value,
      cidade: document.getElementById("requisicao-cidade").value,
      destino: document.getElementById("requisicao-destino").value,
      fonte_recurso: document.getElementById("requisicao-fonte").value,
      identificacao: document.getElementById("requisicao-identificacao").value,
      desconto: document.getElementById("requisicao-desconto").value,
      itens: itensRequisicao,
      placa: metadadosRequisicao.placa,
      numero_orcamento: metadadosRequisicao.numero_orcamento,
      secretaria: currentSecretariat.value,
    };
    const response = await fetch("/api/requisicoes/download", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tipo: document.getElementById("requisicao-tipo").value, dados }),
    });
    if (!response.ok) {
      const payload = await response.json();
      throw new Error(payload.detail || "Não foi possível gerar a requisição.");
    }
    const blob = await response.blob();
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    const disposicao = response.headers.get("Content-Disposition") || "";
    const nomeUtf8 = disposicao.match(/filename\*=UTF-8''([^;]+)/i);
    link.download = nomeUtf8 ? decodeURIComponent(nomeUtf8[1]) : "requisicao.xlsx";
    link.click();
    URL.revokeObjectURL(link.href);
    requisicaoStatus.textContent = "Requisição gerada com sucesso.";
    requisicaoStatus.className = "status success";
  } catch (error) {
    requisicaoStatus.textContent = error.message;
    requisicaoStatus.className = "status error";
  } finally {
    requisicaoDownload.disabled = false;
  }
});

const relatorioMes = document.getElementById("relatorio-mes");
const agoraRelatorio = new Date();
relatorioMes.value = `${agoraRelatorio.getFullYear()}-${String(agoraRelatorio.getMonth() + 1).padStart(2, "0")}`;
document.getElementById("relatorio-download").addEventListener("click", async () => {
  const status = document.getElementById("relatorio-status");
  if (!relatorioMes.value) {
    status.textContent = "Selecione o mês do relatório.";
    status.className = "status error";
    return;
  }
  const [ano, mes] = relatorioMes.value.split("-");
  const parametros = new URLSearchParams({ ano, mes });
  if (currentSecretariat.value) parametros.set("secretaria", currentSecretariat.value);
  status.textContent = "Gerando relatório...";
  try {
    const response = await fetch(`/api/requisicoes/relatorio?${parametros}`);
    if (!response.ok) {
      const payload = await response.json();
      throw new Error(payload.detail || "Não foi possível gerar o relatório.");
    }
    const blob = await response.blob();
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `RELATORIO VEICULOS ${ano}-${mes}.xlsx`;
    link.click();
    URL.revokeObjectURL(link.href);
    status.textContent = "Relatório gerado com sucesso.";
    status.className = "status success";
  } catch (error) {
    status.textContent = error.message;
    status.className = "status error";
  }
});

verificarAutenticacao();

const aiSensitiveFields = new Set([
  "fornecedor_nome", "fornecedor_documento", "responsavel_nome", "autoridade_nome",
  "fiscal_nome", "fiscal_portaria", "dotacoes"
]);

function aiDocumentType(formElement) {
  if (formElement.id === "dfd-form") return "DFD";
  if (formElement.id === "etp-form") return "ETP";
  if (formElement.id === "etp-obras-form") return "ETP de obras";
  if (formElement.id === "tr-form") return "Termo de Referência";
  return "Documento";
}

function aiContext(formElement, activeField) {
  const context = {};
  for (const element of formElement.elements) {
    if (!element.name || element === activeField || aiSensitiveFields.has(element.name)) continue;
    if (!["INPUT", "TEXTAREA", "SELECT"].includes(element.tagName)) continue;
    const value = String(element.value || "").trim();
    if (value && value.length <= 2000) context[element.name] = value;
  }
  return context;
}

function showAiSuggestion(field, suggestion) {
  field.closest("label")?.querySelector(".ai-suggestion")?.remove();
  const panel = document.createElement("div");
  panel.className = "ai-suggestion";
  const heading = document.createElement("strong");
  heading.textContent = "Sugestão da IA — revise antes de usar";
  const preview = document.createElement("div");
  preview.className = "ai-suggestion-text";
  preview.textContent = suggestion;
  const actions = document.createElement("div");
  actions.className = "ai-suggestion-actions";
  const accept = document.createElement("button");
  accept.type = "button";
  accept.textContent = "Usar sugestão";
  const discard = document.createElement("button");
  discard.type = "button";
  discard.className = "secondary-button";
  discard.textContent = "Descartar";
  accept.addEventListener("click", () => {
    field.value = suggestion;
    field.dispatchEvent(new Event("input", { bubbles: true }));
    panel.remove();
    field.focus();
  });
  discard.addEventListener("click", () => panel.remove());
  actions.append(accept, discard);
  panel.append(heading, preview, actions);
  field.closest("label")?.append(panel);
}

const aiWorkspaceForm = document.getElementById("ai-workspace-form");
const aiWorkspaceStatus = document.getElementById("ai-workspace-status");
const aiWorkspaceSubmit = document.getElementById("ai-workspace-submit");
const aiWorkspaceResultSection = document.getElementById("ai-workspace-result-section");
const aiWorkspaceResult = document.getElementById("ai-workspace-result");

aiWorkspaceForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  aiWorkspaceSubmit.disabled = true;
  aiWorkspaceStatus.textContent = "Lendo o exemplo e preparando a sugestão...";
  aiWorkspaceStatus.className = "status";
  try {
    const response = await fetch("/api/ai/transform-example", {
      method: "POST",
      body: new FormData(aiWorkspaceForm),
    });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.detail || "Não foi possível adaptar o documento.");
    aiWorkspaceResult.value = payload.result;
    aiWorkspaceResultSection.classList.remove("hidden");
    aiWorkspaceStatus.textContent = "Sugestão gerada. Revise todos os dados antes de utilizar.";
    aiWorkspaceStatus.className = "status success";
  } catch (error) {
    aiWorkspaceStatus.textContent = error.message;
    aiWorkspaceStatus.className = "status error";
  } finally {
    aiWorkspaceSubmit.disabled = false;
  }
});

document.getElementById("ai-copy-result").addEventListener("click", async () => {
  await navigator.clipboard.writeText(aiWorkspaceResult.value);
  aiWorkspaceStatus.textContent = "Texto copiado.";
  aiWorkspaceStatus.className = "status success";
});

document.getElementById("ai-download-result").addEventListener("click", () => {
  const blob = new Blob([aiWorkspaceResult.value], { type: "text/plain;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "texto-adaptado-ia.txt";
  link.click();
  URL.revokeObjectURL(link.href);
});

async function requestAiSuggestion(button, field, formElement) {
  const originalText = button.textContent;
  button.disabled = true;
  button.textContent = "Gerando sugestão...";
  try {
    const label = field.closest("label")?.childNodes[0]?.textContent?.trim() || field.name;
    const response = await fetch("/api/ai/suggest", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        document_type: aiDocumentType(formElement),
        field: label,
        current_text: field.value,
        context: aiContext(formElement, field),
      }),
    });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.detail || "Não foi possível gerar a sugestão.");
    showAiSuggestion(field, payload.suggestion);
  } catch (error) {
    window.alert(error.message);
  } finally {
    button.disabled = false;
    button.textContent = originalText;
  }
}

async function initializeAiAssistance() {
  try {
    const response = await fetch("/api/ai/status");
    if (!response.ok || !(await response.json()).enabled) return;
    document.querySelectorAll("#dfd-form textarea, #etp-form textarea, #etp-obras-form textarea, #tr-form textarea")
      .forEach((field) => {
        if (!field.name || aiSensitiveFields.has(field.name)) return;
        const button = document.createElement("button");
        button.type = "button";
        button.className = "ai-button";
        button.textContent = "Sugerir com IA";
        button.addEventListener("click", () => requestAiSuggestion(button, field, field.form));
        field.insertAdjacentElement("afterend", button);
      });
  } catch (_) {
    // O restante do sistema continua disponível se o provedor estiver indisponível.
  }
}
