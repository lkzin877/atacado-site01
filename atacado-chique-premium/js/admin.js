// SENHA (MUDE AQUI!)
const SENHA_ADMIN = "chique123";

document.addEventListener('DOMContentLoaded', function() {
    if (!localStorage.getItem('admin_ok')) {
        const senha = prompt('Senha Admin:');
        if (senha !== SENHA_ADMIN) {
            alert('Senha errada!');
            window.close();
            return;
        }
        localStorage.setItem('admin_ok', 'true');
    }
    
    carregarTudo();
    configurarMenu();
});

function carregarTudo() {
    carregarConfig();
    carregarProdutos();
    carregarAvaliacoes();
}

function configurarMenu() {
    document.querySelectorAll('.nav-item').forEach(item => {
        item.onclick = (e) => {
            e.preventDefault();
            const target = item.getAttribute('href').substring(1);
            
            // Menu ativo
            document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            
            // Seção ativa
            document.querySelectorAll('.admin-section').forEach(s => s.classList.remove('active'));
            document.getElementById(target).classList.add('active');
            
            document.getElementById('page-title').textContent = item.textContent.trim();
        }
    });
}

function carregarConfig() {
    fetch('data/config.json')
        .then(r => r.json())
        .then(data => {
            document.getElementById('whatsapp-numero').value = data.whatsapp;
            document.getElementById('horario').value = data.horario;
            document.getElementById('endereco').value = data.endereco;
        });
}

function carregarProdutos() {
    fetch('data/produtos.json')
        .then(r => r.json())
        .then(produtos => {
            const tbody = document.querySelector('#produtos-table tbody');
            tbody.innerHTML = '';
            produtos.forEach((p, i) => {
                tbody.innerHTML += `
                    <tr>
                        <td><i class="fas ${p.icone}"></i></td>
                        <td>${p.nome}</td>
                        <td>${p.desc}</td>
                        <td>
                            <button class="btn-edit" onclick="editarProduto(${i})">Editar</button>
                            <button class="btn-delete" onclick="deletarProduto(${i})">Deletar</button>
                        </td>
                    </tr>
                `;
            });
        });
}

function carregarAvaliacoes() {
    fetch('data/avaliacoes.json')
        .then(r => r.json())
        .then(avaliacoes => {
            document.getElementById('total-avaliacoes').textContent = avaliacoes.length;
            const tbody = document.querySelector('#avaliacoes-table tbody');
            tbody.innerHTML = '';
            avaliacoes.forEach((a, i) => {
                tbody.innerHTML += `
                    <tr>
                        <td>${a.cliente}</td>
                        <td>⭐⭐⭐⭐⭐</td>
                        <td>${a.comentario}</td>
                        <td>${a.data}</td>
                        <td>
                            <button class="btn-delete" onclick="deletarAvaliacao(${i})">Deletar</button>
                        </td>
                    </tr>
                `;
            });
        });
}

function salvarConfig() {
    const config = {
        whatsapp: document.getElementById('whatsapp-numero').value,
        horario: document.getElementById('horario').value,
        endereco: document.getElementById('endereco').value
    };
    
    fetch('data/config.json', {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(config)
    }).then(() => alert('Configurações salvas!'));
}

// Modais
function openModal(id) {
    document.getElementById(id).classList.add('active');
}

function closeModal() {
    document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
}

// ALERTA: Funcionalidades básicas funcionando!
// Para salvar de verdade, precisa do deploy (próximo passo)
alert('Admin básico funcionando! Faça deploy para salvar de verdade.');