const MAX_POKEMONS = 1302;
const listWrapper = document.querySelector(".list-wrapper");
const searchInput = document.querySelector("#search-input");
const numberFilter = document.querySelector("#number");
const nameFilter = document.querySelector("#name");
const closeButton = document.querySelector(".search-close-icon");
const notFoundMessage = document.querySelector("#not-found-message");

function updateSearchIcon() {
    if (searchInput.value.length > 0) {
        closeButton.classList.add("search-close-icon-visible");
    } else {
        closeButton.classList.remove("search-close-icon-visible");
    }
}

searchInput.addEventListener("keyup", () => {
    handleSearch();
    updateSearchIcon();
});

searchInput.addEventListener("input", updateSearchIcon);
closeButton.addEventListener("click", clearSearch);
numberFilter.addEventListener("change", handleSearch);
nameFilter.addEventListener("change", handleSearch);

// Gerenciar abertura/fechamento do filtro
const sortIcon = document.querySelector("#sort-icon");
const filterWrapper = document.querySelector(".filter-wrapper");

sortIcon.addEventListener("click", () => {
    filterWrapper.classList.toggle("filter-wrapper-open");
});

// Fechar filtro ao clicar fora
document.addEventListener("click", (e) => {
    if (!e.target.closest(".sort-wrapper")) {
        filterWrapper.classList.remove("filter-wrapper-open");
    }
});

let allPokemons = [];

fetch(`https://pokeapi.co/api/v2/pokemon?limit=${MAX_POKEMONS}`)
 .then((response) => response.json())
 .then((data) => {
    allPokemons = data.results;
    displayPokemons(allPokemons);
 });

async function fetchPokemonDataBeforeRedirect(id) {
    try {
        const [pokemon, pokemonSpecies] = await Promise.all([
            fetch(`https://pokeapi.co/api/v2/pokemon/${id}`).then((res) => res.json()),
            fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`).then((res) => res.json())
        ]);
        return true;
    } catch(error) {
        console.error("Falha ao buscar dados do Pokémon antes do redirecionamento");
        return false;
    }
}

function displayPokemons(pokemon) {
    console.log("Mostrando", pokemon.length, "pokemons");

    listWrapper.innerHTML = "";

    pokemon.forEach((pokemon) => {
        const pokemonID = pokemon.url.split("/")[6];
        const listItem = document.createElement("div");
        listItem.className = "list-item";
        listItem.innerHTML = `
            <div class="number-wrap">
                <p class="caption-fonts">#${pokemonID}</p>
            </div>
            <div class="img-wrap">
                <img alt="${pokemon.name}" />
            </div>
            <div class="name-wrap">
                <p class="body3-fonts">${pokemon.name}</p>
            </div>
        `;

        const imgElement = listItem.querySelector(".img-wrap img");
        // fallback de imagens
        imgElement.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemonID}.png`;
        imgElement.onerror = () => {
            imgElement.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonID}.png`;
            imgElement.onerror = () => {
                imgElement.src = './assets/pokemon-placeholder.png';
            };
        };

        listItem.addEventListener("click", async () => {
            const success = await fetchPokemonDataBeforeRedirect(pokemonID);
            if (success) {
                window.location.href = `./detail.html?id=${pokemonID}`;
            }
        });

        listWrapper.appendChild(listItem);
    });
}

function handleSearch(){
    const searchTerm = searchInput.value.toLowerCase().trim();
    let filteredPokemons;

    if(numberFilter.checked){
        filteredPokemons = allPokemons.filter((pokemon) => {
            const pokemonID = pokemon.url.split("/")[6];
            return pokemonID.startsWith(searchTerm);
        });
    } else if(nameFilter.checked){
        filteredPokemons = allPokemons.filter((pokemon) =>
            pokemon.name.toLowerCase().startsWith(searchTerm)
        );
    } else {
        filteredPokemons = allPokemons;
    }

    displayPokemons(filteredPokemons);

    if(searchTerm && filteredPokemons.length === 0) {
        notFoundMessage.style.display = "block";
    } else {
        notFoundMessage.style.display = "none";
    }
}

function clearSearch(){
    searchInput.value = "";
    displayPokemons(allPokemons);
    notFoundMessage.style.display = "none";
}