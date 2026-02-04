let scoreA = 0;
let scoreB = 0;

function addScore(team) {
    let teamAName = document.getElementById("teamA").value;
    let teamBName = document.getElementById("teamB").value;

    if (teamAName === "" || teamBName === "") {
        document.getElementById("message").innerText = "Please enter both team names!";
        return;
    }

    document.getElementById("teamAName").innerText = teamAName;
    document.getElementById("teamBName").innerText = teamBName;

    if (team === 'A') {
        scoreA++;
        document.getElementById("scoreA").innerText = scoreA;
    } else {
        scoreB++;
        document.getElementById("scoreB").innerText = scoreB;
    }

    document.getElementById("message").innerText = "Score updated successfully!";
}

// Qaybtan cusub ayaa sheegaysa qofka badiyay
function checkWinner() {
    let teamAName = document.getElementById("teamA").value || "Team A";
    let teamBName = document.getElementById("teamB").value || "Team B";

    if (scoreA > scoreB) {
        alert("Guusha waxay raacday " + teamAName + "! Natiijadu waa " + scoreA + "-" + scoreB);
    } else if (scoreB > scoreA) {
        alert("Guusha waxay raacday " + teamBName + "! Natiijadu waa " + scoreB + "-" + scoreA);
    } else if (scoreA === 0 && scoreB === 0) {
        // Haddii aan weli dhibco la dhalin wax fariin ah ma soo baxayso
    } else {
        alert("Ciyaartu waxay ku dhammaatay barbaro " + scoreA + "-" + scoreB);
    }
}

function resetScore() {
    // Marka hore hubi qofka badiyay ka hor intaanan 0 ka dhigin
    checkWinner();

    // Kadibna tirtir dhibcaha
    scoreA = 0;
    scoreB = 0;
    document.getElementById("scoreA").innerText = 0;
    document.getElementById("scoreB").innerText = 0;
    document.getElementById("message").innerText = "Match reset successfully!";
}