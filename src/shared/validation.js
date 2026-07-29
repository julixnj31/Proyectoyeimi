const validator = {
    error(message) {
        const error = new Error(message);
        error.statusCode = 400;
        throw error;
    },
    requerido(value, fieldName) {
        if (!value || (typeof value === 'string' && !value.trim())) {
            this.error(`${fieldName} es requerido`);
        }
    },
    email(value) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (value && !re.test(value)) {
            this.error('Correo electronico invalido');
        }
    },
    documento(value) {
        if (value && !/^\d{5,15}$/.test(value)) {
            this.error('Documento invalido (5-15 digitos)');
        }
    },
    telefono(value) {
        if (value && !/^\d{7,15}$/.test(value)) {
            this.error('Telefono invalido (7-15 digitos)');
        }
    },
    nit(value) {
        if (value && !/^\d{5,20}$/.test(value)) {
            this.error('NIT invalido (5-20 digitos)');
        }
    },
    longitud(value, min, max, fieldName) {
        if (value && (value.length < min || value.length > max)) {
            this.error(`${fieldName} debe tener entre ${min} y ${max} caracteres`);
        }
    }
};

module.exports = validator;
