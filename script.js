function calculateBudget() {

    const hotel =
        parseFloat(
            document.getElementById("hotelCost").value
        ) || 0;

    const food =
        parseFloat(
            document.getElementById("foodCost").value
        ) || 0;

    const travel =
        parseFloat(
            document.getElementById("travelCost").value
        ) || 0;

    const total = hotel + food + travel;

    document.getElementById("totalBudget")
    .innerText =
    `Total Budget: ₹${total}`;
}


async function fetchTravelData() {

    const apiData =
        document.getElementById("apiData");

    apiData.innerHTML = "Loading...";

    try {

        const apiKey =
        "a146e2d9cffd0b5a5cdf6fe2ad9bb2b2";


        let city =
        document.getElementById("searchInput")
        .value
        .trim();


        const countryMap = {

            america: "New York",
            usa: "New York",

            india: "Delhi",

            japan: "Tokyo",

            china: "Beijing",

            france: "Paris",

            england: "London",

            uk: "London",

            australia: "Sydney",

            canada: "Toronto",

            germany: "Berlin",

            italy: "Rome",

            russia: "Moscow",

            dubai: "Dubai"

        };


        const lowerCity =
        city.toLowerCase();


        if(countryMap[lowerCity]) {

            city =
            countryMap[lowerCity];

        }



        const url =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;


        const response =
        await fetch(url);

        const data =
        await response.json();

        console.log(data);



        const hotel =
        Math.floor(Math.random() * 8000) + 2000;

        const food =
        Math.floor(Math.random() * 3000) + 1000;

        const travel =
        Math.floor(Math.random() * 5000) + 1500;

        const total =
        hotel + food + travel;


        apiData.innerHTML = `

            <div class="weather-card">

                <h2>
                    ${data.name},
                    ${data.sys.country}
                </h2>

                <h3>
                    🌡️ Temperature:
                    ${data.main.temp} °C
                </h3>

                <p>
                    ☁️ Weather:
                    ${data.weather[0].main}
                </p>

                <p>
                    💧 Humidity:
                    ${data.main.humidity}%
                </p>

                <p>
                    🌬️ Wind Speed:
                    ${data.wind.speed} km/h
                </p>

                <hr>

                <h3>
                    💰 Estimated Daily Budget
                </h3>

                <p>
                    🏨 Hotel:
                    ₹${hotel}
                </p>

                <p>
                    🍔 Food:
                    ₹${food}
                </p>

                <p>
                    🚕 Travel:
                    ₹${travel}
                </p>

                <h2>
                    Total:
                    ₹${total}
                </h2>

            </div>

        `;

    }
    catch(error) {

        apiData.innerHTML = `

            <h2>
                Location not found
            </h2>

        `;

        console.log(error);

    }

}