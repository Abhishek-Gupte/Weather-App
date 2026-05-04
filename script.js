function getWeather() {
    let city = document.getElementById("city").value.toLowerCase();

    let xhr = new XMLHttpRequest();
    xhr.open("GET", "data.json", true);

    xhr.onload = function () {
        let data = JSON.parse(xhr.responseText);

        if (data[city]) {
            let w = data[city];

            let output = "";

            output += `
                <h3>${city.toUpperCase()}</h3>
                Temp: ${w.temp} <br>
                Humidity: ${w.humidity} <br>
                Condition: ${w.condition}
            `;

            document.getElementById("result").innerHTML = output;
                
        } else {
            document.getElementById("result").innerHTML = "City not found";
        }
    };

    xhr.send();
}