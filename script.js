async function actualizar() {
  try {
    const res = await fetch('/datos');
    const datos = await res.json();
    document.getElementById('aulaA').textContent = datos.aulaA;
    document.getElementById('aulaB').textContent = datos.aulaB;
  } catch (e) {
    console.log('Sin conexión al ESP32');
  }
}

setInterval(actualizar, 1000);
