let pano;

window.onload=function(){

    pano=new google.maps.StreetViewPanorama(
        document.getElementById("pano"),
        {
            position:{
                lat:35.681236,
                lng:139.767125
            },

            pov:{
                heading:0,
                pitch:0
            },

            zoom:1
        }
    );

};


function tokyo(){

pano.setPosition({
lat:35.681236,
lng:139.767125
});

}


function osaka(){

pano.setPosition({
lat:34.702485,
lng:135.495951
});

}


function nagoya(){

pano.setPosition({
lat:35.170915,
lng:136.881537
});

}