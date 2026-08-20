const app = document.getElementById("app");

let currentQuestion = 0;

const questions = [
  {
    title: "Est-ce que tu es heureuse actuellement ?",
    options: ["Oui ❤️", "Non"],
    correct: 0
  },
  {
    title: "Ça fait combien de temps que nous sommes ensemble ?",
    options: [
      "10 mois 💕",
      "8 mois",
      "15 mois"
    ],
    correct: 0
  },
  {
    title: "Quelle est la chose que je t’ai le plus dite ?",
    options: [
      "Je t’aime ❤️",
      "Tu es la meilleure copine du monde",
      "Ma famille t’aime"
    ],
    correct: 0
  }
];

function showWelcome() {
  app.innerHTML = `
    <section class="screen hero">

      <div class="heart">♥</div>

      <div class="small">
        Une petite surprise pour toi
      </div>

      <h1>
        Japhet ❤️ Queen
      </h1>

      <p class="subtitle">
        Will you be my girlfriend? 💕
      </p>

      <button class="gold-btn" onclick="startQuestions()">
        Commencer ❤️
      </button>

    </section>
  `;
}

function startQuestions() {
  currentQuestion = 0;
  showQuestion();
}

function showQuestion() {
  const question = questions[currentQuestion];

  app.innerHTML = `
    <section class="screen">

      <div class="mini-heart">♥</div>

      <div class="progress">
        Question ${currentQuestion + 1} / ${questions.length}
      </div>

      <div class="card">

        <h2>
          ${question.title}
        </h2>

        <div class="options">

          ${question.options.map((option, index) => `
            <button
              class="option"
              onclick="answerQuestion(${index})"
            >
              ${option}
            </button>
          `).join("")}

        </div>

        <div id="message" class="message"></div>

      </div>

    </section>
  `;
}

function answerQuestion(index) {
  const question = questions[currentQuestion];
  const message = document.getElementById("message");

  if (index !== question.correct) {

    message.textContent = "Hmm... essaie encore ❤️";
    message.className = "message error";

    return;
  }

  message.textContent = "Bonne réponse ❤️";
  message.className = "message success";

  setTimeout(() => {

    currentQuestion++;

    if (currentQuestion < questions.length) {
      showQuestion();
    } else {
      showFinal();
    }

  }, 800);
}

function showFinal() {

  app.innerHTML = `
    <section class="screen final">

      <div class="big-heart">♥</div>

      <div class="small">
        Pour toi, Queen
      </div>

      <h1>
        Je t'aime ❤️
      </h1>

      <div class="final-card">

        <h2>
          Japhet & Queen 💕
        </h2>

        <p>
          Depuis le début de notre histoire, tu occupes
          une place très importante dans ma vie.
        </p>

        <p>
          Merci pour tous les moments qu'on partage,
          pour tes sourires et pour tout ce que tu
          représentes pour moi.
        </p>

        <p>
          J'espère qu'on aura encore énormément de
          beaux souvenirs à créer ensemble. ❤️
        </p>

        <div class="signature">
          Avec tout mon amour,<br>
          Japhet ❤️
        </div>

        <button class="gold-btn" onclick="showWelcome()">
          Recommencer 💕
        </button>

      </div>

    </section>
  `;
}

showWelcome();