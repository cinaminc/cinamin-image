const images = [
    "images/me1.png",
    "images/me2.png",
    "images/me3.png"
  ];
  
  function generateImage() {
    const randomIndex = Math.floor(Math.random() * images.length);
    const selectedImage = images[randomIndex];
  
    document.getElementById("image").src = selectedImage;
  }