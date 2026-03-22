import Card from "./components/card.jsx";
import Scoreboard from "./components/scoreboard.jsx";
import CardGrid from "./components/cardgrid.jsx";

// async function fetchData(url, name) {
//     try {
//         const response = fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
//         if (!response.ok) {
//             throw new Error(`Response status: ${response.status}`);
//         }
//         const result = await response.json();
//         console.log('result')
//     } catch (error) {
//         console.error(error.message);
//     }
// }

const DUMMY_CARDS = [
    { id: 1, name: "Pikachu", image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png" },
    { id: 2, name: "Charmander", image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png" },
    { id: 3, name: "Bulbasaur", image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png" },
];

function App() {
    return (
        <div>
            <Scoreboard />
            <CardGrid cards={DUMMY_CARDS} />
        </div>
    )
}

export default App;