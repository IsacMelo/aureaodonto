/* ============ DADOS (para mudar o conteúdo, edite só aqui) ============ */
const WHATSAPP = "5586900000000"; // TROCAR: DDI + DDD + número, só dígitos
 
const servicos = [
  { nome: "Clareamento dental",  texto: "[TROCAR: uma frase.]" },
  { nome: "Lentes e facetas",    texto: "[TROCAR: uma frase.]" },
  { nome: "Ortodontia",          texto: "[TROCAR: uma frase.]" },
  { nome: "Implantes",           texto: "[TROCAR: uma frase.]" },
  { nome: "Limpeza e prevenção", texto: "[TROCAR: uma frase.]" },
  { nome: "Odontopediatria",     texto: "[TROCAR: uma frase.]" }
];
 
// Nomes fictícios, só de exemplo
const equipe = [
  { nome: "Dra. Helena Duarte", area: "Implantodontia · CRO-XX 00000" },
  { nome: "Dr. Rafael Menezes", area: "Ortodontia · CRO-XX 00000" },
  { nome: "Dra. Camila Torres", area: "Estética do sorriso · CRO-XX 00000" }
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
  // pega a primeira letra do primeiro nome depois do "Dr./Dra."
  const inicial = m.nome.split(" ")[1][0];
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
 
function mostrarErro(campo, idErro, mensagem) {
  document.getElementById(idErro).textContent = mensagem;
  campo.setAttribute("aria-invalid", mensagem ? "true" : "false");
  return !mensagem;                           // true se está válido
}
 
form.addEventListener("submit", e => {
  e.preventDefault();                         // não recarrega a página
 
  const digitos = telefone.value.replace(/\D/g, ""); // só números
  const nomeOk = mostrarErro(nome, "erro-nome",
    nome.value.trim().length < 3 ? "Informe seu nome." : "");
  const telOk = mostrarErro(telefone, "erro-telefone",
    digitos.length < 10 || digitos.length > 11 ? "Informe DDD + número." : "");
  if (!nomeOk || !telOk) return;
 
  const texto =
    `Olá! Sou ${nome.value.trim()} e gostaria de agendar uma avaliação.\n` +
    `Interesse: ${select.value || "ainda não sei"}.\n` +
    `Telefone: ${telefone.value}.\n` +
    document.getElementById("mensagem").value.trim();
 
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, "_blank");
});
 
/* ============ ANO NO RODAPÉ ============ */
document.getElementById("ano").textContent = new Date().getFullYear();
 