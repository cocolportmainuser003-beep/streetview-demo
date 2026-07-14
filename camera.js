navigator.mediaDevices
.getUserMedia(
{
video:true
}
)
.then(

stream=>{

console.log(
"カメラ接続OK"
);

}

);