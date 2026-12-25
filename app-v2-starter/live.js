
async function refreshQuietly() {
  // TODO 1: in try: load the posts into allPosts and call showPosts()
  // TODO 2: in catch: do nothing (the next tick will try again)
  console.log("output")
  try{
    allPosts = await request("/posts");
    showPosts();
    rememberSeen();
    
  }catch(e){
    //nothing
  }


}


let intervalId;

function toggleLive() {
  // TODO 1: if liveInput.checked, start setInterval(refreshQuietly, 10000) and keep the id in timerId
  // TODO 2: else clearInterval(timerId) and set timerId to null

  if(liveInput.checked){
    timerId = setInterval(refreshQuietly, 10000); //need to remove interval when we dont need it --> memory leak 
  }
  else{
    clearInterval(timerId);
    timerId = null;
  }
}
