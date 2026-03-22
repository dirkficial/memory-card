import Card from "./card.jsx";

function CardGrid({cards, onClick}) {
    return (
        <div>
            {cards.map(card => {
                return <Card key = {card.id} card={card} onClick={onClick}/>
            })}
        </div>
    )
}

export default CardGrid;