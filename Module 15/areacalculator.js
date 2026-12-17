var choice=prompt("Welcome to Area Calculator! Please select one of the below to calculate the area: \n1. Circle \n2. Rectangle \n3. Triangle \n4. Square \n Enter your choice!");
if (choice=="")
{
  alert("Please choose a choice!");  
}
else 
{


   if (choice=="1")
   {
    var radius=prompt("Please enter the radius of the circle:");
    var area=3.14*Number(radius)*Number(radius);
alert("The area of the circle is: "+area);
   }
      if (choice=="2")
   {
    var l=prompt("Please enter the length of the rectangle:");
    var w=prompt("Please enter the width of the rectangle:");
    var area=Number(l)*Number(w);
alert("The area of the rectangle is: "+area);
   }
      if (choice=="3")
   {
    var b=prompt("Please enter the base of the triangle:");
    var h=prompt("Please enter the height of the triangle:");
    var area=0.5*Number(b)*Number(h);
alert("The area of the triangle is: "+area);
   }
      if (choice=="4")
   {
    var side=prompt("Please enter the side of the square:");
    var area=Number(side)*Number(side);
alert("The area of the square is: "+area);
   }
}
   
