function palindrome(mystring)
{
    var input = mystring.replace(/[^a-zA-Z0-9]/ig, "").toLowerCase();
    reversedinput = input.split("").reverse().join("");
    if (input == reversedinput)
    {
        document.write(mystring+" is a palindrome");
    }
    else
    {
        document.write(mystring+" is not a palindrome");
    }
}
palindrome("A man, a plan, a canal: Panama");