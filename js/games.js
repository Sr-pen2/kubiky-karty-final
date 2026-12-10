// Навчальний каталог: час вказано орієнтовно.
const games = [
  { id: "dixit", title: "Dixit", min: 3, max: 8, age: 8, minutes: 30, genre: "creative",
    description: "Загадуйте та відгадуйте асоціації до ілюстрованих карток.",
    source: "https://www.libellud.com/game/dixit/" },
  { id: "just-one", title: "Just One", min: 3, max: 7, age: 8, minutes: 20, genre: "cooperative",
    description: "Допоможіть учаснику вгадати слово за неповторними підказками.",
    source: "https://www.rprod.com/en/games/just-one" },
  { id: "codenames", title: "Codenames", min: 4, max: 8, age: 10, minutes: 15, genre: "word",
    description: "Дві команди шукають свої слова за підказками капітанів. Добірка розрахована на компанії до 8 осіб.",
    source: "https://www.czechgames.com/for-press-games/codenames" },
  { id: "bunker", title: "Бункер", min: 4, max: 12, age: 18, minutes: 60, genre: "discussion",
    description: "Аргументуйте, чому саме ваш персонаж має потрапити до сховища. Параметри для демонстраційного сценарію.",
    image: "assets/images/game-bunker.webp" }
];

const genres = {
  creative: "Асоціативні", cooperative: "Кооперативні",
  word: "Словесні", discussion: "Дискусійні"
};

function addText(parent, tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  parent.append(element);
  return element;
}

const catalog = document.querySelector("#catalog-games");
if (catalog) {
  for (const game of games) {
    const card = document.createElement("article");
    card.id = game.id;
    card.className = "game-card";
    if (game.image) {
      const image = document.createElement("img");
      image.src = game.image;
      image.alt = "Коробка гри «Бункер»";
      image.width = 633;
      image.height = 630;
      image.loading = "lazy";
      card.append(image);
    }
    addText(card, "h2", game.title);
    addText(card, "p", genres[game.genre] + " · " + game.min + "–" + game.max + " гравців · " +
      game.age + "+ · близько " + game.minutes + " хв");
    addText(card, "p", game.description);
    if (game.source) addText(card, "a", "Деталі від видавця").href = game.source;
    catalog.append(card);
  }
}

const quiz = document.querySelector("#game-quiz");
if (quiz) {
  const result = document.querySelector("#quiz-result");
  quiz.addEventListener("input", () => result.replaceChildren());
  quiz.addEventListener("submit", event => {
    event.preventDefault();
    if (!quiz.reportValidity()) return;
    const values = new FormData(quiz);
    const players = Number(values.get("players"));
    const age = Number(values.get("age"));
    const minutes = Number(values.get("minutes"));
    const genre = values.get("genre");

    // Гра має одночасно відповідати всім обраним параметрам.
    const matches = games.filter(game =>
      players >= game.min && players <= game.max && age >= game.age &&
      game.minutes <= minutes && (genre === "any" || game.genre === genre)
    ).sort((a, b) => a.minutes - b.minutes);

    result.replaceChildren();
    if (!matches.length) {
      addText(result, "p", "Ігор за цими умовами не знайдено. Спробуйте дати більше часу або обрати інший жанр.");
      addText(result, "a", "Переглянути весь каталог").href = "catalog.html";
      return;
    }
    addText(result, "p", "Знайдено ігор: " + matches.length);
    const list = addText(result, "ul", "");
    for (const game of matches) {
      const item = addText(list, "li", "");
      addText(item, "a", game.title + " (" + game.minutes + " хв)").href = "catalog.html#" + game.id;
    }
  });
}
