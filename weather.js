import  readline from 'readline/promises';
const api='27cfc8d0c4b8df5f08069ec450b5cff7';
const url='https://api.openweathermap.org/data/2.5/weather?q=';
const rl= readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
const city= await rl.question("enter city name");
await getweather(city);
rl.close();

async function getweather(city){
    try{
        const response= await fetch(`${url}${city}&appid=${api}&units=metric`);
       if (!response.ok) throw new Error('City not found');
       const data = await response.json();
       console.log(`Temperature in ${city}: ${data.main.temp}°C`);
   } catch (error) {
       console.error(error);
   }
}
