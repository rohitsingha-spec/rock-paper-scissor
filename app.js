const typeContainer = document.querySelector(".type-container");
const gTypeBtn = document.querySelectorAll(".gtype-btn");
const gameContainer = document.querySelector(".game-container");
const autoHead = document.querySelector("#auto-head");
const cloneAuto = document.querySelector(".clone-text");
const liveGameContainer = document.querySelector(".live-game-container");
const userChoiceImg = document.querySelector("#user-choice");
const compChoiceImg = document.querySelector("#comp-choice");
const userScoreEl = document.querySelector("#user-score");
const compScoreEl = document.querySelector("#comp-score");
const roundCount = document.querySelector("#round-count");
const overlay = document.querySelector(".congrats-overlay");
const winText = document.querySelector("#winner-text");
const playAgainBtn = document.querySelector("#play-again-btn");
const indicatorMsg = document.querySelector(".indicator-msg");
const nextBtn = document.querySelector("#next-btn");
const iconBtns = document.querySelectorAll(".icon-btn");
const resetAll = document.querySelector("#reset");
const modeChange = document.querySelector("#change-mode");

let userScore = 0;
let compScore = 0;
let isGameOver = false;
let round = 1;
let targetWins = 2;

gTypeBtn.forEach((btn) => {
  btn.addEventListener("click", () => {
    let btnMode = btn.id;

    if (btnMode === "round-3") {
      targetWins = 2;
      autoHead.innerText = "Best of 3 : Need 2 wins to win !";
      cloneAuto.innerText = "Best of 3 : Need 2 wins to win !";
    }
    if (btnMode === "round-5") {
      targetWins = 3;
      autoHead.innerText = "Best of 5 : Need 3 wins to win !";
      cloneAuto.innerText = "Best of 5 : Need 3 wins to win !";
    }
    if (btnMode === "round-7") {
      targetWins = 4;
      autoHead.innerText = "Best of 7 : Need 4 wins to win !";
      cloneAuto.innerText = "Best of 7 : Need 4 wins to win !";
    }
    if (btnMode === "round-ul") {
      targetWins = Infinity;
      autoHead.innerText = "Unlimited Mode : Play as long as you want!";
      cloneAuto.innerText = "Unlimited Mode : Play as long as you want!";
    }

    typeContainer.classList.add("hide");
    gameContainer.classList.remove("hide");
  });
});

function getCompChoice() {
  const choices = ["rock", "paper", "scissor"];
  const randomIdx = Math.floor(Math.random() * 3);
  return choices[randomIdx];
}
iconBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const userChoice = btn.id.replace("-btn", "");

    userChoiceImg.classList.add("shake");
    compChoiceImg.classList.add("shake");

    iconBtns.forEach((b) => (b.disabled = true));

    setTimeout(() => {
      userChoiceImg.classList.remove("shake");
      compChoiceImg.classList.remove("shake");

      const compChoice = getCompChoice();

      userChoiceImg.src = `${userChoice}.png`;
      compChoiceImg.src = `${compChoice}.png`;

      checkWinner(userChoice, compChoice);
    }, 1200);
  });
});

function checkWinner(user, comp) {
  if (user === comp) {
    indicatorMsg.innerText = "It's a Draw! 🤝";
    indicatorMsg.style.color = "#ff914d";
  } else if (
    (user === "rock" && comp === "scissor") ||
    (user === "paper" && comp === "rock") ||
    (user === "scissor" && comp === "paper")
  ) {
    userScore++;
    userScoreEl.innerText = userScore;
    indicatorMsg.innerText = "You Win! 🎉";
    indicatorMsg.style.color = "green";
  } else {
    compScore++;
    compScoreEl.innerText = compScore;
    indicatorMsg.innerText = "You lose! 🥲";
    indicatorMsg.style.color = "red";
  }

  if (userScore === targetWins || compScore === targetWins) {
    liveGameContainer.classList.add("game-over");
    overlay.classList.add("show");

    if (userScore === targetWins) {
      winText.innerText = "🎉Congratulations🎉\nYou Won the Match!";
      winText.style.color = "rgb(0, 128, 0)";
    } else {
      winText.innerText = "You lost!\nBetter luck next time 🥲";
      winText.style.color = "rgb(255, 0, 0)";
    }
  } else {
    nextBtn.classList.remove("hide");
  }
}

function resetGame() {
  userScore = 0;
  compScore = 0;
  round = 1;

  userScoreEl.innerText = "0";
  compScoreEl.innerText = "0";
  roundCount.innerText = "R-01";
  liveGameContainer.classList.remove("game-over");
  overlay.classList.remove("show");

  userChoiceImg.src = "rock.png";
  compChoiceImg.src = "rock.png";

  indicatorMsg.innerText = "Choose your move!";
  nextBtn.classList.add("hide");
  iconBtns.forEach((b) => (b.disabled = false));
}

nextBtn.addEventListener("click", () => {
  round++;
  if (round < 10) {
    roundCount.innerText = "R-0" + round;
  } else {
    roundCount.innerText = "R-" + round;
  }
  nextBtn.classList.add("hide");
  indicatorMsg.innerText = "Choose your move!";
  indicatorMsg.style.color = "#008000 ";

  userChoiceImg.src = "rock.png";
  compChoiceImg.src = "rock.png";

  iconBtns.forEach((b) => (b.disabled = false));
});

resetAll.addEventListener("click", resetGame);
playAgainBtn.addEventListener("click", resetGame);

modeChange.addEventListener("click", () => {
  resetGame();
  gameContainer.classList.add("hide");
  typeContainer.classList.remove("hide");
});
