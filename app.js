let map =
L.map("map")
.setView(
[35.1709,136.8815],
15
);


L.tileLayer(
"https://tile.openstreetmap.org/{z}/{x}/{y}.png"
)
.addTo(map);



let scene =
new THREE.Scene();



let camera =
new THREE.PerspectiveCamera(
75,
window.innerWidth*0.6/window.innerHeight,
1,
2000
);



let renderer =
new THREE.WebGLRenderer();



renderer.setSize(
window.innerWidth*0.6,
window.innerHeight
);


document
.getElementById("viewer")
.appendChild(renderer.domElement);



let geo =
new THREE.SphereGeometry(
500,
64,
40
);



geo.scale(-1,1,1);



let texture =
new THREE.TextureLoader()
.load(
"panorama.jpg"
);



let material =
new THREE.MeshBasicMaterial(
{
map:texture
}
);



let sphere =
new THREE.Mesh(
geo,
material
);



scene.add(sphere);



let lon=0;
let lat=0;



document.onmousemove=function(e){

if(e.buttons){

lon -= e.movementX*0.1;

lat += e.movementY*0.1;

}

};



function loop(){


requestAnimationFrame(loop);


let phi =
THREE.MathUtils.degToRad(90-lat);


let theta =
THREE.MathUtils.degToRad(lon);



camera.lookAt(

new THREE.Vector3(

500*Math.sin(phi)*Math.cos(theta),

500*Math.cos(phi),

500*Math.sin(phi)*Math.sin(theta)

)

);



renderer.render(
scene,
camera
);


}


loop();
