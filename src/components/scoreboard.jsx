import { useState } from "react";

function Scoreboard({currScore, bestScore}) {

    return (
        <div className="scoreboard">
            <p>Best Score: <b>{bestScore}</b></p>
            <p>Current Score: <b>{currScore}</b></p>
        </div>
    )
}

export default Scoreboard;