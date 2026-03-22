import Card from "./components/card.jsx";
import Scoreboard from "./components/scoreboard.jsx";
import CardGrid from "./components/cardgrid.jsx";
import { useEffect, useState } from "react";

    async function fetchData(name) {
        try {
            const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
            if (!response.ok) {
                throw new Error(`Response status: ${response.status}`);
            }
            const result = await response.json();
            return result;
        } catch (error) {
            console.error(error.message);
        }
    }

const DUMMY_CARDS = [
    { id: 1, name: "Pikachu", image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png" },
    { id: 2, name: "Charmander", image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png" },
    { id: 3, name: "Bulbasaur", image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png" },
];

function App() {

    const [cards, setCards] = useState([]);

    useEffect(() => {
        async function loadPokemon() {
            const pokemons = ['pikachu', 'charmander', 'bulbasaur']
            const promises = pokemons.map(pokemon => fetchData(pokemon))
            const result = await Promise.all(promises);
            const cardData = result.map(p => ({
                id: p.id,
                name: p.name,
                image: p.sprites.front_default
            }));
            setCards(cardData);
        }
        loadPokemon();
    }, []);

    return (
        <div>
            <Scoreboard />
            <CardGrid cards={cards} />
        </div>
    )
}

export default App;