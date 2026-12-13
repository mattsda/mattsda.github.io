document.documentElement.classList.add("js");

// O quadrado: destaca a tela do computador ou a do celular.
document.querySelectorAll("[data-quadro]").forEach((bloco) => {
  const quadro = bloco.querySelector(".quadro");
  const botoes = bloco.querySelectorAll("[data-ver]");
  botoes.forEach((b) => b.addEventListener("click", () => {
    botoes.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    quadro.dataset.modo = b.dataset.ver;
  }));
});

// A barra aparece depois do topo e marca a seção atual.
const barra = document.querySelector(".barra");
const topo = document.getElementById("topo");
if (barra && topo && "IntersectionObserver" in window) {
  new IntersectionObserver(([e]) => barra.classList.toggle("aparece", !e.isIntersecting), { threshold: 0.25 }).observe(topo);
  const links = [...barra.querySelectorAll(".barra-links a")];
  const marcar = new IntersectionObserver((itens) => itens.forEach((it) => {
    if (it.isIntersecting) links.forEach((l) => l.setAttribute("aria-current", String(l.getAttribute("href") === "#" + it.target.id)));
  }), { rootMargin: "-45% 0px -50% 0px" });
  links.forEach((l) => { const s = document.querySelector(l.getAttribute("href")); if (s) marcar.observe(s); });
} else if (barra) barra.classList.add("aparece");

// Entradas: título, texto e tela de cada seção, em sequência.
const reduzido = matchMedia("(prefers-reduced-motion: reduce)").matches;
const alvos = [];
document.querySelectorAll(".caso, .ferramentas, .contato, .rodape, .numeros, .metodo").forEach((secao) => {
  [...secao.querySelectorAll("h2, .caso-lide, .caso-itens, .caso-pilha, .caso-texto > .link, .quadro, .alternar, .ferramentas-frase, .ferramentas-lista > div, .contato h2, .contato-corpo > *, .rodape-menu > div, .rodape-nota, .passo-tela, .passo p, .passo h3, .numeros-grade > div, .linha-lista li, .numeros > h2, .linha h2")]
    .forEach((el, i) => { el.classList.add("revelar"); el.style.setProperty("--i", String(i % 8)); alvos.push(el); });
});
document.querySelectorAll(".painel-linha").forEach((el) => { el.classList.add("revelar"); alvos.push(el); });
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((itens) => itens.forEach((it) => {
    if (it.isIntersecting) { it.target.classList.add("visivel"); io.unobserve(it.target); }
  }), { rootMargin: "0px 0px -10% 0px" });
  alvos.forEach((el) => io.observe(el));
} else alvos.forEach((el) => el.classList.add("visivel"));

// O cartão do topo recua enquanto a página desce.
const cartao = document.getElementById("cartao");
if (cartao && !reduzido) {
  let pedido = 0;
  const mover = () => {
    pedido = 0;
    const p = Math.min(1, window.scrollY / window.innerHeight);
    cartao.style.transform = `translateY(${p * 18}vh) scale(${1 - p * 0.22})`;
  };
  addEventListener("scroll", () => { if (!pedido) pedido = requestAnimationFrame(mover); }, { passive: true });
}

// Como eu trabalho: acende o verbo do passo que está no meio da tela.
const verbos = [...document.querySelectorAll(".metodo-verbos li")];
if (verbos.length && "IntersectionObserver" in window) {
  verbos[0].classList.add("ativo");
  const acende = new IntersectionObserver((itens) => itens.forEach((it) => {
    if (!it.isIntersecting) return;
    const n = it.target.dataset.passo;
    verbos.forEach((v) => v.classList.toggle("ativo", v.dataset.verbo === n));
  }), { rootMargin: "-45% 0px -45% 0px" });
  document.querySelectorAll(".passo").forEach((p) => acende.observe(p));
}

// No celular, os projetos abrem mostrando a tela do celular, que dá para ler.
if (matchMedia("(max-width: 860px)").matches) {
  document.querySelectorAll('[data-quadro] [data-ver="cel"]').forEach((b) => b.click());
}
