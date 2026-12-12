
let screenHistory = [];

function showScreen(screenId, remember = true) {

  const currentScreen = document.querySelector(".screen.active");

  if (
    remember &&
    currentScreen &&
    currentScreen.id !== screenId
  ) {
    screenHistory.push(currentScreen.id);
  }

  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  const nextScreen = document.getElementById(screenId);

  if (nextScreen) {
    nextScreen.classList.add("active");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }
}


// BACK BUTTON ON ALL PAGES EXCEPT WELCOME
document.querySelectorAll(".screen").forEach(screen => {

  if (screen.id !== "welcome") {

    const backButton = document.createElement("button");

    backButton.textContent = "← Back";
    backButton.className = "back-btn";

    backButton.addEventListener("click", () => {

      if (screenHistory.length > 0) {

        const previousScreen = screenHistory.pop();

        showScreen(previousScreen, false);
      }

    });

    screen.appendChild(backButton);
  }

});


// BIRTHDAY SONG
const birthdaySong = document.getElementById("birthdaySong");


// YES BUTTON - START SONG AND OPEN BIRTHDAY PAGE
document.getElementById("yesBtn").addEventListener("click", async () => {

  showScreen("birthday");

  try {
    await birthdaySong.play();
  } catch (error) {
    console.log("Unable to play birthday song:", error);
  }

});


// CONTINUE BUTTONS
document.querySelectorAll(".next-btn").forEach(button => {

  button.addEventListener("click", () => {

    const nextScreen = button.dataset.next;

    showScreen(nextScreen);

  });

});


// OPEN PERSONAL LETTER
document.getElementById("openLetter").addEventListener("click", () => {

  const letter = document.getElementById("letterContent");
  const hug = document.getElementById("heartHug");
  const button = document.getElementById("openLetter");
  const nextButton = document.getElementById("letterNextBtn");

  letter.hidden = false;

  hug.classList.add("show-hug");

  button.style.display = "none";

  nextButton.hidden = false;

});


// START AGAIN - RETURN TO WELCOME PAGE
document.getElementById("restartBtn").addEventListener("click", () => {

  screenHistory = [];

  showScreen("welcome", false);

});
