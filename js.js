async function convertir() {
    const montoUSD = document.getElementById("usdInput").value;
    const resultadoDiv = document.getElementById("resultado");

    if (!montoUSD) {
        resultadoDiv.innerHTML = "Por favor ingrese un monto.";
        return;
    }

    const apiKey = "6127cb992828d9e0f1b6a0fe";
    const url = "https://v6.exchangerate-api.com/v6/6127cb992828d9e0f1b6a0fe/latest/USD";

    try {
        const respuesta = await fetch(url);
        const datos = await respuesta.json();

        const tasaPYG = datos.conversion_rates.PYG;
        const tasaARS = datos.conversion_rates.ARS;
        const tasaBRL = datos.conversion_rates.BRL;

        const enPYG = montoUSD * tasaPYG;
        const enARS = montoUSD * tasaARS;
        const enBRL = montoUSD * tasaBRL;

        resultadoDiv.innerHTML = `
            <strong>Resultados:</strong><br><br>
            🇵🇾 Guaraníes (PYG): <b>${enPYG.toLocaleString()}</b><br>
            🇦🇷 Pesos Argentinos (ARS): <b>${enARS.toLocaleString()}</b><br>
            🇧🇷 Reales (BRL): <b>${enBRL.toLocaleString()}</b>
        `;
    } catch (error) {
        resultadoDiv.innerHTML = "Error al conectar con la API.";
        console.error(error);
    }
}