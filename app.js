const forecast = require ("./data/forecast")
const geocode = require("./data/geocode")
const country = process.argv[2]
geocode( country , (error , data) => {
    if (error) {
        console.log("ERROR:", error);
        return;
    }
console.log(`Latitude    : ${data.latitude}
Longitude   : ${data.longitude}`);
    forecast( data.latitude , data.longitude , (error , data) => {
        if (error) {
            console.log("ERROR:", error);
            return;
        }
        console.log(data)
     } )
 })