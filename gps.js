navigator.geolocation.watchPosition(

function(pos){

let lat =
pos.coords.latitude;

let lng =
pos.coords.longitude;


console.log(
"現在地",
lat,
lng
);


},

function(err){

console.log(err);

}

);