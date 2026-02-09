let input1 = document.querySelector(".questionOne");
let input2 = document.querySelector(".QuestionTwo");
let button = document.querySelector("button");
let result = document.querySelector(".result-text");
let resultImage = document.querySelector(".result-image");

button.onclick = function() {
    
    let help = input1.value;
    let emo = input2.value;

  resultImage.style.display = "block";

  if (help === "yes" && emo === "no") {
      result.innerHTML = "Congrats you are N!";
      resultImage.src = "https://static.wikitide.net/greatcharacterswiki/thumb/9/9e/N.png/300px-N.png";
     console.log("N");
  } else if (help === "yes" && emo === "yes") {
      result.innerHTML = "Congrats you are Uzi";
      resultImage.src = "https://static.wikia.nocookie.net/murder-drones/images/1/12/UziCutout.png/revision/latest?cb=20250429165315";
       console.log("Uzi");
  } else if (help === "no" && emo === "no") {
      result.innerHTML = "Congratd you are V!";
      resultImage.src = "https://static.wikia.nocookie.net/p__/images/7/79/VNewRender.png/revision/latest/scale-to-width/360?cb=20250517210032&path-prefix=protagonist";
       console.log("V");

  } else if (help === "no" && emo === "yes") {
      result.innerHTML = "Congrats you are Doll!";
      resultImage.src = "https://static.wikia.nocookie.net/magnificentbaddie/images/f/fe/DollNew.png/revision/latest?cb=20250517212150";
       console.log("Doll");
  }
}
