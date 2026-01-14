const apiKey = "d47c0f72f93da22a735ed67da6f0973c";
const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

// Pengguna memasukkan nama kota dan menekan button search
const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");

//Icon gambar berdasarkan cuaca
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
  const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

  // Menampilkan pesan error ketika kota tidak berhasil ditampilkan atau karena ada kesalahan dalam pengetikan nama kota
  if (response.status == 404) {
    document.querySelector(".error").style.display = "block";
    document.querySelector(".weather").style.display = "none";
  } else {
    var data = await response.json();
    //Update data temp, city, humidity, wind
    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML =
      Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";

    //Update icon cuaca yang sesuai dengan kondisi pada saat ini
    if (data.weather[0].main == "Clear") {
      weatherIcon.src = "img/clear.png";
    } else if (data.weather[0].main == "Clouds") {
      weatherIcon.src = "img/clouds.png";
    } else if (data.weather[0].main == "Drizzle") {
      weatherIcon.src = "img/drizzle.png";
    } else if (data.weather[0].main == "Mist") {
      weatherIcon.src = "img/mist.png";
    } else if (data.weather[0].main == "Rain") {
      weatherIcon.src = "img/rain.png";
    } else if (data.weather[0].main == "Snow") {
      weatherIcon.src = "img/snow.png";
    }

    // Mengubah display ketika berhasil menampilkan kota
    document.querySelector(".weather").style.display = "block";
    document.querySelector(".error").style.display = "none";
  }
}

//Respon ketika button search di klik
searchBtn.addEventListener("click", () => {
  checkWeather(searchBox.value);
});
