const API = {
    _token: null,
    setToken(token) { this._token = token; },
    _headers(auth = true) {
        const h = { 'Content-Type': 'application/json' };
        if (auth && this._token) h['Authorization'] = 'Bearer ' + this._token;
        return h;
    },
    async get(url, auth = true) {
        const res = await fetch(url, { headers: this._headers(auth), cache: 'no-store' });
        if (!res.ok) throw new Error((await res.json()).error || 'Error de conexion');
        return res.json();
    },
    async post(url, data, auth = true) {
        const res = await fetch(url, { method: 'POST', headers: this._headers(auth), body: JSON.stringify(data), cache: 'no-store' });
        if (!res.ok) throw new Error((await res.json()).error || 'Error de conexion');
        return res.json();
    },
    async put(url, data, auth = true) {
        const res = await fetch(url, { method: 'PUT', headers: this._headers(auth), body: JSON.stringify(data), cache: 'no-store' });
        if (!res.ok) throw new Error((await res.json()).error || 'Error de conexion');
        return res.json();
    },
    async delete(url, auth = true) {
        const res = await fetch(url, { method: 'DELETE', headers: this._headers(auth), cache: 'no-store' });
        if (!res.ok) throw new Error((await res.json()).error || 'Error de conexion');
        return res.json();
    }
};
