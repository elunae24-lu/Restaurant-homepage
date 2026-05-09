export default function menuList() {
const menu = document.getElementById("content")

const menuWrapper = document.createElement("div");
 menuWrapper.classList.add('menu-container');

 menuWrapper.innerHTML = `
 <div class="container">
  
 <div class="menu-header">
  <h2 class="menutitle">Our Menu</h2>
  </div>

  <div class="layout">
   <div class="list-side">
    <div class= "menu-list">
      <h4 class="food-name">Chime</h4>
       <p class="item-desc">Dominican street food sandwich, 
       featuring a seasoned burger patty (beef, pork, or chicken) 
       served on a toasted water bun (pan de agua) with shredded cabbage, 
       sliced tomatoes, red onions, and a special pink sauce made of mayo, ketchup,</p>
       <p class="item-price">$15.00</p>
       </div>

         <div class= "menu-list">
      <h4 class="food-name">Pechuga a la plancha</h4>
       <p class="item-desc">A tender, thinly pounded chicken breast seasoned with garlic and citrus, 
       grilled to perfection on a hot flat-top grill with two side rice and bean</p>
       <p class="item-price">$20.00</p>
       </div>
        </div>
       
           <div class="featured-side">
            <div class="cate-title">
             <h3 class="tag-name">Signature</h3>
              </div>
             <img src="{}" alt="a picture of chime sandwich" class="featured-img" />
              </div>
               </div>


 
 
 
 
 </div>
 `;
 menu.appendChild(menuWrapper);
}

