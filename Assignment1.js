///////////////////////////////////////////////////////////////////////////////////////
//
// Function Name:   Divide
// Description:     It is use to divide two numbers 
// Input:           Number
// Output:          Number
// Author:          Jyoti Akash Gudpale
// Date:            17/12/2025
//
///////////////////////////////////////////////////////////////////////////////////////

function Divide(no1,no2)
{
    let iAns = 0;
    if(no2 == 0)
    {
        return -1;
    }
    iAns = no1 / no2;
    return iAns;
}

function main()
{
    let iValue1 = 10;
    let iValue2 = 5;
    let iRet = 0;

    iRet = Divide(iValue1,iValue2);
    console.log(`Division is : ${iRet}`)

}
main();

///////////////////////////////////////////////////////////////////////////////////////
//
// Function Name:   Display
// Description:     It is use to display 5 to 1 numbers
// Input:           Number
// Output:          Number
// Author:          Jyoti Akash Gudpale
// Date:            17/12/2025
//
///////////////////////////////////////////////////////////////////////////////////////

function Display(no1)
{
    let iCnt = 0;
    for(iCnt = no1; iCnt >= 1;iCnt--)
    {
        console.log(iCnt)
    }
}
function main()
{
    let iValue = 5;

    Display(iValue);
}
main();

///////////////////////////////////////////////////////////////////////////////////////
//
// Function Name:   Check
// Description:     It is use to display value is divisible by 5 or not
// Input:           Int
// Output:          Bool
// Author:          Jyoti Akash Gudpale
// Date:            17/12/2025
//
///////////////////////////////////////////////////////////////////////////////////////

function Check(no1)
{
    let iAns = 0;
    if((no1 % 5) == 0)
    {
        return true;
    }
    else
    {
        return false;
    }
}
function main()
{
    let iValue1 = 95;
    let iRet = false;

    iRet = Check(iValue1);

    if(iRet == true)
    {
        console.log("It is divisible by 5");
    }
    else
    {
        console.log("It is a not divisible by 5");
    }
}
main();

///////////////////////////////////////////////////////////////////////////////////////
//
// Function Name:   Accept
// Description:     It is use to display 5 star
// Input:           Int
// Output:          Void
// Author:          Jyoti Akash Gudpale
// Date:            17/12/2025
//
///////////////////////////////////////////////////////////////////////////////////////

function Accept(no)
{
    let iCnt = 0;
    for(iCnt = 1; iCnt <= no; iCnt++)
    {
        console.log("* ");
        //process.stdout.write("* ");    for horizontal output
    }
    
}
function main()
{
    let iValue = 5;
    Accept(iValue);

}
main();

///////////////////////////////////////////////////////////////////////////////////////
//
// Function Name:   Display
// Description:     It is use to print even factors.
// Input:           Number
// Output:          Number
// Author:          Jyoti Akash Gudpale
// Date:            17/12/2025
//
///////////////////////////////////////////////////////////////////////////////

function Display(no1)
{
    let i = 0;
    for(i = 1;i <= no1;i++)
    {
        if(((no1 % i) == 0) && ((i % 2) == 0))
        {
            console.log(i);
        }
    
    }
    
}
function main()
{
    let iValue = 20;

    Display(iValue);
    

}
main();

///////////////////////////////////////////////////////////////////////////////////////
//
// Function Name:   Display
// Description:     It is use to display multiplication of factors..
// Input:           Number
// Output:          Number
// Author:          Jyoti Akash Gudpale
// Date:            17/12/2025
//
///////////////////////////////////////////////////////////////////////////////

function Display(no1)
{
    let i = 0;
    let iMult = 1;
    for(i = 1; i <= no1; i++)
    {
        if((no1 % i) == 0)
        {
            iMult =  iMult * i;
        }
    }
    return iMult;
    
}
function main()
{
    let iValue = 20;
    let iRet = 0;

    iRet = Display(iValue);
    
    console.log(iRet);

}
main();

///////////////////////////////////////////////////////////////////////////////////////
//
// Function Name:   Display
// Description:     It is use to display factors in decreasing order.
// Input:           Number
// Output:          Number
// Author:          Jyoti Akash Gudpale
// Date:            17/12/2025
//
///////////////////////////////////////////////////////////////////////////////

function Display(no1)
{
    let i = 0;
    for(i = no1;i >= 1;i--)
    {
        if((no1 % i) == 0)
        {
            console.log(i);
        }
    
    }
    
}
function main()
{
    let iValue = 20;

    Display(iValue);
    

}
main();

///////////////////////////////////////////////////////////////////////////////////////
//
// Function Name:   Display
// Description:     It is use to Check whether number is palindrome.
// Input:           Number
// Output:          Number
// Author:          Jyoti Akash Gudpale
// Date:            17/12/2025
//
///////////////////////////////////////////////////////////////////////////////

function Display(no1)
{
    let iDigit = 0;
    let iRev = 0;
    let i = no1;

    while(i > 0)
    {
        iDigit = i % 10;
        iRev = (iRev * 10) + iDigit;
        i = Math.floor(i / 10);
    }

    if(iRev == no1)
    {
        console.log("It is Palindrome number");
    }
    else
    {
        console.log("Not a Palindrome number");
    }
}

function main()
{
    let iValue = 121;

    Display(iValue);
    

}
main();