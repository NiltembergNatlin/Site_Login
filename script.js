/** Criando a Lista no computador Localmente  */
let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

// SAVE local Storage
function saveToStorage() {
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
}

// CREATE
function createUsuario(usuario) {
    usuario.id = Date.now();
    usuarios.push(usuario);
    saveToStorage();
    listarUsuarios();
}

// Exibe todos os Usuários
function listarUsuarios() {
    const lista = document.getElementById("listaUsuarios");
    lista.innerHTML = "";

    usuarios.forEach(usuario => {/** Percorre todos os usuários */
    if (usuario.email == email && usuario.senha == senha) {/** Verifica os dados */
    //alert("Usuário e Senha incorreta");
    login.innerHTML = 'Bem vindo, $(Usuario.nome)'

    }
        const li = document.createElement("li");
        li.innerHTML = `
            <strong>${usuario.nome}</strong> - ${usuario.email} - Senha: ${usuario.senha} ${usuario.idade} anos
            - Endereço: ${usuario.endereço}
            <button onclick="editarUsuario(${usuario.id})">Editar</button>
            <button onclick="deleteUsuario(${usuario.id})">Excluir</button>
        `;
        lista.appendChild(li);
    });
}

// UPDATE (completa)
function updateUsuario(id, novoUsuario) {
    usuarios = usuarios.map(usuario => usuario.id === id ? { ...novoUsuario, id } : usuario);
    saveToStorage();
    listarUsuarios();
}

// PATCH (parcial)
function patchUsuario(id, campo, valor) {
    usuarios = usuarios.map(usuario =>
        usuario.id === id ? { ...usuario, [campo]: valor } : usuario
    );
    saveToStorage();
    listarUsuarios();
}

// DELETE
function deleteUsuario(id) {
    usuarios = usuarios.filter(usuario => usuario.id !== id);
    saveToStorage();
    listarUsuarios();
}

// Editar (carrega no formulário)
function editarUsuario(id) {
    const usuario = usuarios.find(u => u.id === id);
    if (usuario) {
        document.getElementById("usuarioId").value = usuario.id;
        document.getElementById("nome").value = usuario.nome;
        document.getElementById("email").value = usuario.email;
        document.getElementById("idade").value = usuario.idade;
    }
}

// Submissão do formulário
document.getElementById("formUsuario").addEventListener("submit", function(e) {
    e.preventDefault();

    const id = document.getElementById("usuarioId").value;
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    const idade = document.getElementById("idade").value;

    const usuario = { nome, email, idade };

    if (id) {
        updateUsuario(Number(id), usuario);
    } else {
        createUsuario(usuario);
    }

    this.reset();
    document.getElementById("usuarioId").value = "";
});

// Inicialização
listarUsuarios();

function showPassword(){
    view = document.getElementById("senha").type;/* irá verificar o tipo do campo */
    if(view == "password"){
    document.getElementById("senha").type = "text";
    document.getElementById("validarSenha").type = "text";
}else{
    document.getElementById("senha").type = "password";
    document.getElementById("validarSenha").type = "password";
}
}

function login(){/** Olha as informações digitadas */
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;
/** H1 com id Login */
    const login = document.getElementById("login");

    usuarios.forEach(usuario=>{/** percorre todos usuarios */
        if(usuario.email == email && usuario.senha == senha){/** verifica os dados */
           // alert("Usuário e Senha corretos");
            login.innerHTML = `bem-vindo, ${usuario.nome} <br> VOCE mora: ${usuario.endereço}`;
        }
        else{
            alert("E-mail ou Senha Inválidos");
        }
    });
}

function saveUser(usuario){
    sessionStorage.setItem("nome",usuario.nome);
    sessionStorage.setItem("email",usuario.email);
    sessionStorage.setItem("idade",usuario.idade);
    sessionStorage.setItem("senha",usuario.senha);
    sessionStorage.setItem("cep",usuario.cep);
    sessionStorage.setItem("rua",usuario.rua);
    sessionStorage.setItem("cidade",usuario.cidade);
    sessionStorage.setItem("uf",usuario.uf);
    sessionStorage.setItem("ibge",usuario.ibge);


}

