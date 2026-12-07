/* ============ DADOS (para mudar o conteúdo, edite só aqui) ============ */
// Número do WhatsApp da clínica: DDI + DDD + número, só dígitos (ex.: "5500000000000").
// Deixe vazio enquanto não houver um número real: o formulário avisa que é demonstração.
const WHATSAPP = "";
 
const servicos = [
  { nome: "Clareamento dental",  texto: "Avaliação prévia para indicar se o clareamento é adequado ao seu caso e qual técnica utilizar." },
  { nome: "Lentes e facetas",    texto: "Opções para ajustar a forma e a cor dos dentes, indicadas após avaliação individual." },
  { nome: "Ortodontia",          texto: "Acompanhamento para corrigir o posicionamento dos dentes e da mordida, com plano definido caso a caso." },
  { nome: "Implantes",           texto: "Reabilitação de dentes ausentes, com avaliação clínica e exames para definir a melhor indicação." },
  { nome: "Limpeza e prevenção", texto: "Consultas de rotina e remoção de placa e tártaro, com orientações de higiene bucal." },
  { nome: "Odontopediatria",     texto: "Atendimento voltado a crianças, com linguagem acessível e acolhimento em cada consulta." }
];
 
// Perfis demonstrativos: substitua pelos profissionais reais (nome, especialidade e CRO).
const equipe = [
  { nome: "Dra. Helena Duarte", area: "Implantodontia · perfil demonstrativo" },
  { nome: "Dr. Rafael Menezes", area: "Ortodontia · perfil demonstrativo" },
  { nome: "Dra. Camila Torres", area: "Estética do sorriso · perfil demonstrativo" }
];
 
/* ============ RENDERIZAÇÃO DOS CARDS ============ */
const cards = document.getElementById("cards");
servicos.forEach((s, i) => {
  const num = String(i + 1).padStart(2, "0"); // 1 -> "01"
  cards.insertAdjacentHTML("beforeend",
    `<article class="card reveal">
       <div class="num">${num}</div>
       <h3>${s.nome}</h3>
       <p>${s.texto}</p>
     </article>`);
});
 
/* ============ RENDERIZAÇÃO DA EQUIPE ============ */
const team = document.getElementById("team");
equipe.forEach(m => {
  // remove o "Dr."/"Dra." e pega a primeira letra do nome
  const inicial = m.nome.replace(/^Dra?\.\s*/, "")[0];
  team.insertAdjacentHTML("beforeend",
    `<div class="member reveal">
       <div class="avatar" aria-hidden="true">${inicial}</div>
       <h3>${m.nome}</h3>
       <p>${m.area}</p>
     </div>`);
});
 
/* ============ SELECT DO FORMULÁRIO (reaproveita o array de serviços) ============ */
const select = document.getElementById("tratamento");
select.innerHTML = '<option value="">Ainda não sei</option>' +
  servicos.map(s => `<option>${s.nome}</option>`).join("");
 
/* ============ MENU MOBILE ============ */
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  const aberto = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", aberto);
});
document.addEventListener("keydown", e => {   // Esc fecha o menu
  if (e.key === "Escape" && nav.classList.contains("open")) {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", false);
    menuBtn.focus();
  }
});
nav.addEventListener("click", e => {          // fecha ao clicar num link
  if (e.target.tagName === "A") {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", false);
  }
});
 
/* ============ ANIMAÇÃO AO ROLAR (IntersectionObserver) ============ */
const observer = new IntersectionObserver(entradas => {
  entradas.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("visible");
      observer.unobserve(e.target);           // anima só uma vez
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
 
/* ============ VALIDAÇÃO + ENVIO PARA O WHATSAPP ============ */
const form = document.getElementById("form");
const nome = document.getElementById("nome");
const telefone = document.getElementById("telefone");
const status = document.getElementById("status");
 
function mostrarErro(campo, idErro, mensagem) {
  document.getElementById(idErro).textContent = mensagem;
  campo.setAttribute("aria-invalid", mensagem ? "true" : "false");
  return !mensagem;                           // true se está válido
}
 
// limpa o erro de cada campo assim que a pessoa volta a digitar
nome.addEventListener("input", () => mostrarErro(nome, "erro-nome", ""));
telefone.addEventListener("input", () => mostrarErro(telefone, "erro-telefone", ""));
 
form.addEventListener("submit", e => {
  e.preventDefault();                         // não recarrega a página
  status.textContent = "";
 
  const digitos = telefone.value.replace(/\D/g, ""); // só números
  const nomeOk = mostrarErro(nome, "erro-nome",
    nome.value.trim().length < 3 ? "Informe seu nome." : "");
  const telOk = mostrarErro(telefone, "erro-telefone",
    digitos.length < 10 || digitos.length > 11 ? "Informe DDD + número." : "");
  if (!nomeOk || !telOk) return;
 
  // sem número configurado, não abre link nenhum: avisa que é demonstração
  if (!WHATSAPP) {
    status.textContent = "Dados conferidos. Esta é uma versão de demonstração: o número de WhatsApp da clínica ainda não foi configurado.";
    return;
  }
 
  const linhas = [
    `Olá! Sou ${nome.value.trim()} e gostaria de agendar uma avaliação.`,
    `Interesse: ${select.value || "ainda não sei"}.`,
    `Telefone: ${telefone.value.trim()}.`,
    document.getElementById("mensagem").value.trim()
  ].filter(Boolean);                          // descarta a mensagem se vier vazia
 
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(linhas.join("\n"))}`, "_blank", "noopener");
});
 
/* ============ ANO NO RODAPÉ ============ */
document.getElementById("ano").textContent = new Date().getFullYear();
 
