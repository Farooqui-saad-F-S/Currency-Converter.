const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";
const FALLBACK_URL = "https://latest.currency-api.pages.dev/v1/currencies";
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const amount = document.querySelector(".amount input");

for (let select of dropdowns) {
  for (let currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = countryList[currCode];
    newOption.value = currCode;
    if (select.name === "from" && currCode === "USD") {
      newOption.selected = "selected";
    } else if (select.name === "to" && currCode === "INR") {
      newOption.selected = "selected";
    }
    select.append(newOption);
  }
  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
};

const updateRate = async () => {
  let amountInput = document.querySelector(".amount input");
  let amtVal = parseFloat(amountInput.value);

  if (isNaN(amtVal) || amtVal < 1) {
    amtVal = 1;
    amount.value = 1;
  }

  const from = fromCurr.value.toLowerCase();
  const to = toCurr.value.toLowerCase();
  let URL = `${BASE_URL}/${from}.json`;

  try {
    let response = await fetch(URL);
    if (!response.ok) throw new Error("CDN failed");
    let data = await response.json();
    let rate = data[from][to];
    document.querySelector(".msg").innerText =
      `${amtVal} ${from.toUpperCase()} = ${(amtVal * rate).toFixed(2)} ${to.toUpperCase()}`;
  } catch (error) {
    // Fallback to Cloudflare
    let fallbackResponse = await fetch(`${FALLBACK_URL}/${from}.json`);
    let data = await fallbackResponse.json();
    let rate = data[from][to];
    document.querySelector(".msg").innerText =
      `${amtVal} ${from.toUpperCase()} = ${(amtVal * rate).toFixed(2)} ${to.toUpperCase()}`;
  }
};


const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = contList[currCode];
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
};


btn.addEventListener("click", (evt) => {
  evt.preventDefault();
  updateRate();
});

window.addEventListener("load", () => {
  updateRate();
});