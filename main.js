/*
2. MINISTERIO DE EDUCACIÓN.

El Ministerio de Educación dispuso a darle un bono de compensación según el nivel de cada maestro, aplicando un porcentaje sobre el monto
de la nómina, según lo siguiente: Nivel 1 y Nivel 2 recibirán 25%, Nivel 3 recibirán 20%, Nivel 4 y 5 recibirán 15% y Nivel 6 recibirán 10%.
Pero tendrán que pagar un impuesto del 3% sobre el monto total devengado. De cada maestro se conoce: cédula, Nivel (1. Básico, 2. Medio,
3. Alto, 4. Plata, 5. Oro y 6. Platinum) y monto de nómina. Reporte por cada maestro su cédula, monto del bono de compensación inicial y monto
final a cobrar; y por el Ministerio:

a.- Monto total a pagar en bono de compensación de los maestros de nivel 3 y 6.
b.- Porcentaje correspondiente al monto pagado en impuestos por los maestros del nivel 1 y 2, en relación al monto total pagado en impuestos
de todos los maestros.
c.- Cédula del maestro con menor monto final a cobrar.
*/

import Cl_Ministerio from "./Cl_Ministerio.js";
import Cl_iMinisterio from "./Cl_iMinisterio.js";
import Cl_Maestro from "./Cl_Maestro.js";
import Cl_iMaestro from "./Cl_iMaestro.js";

let mintrIntr = new Cl_iMinisterio();
let mintr = new Cl_Ministerio();
let solicitud = 1;
let salida = document.getElementById("salida");

while(solicitud === 1) {
    let mstrIntr = new Cl_iMaestro();
    let c = mstrIntr.leerCedula();
    let n = mstrIntr.leerNivel();
    let mN = mstrIntr.leerMontoNomina();
    let mstr = new Cl_Maestro(c, n, mN);
    mintr.procesarMaestro(mstr);

    salida.innerHTML += mstrIntr.reportarMaestro(mstr.cedula, mstr.bonoCompIni(), mstr.totalPagoFinal());
    solicitud = +prompt("Desea procesar a otro Maestro? 1. Si o 2. No");
}

salida.innerHTML += mintrIntr.reporteMinisterio(mintr.totalBonoCompNivel(), mintr.porcImpuestos(), mintr.cedMenorPagado());

