import { useState } from "react";

function Scoreboard({currScore, bestScore}) {

    return (
        <div className="scoreboard">
            <p>Best Score: {bestScore}</p>
            <p>Current Score: {currScore}</p>
        </div>
    )
}

export default Scoreboard;