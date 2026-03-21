function Card({card}) {
    return (
        <div className = "cardHolder">
            <div className="card-front">
                <button className="card">
                    <p className={card.name}>{card.name}</p>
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