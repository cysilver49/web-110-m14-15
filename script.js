const quotes = [
  {
    quote: "Hard work is worthless for those that don't believe in themselves.",
    character: "Naruto Uzumaki",
    anime: "Naruto",
    image: "images/naruto.jpg",
  },
  {
    quote:
      "If there's a wall in our way, then we smash it down! If there isn't a path, then we carve one ourselves!",
    character: "Simon",
    anime: "Gurren Lagann",
    image: "images/simon.jpg",
  },
  {
    quote:
      "Sometimes I do feel like I'm a failure. Like there's no hope for me. But even so, I'm not gonna give up. Ever!",
    character: "Izuku Midoriya",
    anime: "My Hero Academia",
    image: "images/midoriya.jpg",
  },
  {
    quote:
      "A lesson without pain is meaningless. By enduring that pain and overcoming it, he shall obtain a powerful, unmatched heart.",
    character: "Edward Elric",
    anime: "Fullmetal Alchemist: Brotherhood",
    image: "images/Edward.jpg",
  },
  {
    quote: "If you don't take risks, you can't create a future.",
    character: "Monkey D. Luffy",
    anime: "One Piece",
    image: "images/luffy.jpg",
  },
  {
    quote: "Set your heart ablaze.",
    character: "Kyojuro Rengoku",
    anime: "Demon Slayer",
    image: "images/rengoku.jpg",
  },
  {
    quote: "Human beings are strong because we can change ourselves.",
    character: "Saitama",
    anime: "One Punch Man",
    image: "images/saitama.jpg",
  },
  {
    quote: "My magic is never giving up!",
    character: "Asta",
    anime: "Black Clover",
    image: "images/asta.jpg",
  },
];

const quoteElement = document.getElementById("quote");
const authorElement = document.getElementById("author");
const imageElement = document.getElementById("character-img");

let lastIndex = -1;

function generateQuote() {
  let randomIndex;

  // Prevent repeating the same quote twice in a row
  do {
    randomIndex = Math.floor(Math.random() * quotes.length);
  } while (randomIndex === lastIndex && quotes.length > 1);

  lastIndex = randomIndex;
  const selected = quotes[randomIndex];

  // Added a subtle fade effect for the CSS transition class
  quoteElement.style.opacity = 0;
  authorElement.style.opacity = 0;
  if (imageElement) {
    imageElement.style.opacity = 0;
  }

  setTimeout(() => {
    quoteElement.innerText = '"' + selected.quote + '"';
    // Combines character name and anime series nicely
    authorElement.innerText = `- ${selected.character} (${selected.anime})`;

    if (imageElement) {
      if (selected.image) {
        imageElement.src = selected.image;
        imageElement.alt = `${selected.character} from ${selected.anime}`;
        imageElement.style.display = "block";
      } else {
        imageElement.removeAttribute("src");
        imageElement.style.display = "none";
      }
      imageElement.style.opacity = 1;
    }

    quoteElement.style.opacity = 1;
    authorElement.style.opacity = 1;
  }, 150);
}
