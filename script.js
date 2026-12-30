
const CHANNEL_ID = "3632474";

const READ_API_KEY = "294W6NLPAZ6I0TM3";

const API_URL =
    `https://api.thingspeak.com/channels/${CHANNEL_ID}/feeds/last.json?api_key=${READ_API_KEY}`;

// GET SENSOR DATA
async function getSensorData() {

    const connection =
        document.getElementById("connection");

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Server Error");
        }

        const data = await response.json();

        // SOIL MOISTURE
        document.getElementById("soil").innerText =
            data.field1 !== null
                ? data.field1
                : "No Data";

        // WATER DISTANCE
        document.getElementById("distance").innerText =
            data.field2 !== null
                ? data.field2 + " cm"
                : "No Data";

        // TEMPERATURE
        document.getElementById("temperature").innerText =
            data.field3 !== null
                ? data.field3 + " °C"
                : "No Data";

        // HUMIDITY
        document.getElementById("humidity").innerText =
            data.field4 !== null
                ? data.field4 + " %"
                : "No Data";

        // DATE AND TIME
        if (data.created_at) {

            const date = new Date(data.created_at);

            document.getElementById("datetime")
                .innerText =
                date.toLocaleString("en-IN", {
                    timeZone: "Asia/Kolkata"
                });
        }

        connection.innerText =
            "Connected to ThingSpeak Successfully";

    }

    catch (error) {

        connection.innerText =
            "ThingSpeak Connection Failed";

        console.log(error);
    }
}

// FIRST DATA LOAD
getSensorData();

// AUTO REFRESH EVERY 20 SECONDS
setInterval(getSensorData, 20000);
