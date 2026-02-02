/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;

// State
const freelancers = Array.from({ length: NUM_FREELANCERS }, () =>
  getFreelancer(),
);
const averageRate = getAverageRate();

function getFreelancer() {
  const name = NAMES[Math.floor(Math.random() * NAMES.length)];
  const occupation =
    OCCUPATIONS[Math.floor(Math.random() * OCCUPATIONS.length)];
  const rate =
    Math.floor(Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min + 1)) +
    PRICE_RANGE.min;

  return { name, occupation, rate };
}

function getAverageRate() {
  const total = freelancers.reduce(
    (sum, freelancer) => sum + freelancer.rate,
    0,
  );
  return total / freelancers.length;
}
function renderFreelancer(freelancer) {
  const li = document.createElement("li");
  li.style.display = "flex";
  li.style.gap = "20px";

  const nameSpan = document.createElement("span");
  nameSpan.textContent = freelancer.name;
  nameSpan.style.width = "100px";

  const occupationSpan = document.createElement("span");
  occupationSpan.textContent = freelancer.occupation;
  occupationSpan.style.width = "120px";

  const rateSpan = document.createElement("span");
  rateSpan.textContent = `$${freelancer.rate}/hr`;
  rateSpan.style.width = "80px";

  li.appendChild(nameSpan);
  li.appendChild(occupationSpan);
  li.appendChild(rateSpan);

  return li;
}
function renderFreelancers(freelancers) {
  const ul = document.createElement("ul");
  freelancers.forEach((freelancer) => {
    const freelancerElement = renderFreelancer(freelancer);
    ul.appendChild(freelancerElement);
  });
  return ul;
}
function renderAverageRate(averageRate) {
  const p = document.createElement("p");
  p.textContent = `Average Rate: ${averageRate.toFixed(2)}/hr`;
  return p;
}
function render() {
  const app = document.querySelector("#app");
  app.innerHTML = "";

  const averageRateElement = renderAverageRate(averageRate);
  const freelancersElement = renderFreelancers(freelancers);

  app.appendChild(averageRateElement);
  app.appendChild(freelancersElement);
}
render();
