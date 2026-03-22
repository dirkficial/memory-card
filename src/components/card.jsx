function Card({card, onClick}) {
    return (
        <div className = "cardHolder">
            <div className="card-front">
                <button className="card" onClick={() => onClick(card)}>
                    <p className= "class-name">{card.name}</p>
                    <img 
                        src={card.image} 
                        alt={card.name} 
                    />
                </button>
            </div>
            <div className="card-back">
                {/* This is going to be a back of the card image */}
                <img src="" alt="" />
            </div>
        </div>
    )
}

export default Card;