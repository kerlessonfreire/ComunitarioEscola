// Marca link ativo
const links = document.querySelectorAll(".nav-link");
function marcarAtivo(id) {
  links.forEach(link => {
    link.classList.toggle("ativo", link.getAttribute("href") === "#" + id);
  });
}

// Scroll suave
links.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const alvo = document.querySelector(link.getAttribute("href"));
    alvo.scrollIntoView({ behavior: "smooth" });
    marcarAtivo(alvo.id);
  });
});

// Botões da tela inicial
document.querySelectorAll(".btn-card").forEach(botao => {
  botao.addEventListener("click", () => {
    const sec = botao.getAttribute("data-section");
    document.getElementById(sec).scrollIntoView({ behavior: "smooth" });
    marcarAtivo(sec);
  });
});

// Formulário
const form = document.getElementById("formInscricao");
const msgSucesso = document.getElementById("msgSucesso");

form.addEventListener("submit", e => {
  e.preventDefault();
  msgSucesso.style.display = "block";
  form.reset();
  setTimeout(() => msgSucesso.style.display = "none", 4000);
});

// Ano atual no rodapé
document.getElementById("anoAtual").textContent = new Date().getFullYear();