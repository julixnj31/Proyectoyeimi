let USUARIO_ACTUAL = null;

function mostrarLogin() {
    document.getElementById('loginContainer').classList.remove('hidden');
    document.getElementById('mainContainer').classList.add('hidden');
    document.getElementById('loginContainer').innerHTML = `
        <div class="login-card">
            <h1>Sistema de Seguridad</h1>
            <p>Gestion de Incidentes Informaticos</p>
            <div class="form-group">
                <label>Correo electronico</label>
                <input type="email" id="loginEmail" placeholder="correo@empresa.com" autofocus>
            </div>
            <div class="form-group">
                <label>Contrasena</label>
                <input type="password" id="loginPassword" placeholder="••••••">
            </div>
            <button class="btn-primary" onclick="iniciarSesion()">Iniciar Sesion</button>
            <div id="loginError" class="login-error"></div>
        </div>
    `;
    document.getElementById('loginPassword').addEventListener('keydown', e => {
        if (e.key === 'Enter') iniciarSesion();
    });
}

async function iniciarSesion() {
    const correo = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const errorDiv = document.getElementById('loginError');
    try {
        const res = await API.post('/api/login', { correo, password }, false);
        API.setToken(res.token);
        USUARIO_ACTUAL = res;
        document.getElementById('loginContainer').classList.add('hidden');
        document.getElementById('mainContainer').classList.remove('hidden');
        document.getElementById('userInfoSidebar').textContent = res.nombre + ' ' + res.apellido;
        navegar('dashboard');
    } catch (e) {
        errorDiv.textContent = 'Credenciales invalidas';
    }
}

function cerrarSesion() {
    API.setToken(null);
    USUARIO_ACTUAL = null;
    mostrarLogin();
}

function navegar(pagina) {
    document.querySelectorAll('.nav-item').forEach(a => a.classList.remove('active'));
    const navItem = document.querySelector(`.nav-item[data-page="${pagina}"]`);
    if (navItem) navItem.classList.add('active');

    switch(pagina) {
        case 'dashboard': renderDashboard(); break;
        case 'usuarios': renderUsuarios(); break;
        case 'empresas': renderEmpresas(); break;
        case 'incidentes': renderIncidentes(); break;
        case 'alertas': renderAlertas(); break;
        case 'reportes': renderReportes(); break;
        case 'configuracion': renderConfiguracion(); break;
    }
}

mostrarLogin();