function convertirMoneda() {
  let dolares = parseFloat(document.getElementById("dolares").value);
  let cotizacion = parseFloat(document.getElementById("cotizacion").value);
  let resultado = document.getElementById("resultadoConversion");

  if (isNaN(dolares) || isNaN(cotizacion)) {
    resultado.innerHTML = "Por favor, ingresá valores válidos.";
    return;
  }

  let pesos = dolares * cotizacion;
  resultado.innerHTML = `${dolares} USD equivalen a ${pesos.toLocaleString("es-AR")} pesos argentinos.`;
}

function calcularViaje() {
  let pasaje = parseFloat(document.getElementById("sede").value);
  let personas = parseInt(document.getElementById("personas").value);
  let dias = parseInt(document.getElementById("dias").value);
  let valijas = parseInt(document.getElementById("valijas").value);
  let peso = parseFloat(document.getElementById("peso").value);

  let resultado = document.getElementById("resultadoFinal");

  if (
    isNaN(pasaje) ||
    isNaN(personas) ||
    isNaN(dias) ||
    isNaN(valijas) ||
    isNaN(peso)
  ) {
    resultado.innerHTML = "Por favor, completá todos los datos.";
    return;
  }

  let costoPasajes = pasaje * personas;
  let costoHotel = dias * 150 * personas;
  let pesoPermitido = valijas * 23;

  let sobrepeso = 0;
  let costoSobrepeso = 0;

  if (peso > pesoPermitido) {
    sobrepeso = peso - pesoPermitido;
    costoSobrepeso = sobrepeso * 10;
  }

  let costoTotal = costoPasajes + costoHotel + costoSobrepeso;

  let recomendacion = "";

  if (costoTotal < 5000) {
    recomendacion = "¡Muy buen presupuesto! Es un viaje bastante conveniente.";
  } else if (costoTotal < 9000) {
    recomendacion = "Es un viaje posible, pero conviene revisar algunos gastos.";
  } else {
    recomendacion = "Es un viaje costoso. Tal vez conviene elegir otra sede o llevar menos equipaje.";
  }

  resultado.innerHTML = `
    <h3>Resultado del viaje</h3>
    <p><strong>Costo de pasajes:</strong> USD ${costoPasajes}</p>
    <p><strong>Costo de hotel:</strong> USD ${costoHotel}</p>
    <p><strong>Peso permitido:</strong> ${pesoPermitido} kg</p>
    <p><strong>Sobrepeso:</strong> ${sobrepeso} kg</p>
    <p><strong>Costo por sobrepeso:</strong> USD ${costoSobrepeso}</p>
    <p><strong>Costo total estimado:</strong> USD ${costoTotal}</p>
    <p><strong>Recomendación:</strong> ${recomendacion}</p>
  `;
}