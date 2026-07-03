
const catbtn = document.getElementById('categories');
const cBtn = document.getElementById('categoriesBtn');
const homepg =document.getElementById('home');
const logbtn =document.getElementById('login');
const loginpg=document.getElementById('loginpg')
const password =document.getElementById('pwd');
const listingpg=document.getElementById('listingpg');
const listing=document.getElementById('listing')
const searchpt=document.getElementById('searchpt')
const category=document.getElementById('category')
const addbtnlist = document.getElementById("addbtnlist");
const homex =document.getElementById('homex');
const tutor=document.getElementById('tutor')
const anc = document.getElementById("anc");
const homecooking =document.getElementById('homecooking');
const search=document.getElementById('search')
const searchbtn=document.getElementById('searchbtn')

cBtn.style.display="none";
homepg.style.display="none";
listingpg.style.display="none";
searchpt.style.display="none";

homex.addEventListener('click',function(){
searchpt.style.display="block";
    cBtn.style.display = "none";
    listingpg.style.display="none";
    homepg.style.display="block";

});


catbtn.addEventListener('click', function () {
    searchpt.style.display="none";
    cBtn.style.display = "block";
    listingpg.style.display="none";
    homepg.style.display="block";
    
});
        


logbtn.addEventListener('click',function(){
    const inputpwd=password.value;
     console.log(inputpwd)

if(inputpwd==1234)

{ 
      homepg.style.display="block";
    loginpg.style.display="none";
    searchpt.style.display="block";
}
else
{

         document.getElementById("errorMsg").innerHTML = "Incorrect password";

}

});

const tutorcontainer=document.getElementById('tutorcontainer');
const anccontainer=document.getElementById('anccontainer');
const homecookingcontainer=document.getElementById('homecookingcontainer');


function Addlisting()

{
   const name=document.getElementById('name').value; 
   const file = document.getElementById("imgInput").files[0];
   const imageUrl = URL.createObjectURL(file);
   const descrip=document.getElementById('discrip').value;
   const number=document.getElementById('contact').value;
   


   
       const details=`
        <div class="box">

            <img src="${imageUrl}"  style="width:100px;height:100px;">

            <h2>${name}</h2>

            <p>${descrip}</p>

            <p>${number}</p>

            

        </div>
       ` ;


            
console.log(category.value);
 
const selectedCategory = category.value;

if (selectedCategory === "tutor") {
     document.getElementById("tutorcontainer")
    .innerHTML += details;
    

}

if (selectedCategory === "anc") {

     document.getElementById("anccontainer")
    .innerHTML += details;
 
}

if (selectedCategory === "homecooking") {
     document.getElementById("homecookingcontainer")
    .innerHTML += details;

}
    }


    tutor.addEventListener("click",function(){
    tutorcontainer.style.display = "block";
      anccontainer.style.display = "none";
        homecookingcontainer.style.display = "none";

})

 anc.addEventListener("click",function(){
    tutorcontainer.style.display = "none";
      anccontainer.style.display = "block";
        homecookingcontainer.style.display = "none";

})

 homecooking.addEventListener("click",function(){
    tutorcontainer.style.display = "none";
      anccontainer.style.display = "none";
        homecookingcontainer.style.display = "block";

})



addbtnlist.addEventListener("click", Addlisting, { once: true });

    listing.addEventListener('click',function()
    {

   

listingpg.style.display="block";    
searchpt.style.display="none";                                               
homepg.style.display="block";
cBtn.style.display = "none";
tutorcontainer.style.display = "none"
anccontainer.style.display = "none";
homecookingcontainer.style.display = "none";
     
});
     


searchbtn.addEventListener('click',function()
{

let text='search.value';
console.log(text);

});
