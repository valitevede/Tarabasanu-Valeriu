// 1. Pune aici cheia ta primită de la OpenWeather
const apiKey = "a0c8406ee090edeffeafe8274e828ff5"; 

// 2. Selectăm elementele din HTML ca să le putem folosi
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const cityName = document.getElementById("cityName");
const temp = document.getElementById("temp");
const desc = document.getElementById("desc");

// 3. Ce se întâmplă când dai click pe buton
searchBtn.addEventListener("click", () => {
    const oras = cityInput.value;
    if (oras) {
        getWeather(oras);
    } else {
        alert("Scrie un oraș, șefule!");
    }
});

// 4. Funcția care aduce datele de pe internet
async function getWeather(oras) {
    try {
        // Trimitem cererea la serverul OpenWeather
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${oras}&appid=${apiKey}&units=metric&lang=ro`);
        
        // Transformăm ce am primit în date pe care le înțelege JS
        const data = await response.json();

        // Dacă orașul nu există
        if (data.cod === "404") {
            alert("Orașul nu a fost găsit!");
            return;
        }

        // 5. Punem datele primite pe ecran
        cityName.innerText = `Vremea în ${data.name}`;
        temp.innerText = `${Math.round(data.main.temp)}°C`;
        desc.innerText = data.weather[0].description;

    } catch (error) {
        console.error("Eroare:", error);
        alert("Ceva n-a mers. Verifică cheia API sau conexiunea.");
    }
}