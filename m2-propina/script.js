const montoInput = document.getElementById("monto");
const personasInput = document.getElementById("personas");
const propinaInput = document.getElementById("propina");
const resultado = document.getElementById("resultado");
const boton = document.getElementById("calcular");

boton.addEventListener("click", () => {
  const monto = parseFloat(montoInput.value);
  const personas = parseFloat(personasInput.value);
  const propinaPorcentaje = parseFloat(propinaInput.value);

  // VALIDACIÓN
  if (monto <= 0 || personas < 1 || isNaN(monto) || isNaN(personas)) {
    resultado.textContent = "Datos inválidos";
    return;
  }

  // CÁLCULO
  const propina = (monto * propinaPorcentaje) / 100;
  const total = monto + propina;
  const porPersona = total / personas;

  // RENDER
  resultado.innerHTML = `
    Propina: $${propina.toFixed(2)} <br>
    Total: $${total.toFixed(2)} <br>
    Por persona: $${porPersona.toFixed(2)}
  `;
});