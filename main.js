let raceNumber = Math.floor(Math.random() * 1000);

var earlyRunner = true

var runnerAge = 18

if (runnerAge >= 18 && earlyRunner === true)
    console.log(`You will run at 9:30AM, your race number is ${raceNumber + 1000}`)

else if (earlyRunner !== true && runnerAge >= 18) {
    console.log(`You will run at 11:00AM, your Racenumber is ${raceNumber}`)
}
else if (runnerAge < 18) {
    console.log(`You will run at 12:30PM, your Racenumber is ${raceNumber}`);
} else {
    console.log("Error, Please try again.")
}
