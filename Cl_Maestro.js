// Cl_Maestro

export default class Cl_Maestro {
    constructor(cedula, nivel, montoNomina) {
        this.cedula = cedula;
        this.nivel = nivel;
        this.montoNomina = montoNomina;
    }

    set cedula(c) {
        this._cedula = parseInt(c);
    }

    get cedula() {
        return this._cedula;
    }

    set nivel(n) {
        this._nivel = parseInt(n);
    }

    get nivel() {
        return this._nivel;
    }

    set montoNomina(mN) {
        this._montoNomina = parseInt(mN);
    }

    get montoNomina() {
        return this._montoNomina;
    }

    mostrarCedula() {
        return this.cedula;
    }

    bonoCompIni() {
        if (this.nivel === 1 || this.nivel === 2) {
            return this.montoNomina * 0.25;
        } else if (this.nivel === 3) {
            return this.montoNomina * 0.20;
        } else if (this.nivel === 4 || this.nivel === 5) {
            return this.montoNomina * 0.15;
        } else {
            return this.montoNomina * 0.10;
        }
    }

    totalDevengado() {
        return this.montoNomina + this.bonoCompIni();
    }

    calcularImpuesto() {
        return this.totalDevengado() * 0.03;
    }

    totalPagoFinal() {
        return this.totalDevengado() - this.calcularImpuesto();
    }
}