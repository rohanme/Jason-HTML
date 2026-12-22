var myform=document.getElementById("myform");
var myinput=document.getElementById("myinput");
var myitems=document.getElementById("myitems");

myform.addEventListener("submit",function(event)
{
    event.preventDefault();
    createItem(myinput.value);
})
function createItem(inputitem)
{
   var item=`<li>${inputitem} <button onclick="deleteItem(this)">Delete</button></li>`;
myitems.insertAdjacentHTML("beforeend",item);
myinput.value="";
myinput.focus();
}
function deleteItem(elementtodelete)
{
elementtodelete.parentElement.remove();
}