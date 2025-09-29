//Fonction pour générer une couleur haxadécimal aléatoire
function getRandomColor(){
  const letters = '0123456789ABCDEF';
  let color = '#';
  for(let i=0;i<6;i++){
    color += letters[Math.floor(Math.random()*16)];
  }
  return color;
}

//Sélection des éléments html
const colorBox = document.getElementById('colorBox');
const changeColorBtn = document.getElementById('changeColorBtn');

//Evenment de clic sur le bouton
changeColorBtn.addEventListener('click',()=>{
  const newColor = getRandomColor();
  colorBox.style.backgroundColor = newColor;
});

