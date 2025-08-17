// Saudação inicial
document.getElementById("btn").addEventListener("click", function () {
  const nome = document.getElementById("nome").value;
  if (nome) {
    document.getElementById("saudacao").innerText = `Olá, ${nome}! Bem-vindo ao meu currículo.`;
  } else {
    alert("Por favor, digite seu nome!");
  }
});

// Alterar cor de fundo com clique duplo
document.body.addEventListener("dblclick", function () {
  document.body.style.backgroundColor =
    document.body.style.backgroundColor === "lightblue" ? "white" : "lightblue";
});

// Canvas simples
const canvas = document.getElementById("grafico");
if (canvas.getContext) {
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "blue";
  ctx.fillRect(20, 50, 80, 80);

  ctx.fillStyle = "green";
  ctx.fillRect(120, 30, 100, 100);

  ctx.fillStyle = "red";
  ctx.fillRect(240, 70, 40, 60);
}
