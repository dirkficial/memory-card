import Card from "./card.jsx";

function CardGrid({cards}) {
    return (
        <div>
            {cards.map(card => {
                return <Card key = {card.id} card={card}/>
            })}
        </div>
    )
}

export default CardGrid;