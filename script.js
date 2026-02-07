const currentTime = () => {
    let curTime = new Date().toLocaleTimeString();
    document.getElementById("clock").innerText = curTime;
};
currentTime();
setInterval(() => {
currentTime ();}, 1000);

// const intervalID = setInterval(() => {
// currentTime ();}, 1000);
// setTimeout(()=> clearInterval(intervalID) , 5000); //for stopping after a ceertain time