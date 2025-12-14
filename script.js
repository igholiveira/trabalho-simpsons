const urlAPI = 'https://thesimpsonsapi.com/api/characters';

// Selecionamos a DIV onde vamos colocar os cards
const container = document.getElementById('container-cards');

// Função Assíncrona para buscar os dados
async function carregarPersonagens() {
    try {
        const resposta = await fetch(urlAPI);
        const dados = await resposta.json();
         const lista = dados.results;

        console.log("Lista de personagens:", lista);

        criarCards(lista);

    } catch (erro) {
        console.error("Erro ao buscar personagens:", erro);
        alert("Ops! Não conseguimos carregar os dados agora.");
    }
}

function criarCards(listaPersonagens) {
    // Limpa o container antes de adicionar (opcional, mas bom pra evitar duplicatas)
    container.innerHTML = '';

    listaPersonagens.forEach(personagem => {
        
        // 1. Cria o Card Principal
        const cartao = document.createElement('div');
        cartao.classList.add('card');

        const header = document.createElement('div');
        header.classList.add('card-header');

        const nome = document.createElement('h3');
        nome.textContent = personagem.name;

        const like = document.createElement('span');
        like.innerHTML = '&#9825;'; 
        like.classList.add('like-icon');
        header.appendChild(nome);
        header.appendChild(like);

        // 2. Cria a Imagem
        const img = document.createElement('img');
        img.src = `https://cdn.thesimpsonsapi.com/500${personagem.portrait_path}`; 
        img.alt = `Imagem do ${personagem.name}`;

        // 3. Cria as Informações (Profissão e Status)
        const infoContainer = document.createElement('div');
        infoContainer.classList.add('card-info');

        const profissao = document.createElement('p');
        profissao.textContent = personagem.occupation ? `Profissão: ${personagem.occupation}` : 'Profissão: Desconhecida';
        
        const status = document.createElement('span');
        status.textContent = `Status: ${personagem.status}`;
        
        if (personagem.status === 'Alive') {
            status.style.color = 'green';
        } else {
            status.style.color = 'red';
        }

        infoContainer.appendChild(profissao);
        infoContainer.appendChild(status);

        cartao.appendChild(header);
        cartao.appendChild(img);
        cartao.appendChild(infoContainer);

        container.appendChild(cartao);
    });
}

// Inicia
carregarPersonagens();