// Cl_Ministerio

export default class Cl_Ministerio {
    constructor() {
        this.acMontoImpNivel = 0.0;
        this.acTotalImpuestos = 0.0;
        this.acTotalCompensacion = 0.0;
        this.menorMonto = 0.0;
        this.cedMenor = "";
    }

    procesarMaestro(mstr) {
        this.acTotalImpuestos += mstr.calcularImpuesto();

        if (mstr.nivel === 3 || mstr.nivel === 6) this.acTotalCompensacion += mstr.bonoCompIni();
        if (mstr.nivel === 1 || mstr.nivel === 2) this.acMontoImpNivel += mstr.calcularImpuesto();

        if (mstr.totalPagoFinal() < this.menorMonto || this.menorMonto === 0.0) {
            this.menorMonto = mstr.totalPagoFinal();
            this.cedMenor = mstr.mostrarCedula();
        }
    }

    totalBonoCompNivel() {
        return this.acTotalCompensacion;
    }

    porcImpuestos() {
        return this.acMontoImpNivel / this.acTotalImpuestos * 100;
    }

    cedMenorPagado() {
        return this.cedMenor;
    }
}