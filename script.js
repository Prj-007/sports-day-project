
const colors = ["Red", "Blue", "Green", "Yellow"];

let scores = {};

const logsElement = document.getElementById("logs");
const scoresElement = document.getElementById("scores");
const startBtn = document.getElementById("startBtn");

// Log messages on the webpage and console
function log(message) {
    const paragraph = document.createElement("p");
    paragraph.textContent = message;

    logsElement.appendChild(paragraph);
    logsElement.scrollTop = logsElement.scrollHeight;

    console.log(message);
}

// Display scores
function displayScores() {
    scoresElement.innerHTML = "";

    colors.forEach(color => {
        const card = document.createElement("div");
        card.className = "score-card";

        card.innerHTML = `
            <h3>${color}</h3>
            <p>${scores[color]}</p>
        `;

        scoresElement.appendChild(card);
    });
}

// Opening Ceremony
function OpeningCeremony(callback) {
    log("🎉 Sports Day is starting!");

    scores = {
        Red: 0,
        Blue: 0,
        Green: 0,
        Yellow: 0
    };

    displayScores();

    let countdown = 3;

    const interval = setInterval(() => {
        log(`Starting in ${countdown}...`);
        countdown--;

        if (countdown === 0) {
            clearInterval(interval);
            log("🏁 Let the Sports Day begin!");
            callback(scores);
        }
    }, 1000);
}

// 100 Meter Race
function Race100M(scores, callback) {
    setTimeout(() => {
        log("🏃 100 Meter Race started!");

        const raceTimes = {};

        colors.forEach(color => {
            raceTimes[color] = +(Math.random() * 5 + 10).toFixed(2);
        });

        log("Race times: " + JSON.stringify(raceTimes));

        const sortedColors = [...colors].sort(
            (a, b) => raceTimes[a] - raceTimes[b]
        );

        scores[sortedColors[0]] += 5;
        scores[sortedColors[1]] += 3;
        scores[sortedColors[2]] += 1;

        log(`🥇 ${sortedColors[0]} won the 100m race! (+5 points)`);
        log(`🥈 ${sortedColors[1]} came second! (+3 points)`);
        log(`🥉 ${sortedColors[2]} came third! (+1 point)`);

        displayScores();

        callback(scores);
    }, 3000);
}

// Long Jump
function LongJump(scores, callback) {
    setTimeout(() => {
        log("🦘 Long Jump event started!");

        const winner = colors[Math.floor(Math.random() * colors.length)];

        scores[winner] += 5;

        log(`🎯 ${winner} won the Long Jump! (+5 points)`);

        displayScores();

        callback(scores);
    }, 2000);
}

// High Jump
function HighJump(scores, callback) {
    const answer = prompt(
        "🏅 High Jump!\nWhich color team won the High Jump?\n" +
        colors.join(", ")
    );

    if (answer === null || answer.trim() === "") {
        log("⚠️ No input provided. No points awarded.");
        callback(scores);
        return;
    }

    const winner = colors.find(
        color => color.toLowerCase() === answer.trim().toLowerCase()
    );

    if (winner) {
        scores[winner] += 5;
        log(`🏆 ${winner} won the High Jump! (+5 points)`);
    } else {
        log("❌ Invalid team color. No points awarded.");
    }

    displayScores();

    callback(scores);
}

// Award Ceremony
function AwardCeremony(scores) {
    log("🎊 Award Ceremony!");

    const sortedColors = [...colors].sort(
        (a, b) => scores[b] - scores[a]
    );

    log("Final Scores:");

    sortedColors.forEach((color, index) => {
        log(`${index + 1}. ${color}: ${scores[color]} points`);
    });

    const highestScore = scores[sortedColors[0]];

    const winners = sortedColors.filter(
        color => scores[color] === highestScore
    );

    if (winners.length === 1) {
        log(`🥇 Overall Winner: ${winners[0]} Team!`);
    } else {
        log(`🤝 It's a tie! Winners: ${winners.join(", ")}`);
    }

    displayScores();

    log("🎉 Sports Day has concluded!");
}

// Start the entire callback chain
function startSportsDay() {
    startBtn.disabled = true;
    startBtn.textContent = "Sports Day in Progress...";

    logsElement.innerHTML = "";

    OpeningCeremony(scores => {
        Race100M(scores, scores => {
            LongJump(scores, scores => {
                HighJump(scores, scores => {
                    AwardCeremony(scores);

                    startBtn.disabled = false;
                    startBtn.textContent = "Restart Sports Day";
                });
            });
        });
    });
}

// Initial scoreboard
scores = {
    Red: 0,
    Blue: 0,
    Green: 0,
    Yellow: 0
};

displayScores();
