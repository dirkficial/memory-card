function Card({card, onClick}) {
    const name = card.name.charAt(0).toUpperCase() + card.name.slice(1);
    
    return (
        <div className = "cardHolder">
            <div className="card-front">
                <button className="card" onClick={() => onClick(card)}>
                    <p className= "class-name">{name}</p>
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