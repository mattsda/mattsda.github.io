document.documentElement.classList.add("js");

// O quadrado: alterna a tela entre computador e celular.
document.querySelectorAll("[data-quadro]").forEach((bloco) => {
  const quadro = bloco.querySelector(".quadro");
  const img = quadro.querySelector("img");
  const botoes = bloco.querySelectorAll("[data-ver]");
  botoes.forEach((b) => b.addEventListener("click", () => {
    const ver = b.dataset.ver;
    if (b.getAttribute("aria-pressed") === "true") return;
    botoes.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    quadro.classList.add("trocando");
    const nova = new Image();
    nova.src = img.dataset[ver];
    const trocar = () => {
      img.src = nova.src;
      quadro.classList.toggle("no-celular", ver === "cel");
      requestAnimationFrame(() => quadro.classList.remove("trocando"));
    };
    nova.decode ? nova.decode().then(trocar, trocar) : (nova.onload = trocar);
  }));
});

// Entradas: título, texto e tela de cada seção, em sequência.
const reduzido = matchMedia("(prefers-reduced-motion: reduce)").matches;
const alvos = [];
document.querySelectorAll(".caso, .ferramentas, .contato-cartao, .rodape-menu").forEach((secao) => {
  [...secao.querySelectorAll("h2, .caso-lide, .caso-itens, .caso-pilha, .caso-texto > .link, .quadro, .alternar, .ferramentas-frase, .ferramentas-lista > div, .contato-cartao > *, .rodape-marca, nav a, .rodape-nota")]
    .forEach((el, i) => { el.classList.add("revelar"); el.style.setProperty("--i", String(i % 8)); alvos.push(el); });
});
document.querySelectorAll(".verbo-frase, .painel-linha").forEach((el) => { el.classList.add("revelar"); alvos.push(el); });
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
