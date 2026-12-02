const container = document.getElementById('lista-pokemon');
const inputBusca = document.getElementById('busca');
let todosPokemons = [];


async function carregarPokemons() {
  const resposta = await fetch('https://pokeapi.co/api/v2/pokemon?limit=24');
  const dados = await resposta.json();

  
  const promessas = dados.results.map(p => fetch(p.url).then(res => res.json()));
  todosPokemons = await Promise.all(promessas);
  
  exibirPokemons(todosPokemons);
}

function exibirPokemons(lista) {
  container.innerHTML = lista.map(pokemon => `
    <div class="card">
      <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
      <h3>${pokemon.name}</h3>
      <p>Tipo: ${pokemon.types.map(t => t.type.name).join(', ')}</p>
    </div>
  `).join('');
}

inputBusca.addEventListener('input', (e) => {
  const termo = e.target.value.toLowerCase();
  const filtrados = todosPokemons.filter(p => p.name.includes(termo));
  exibirPokemons(filtrados);
});

carregarPokemons();