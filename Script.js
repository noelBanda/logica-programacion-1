function compararNumeros() {
  // Solicitar los números
  let num1 = parseFloat(prompt("Ingresa el primer número:"));
  let num2 = parseFloat(prompt("Ingresa el segundo número:"));
  let num3 = parseFloat(prompt("Ingresa el tercer número:"));

  const resultado = document.getElementById("resultado");

  // Validar si todos son iguales
  if (num1 === num2 && num2 === num3) {
    resultado.innerHTML = `<p>Todos los números son iguales: ${num1}</p>`;
    console.log("Todos los números son iguales.");
    return;
  }

  // Crear arreglo y ordenarlo
  let numeros = [num1, num2, num3];
  let ascendente = [...numeros].sort((a, b) => a - b);
  let descendente = [...numeros].sort((a, b) => b - a);

  // Identificar mayor, medio y menor
  let menor = ascendente[0];
  let medio = ascendente[1];
  let mayor = ascendente[2];

  // Mostrar resultados
  resultado.innerHTML = `
    <p>Mayor: ${mayor}</p>
    <p>Medio: ${medio}</p>
    <p>Menor: ${menor}</p>
    <p>Orden ascendente: ${ascendente.join(", ")}</p>
    <p>Orden descendente: ${descendente.join(", ")}</p>
  `;

  console.log("Mayor:", mayor);
  console.log("Medio:", medio);
  console.log("Menor:", menor);
  console.log("Ascendente:", ascendente);
  console.log("Descendente:", descendente);
}

