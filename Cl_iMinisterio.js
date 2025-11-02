// Cl_iMinisterio

export default class Cl_iMinisterio {
    reporteMinisterio(tMC, pPI, cMM) {
        return `<br><b>MINISTERIO DE EDUCACIÓN</b><br>
                <br>a.- Monto total a pagar en bono de compensación de los maestros de nivel 3 y 6: ${tMC}$
                <br>b.- Porcentaje correspondiente al monto pagado en impuestos por los maestros del nivel 1 y 2, en relación al monto total 
                pagado en impuestos de todos los maestros: ${pPI}%
                <br>c.- Cédula del maestro con menor monto final a cobrar: ${cMM}`;
    }
}