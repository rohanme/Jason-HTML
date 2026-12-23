var choice = prompt("Welcome to Perimeter Calculator\nPlease select your choice to calculate the perimeter:\n1. Rectangle\n2. Square\n3. Triangle\n4. Circle");

if (choice == "") 
    {
    alert("Provide a choice please");
} 
else 
    {
    if (choice == '1')
         {
        var l = prompt("Enter the length");
        var w = prompt("Enter the width");
        var result = (Number(l) + Number(w)) * 2;
        alert("The perimeter of the rectangle is " + result);
    } 
    else if (choice == '2')
         {
        var s = prompt("Enter the side measurement");
        var result = Number(s) * 4;
        alert("The perimeter of the square is " + result);
    } 
    else if (choice == '3') 
        {
        var s1 = prompt("Enter the first side measurement");
        var s2 = prompt("Enter the second side measurement");
        var b = prompt("Enter the base measurement");
        var result = Number(s1) + Number(s2) + Number(b);
        alert("The perimeter of the triangle is " + result);
    } 
    else if (choice == '4') 
        {
        var r = prompt("Enter the radius of the circle");
        var result = 2 * Number(r) * 3.14;
        alert("The perimeter of the circle is " + result);
    } 
}
