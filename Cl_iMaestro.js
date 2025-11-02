// Cl_iMaestro

export default class Cl_iMaestro {
    leerCedula() {
        return +prompt("Ingrese la Cédula del Maestro");
    }

    leerNivel() {
        return +prompt("Ingrese el Nivel del Maestro");
    }

    leerMontoNomina() {
        return +prompt("Ingrese el monto de la nómina del Maestro ");
    }

    reportarMaestro(c, mCI, mFC) {
        return `<br><b>DATOS DEL MAESTRO</b><br>
                <br>Cédula del Maestro: ${c}
                <br>Bono de Compensación Inicial: ${mCI}
                <br>Monto Final a Cobrar: ${mFC}<br>`;$
    }
}