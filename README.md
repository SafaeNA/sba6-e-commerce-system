//I declared let taxAmount inside the if statement and wasn't able to access it when I called the return statemnet. This told me teh impotance of global variable vs block variable

I called the API inside the product file, i notivced that I will create redundant work since I needed those json object result in other function filea as well //
// category was returning undefined here even it's getting return from API
 ==> I found the issue, I added print statement for each instance of the product class in main.ts and find out that category was returneing undefined. I renamed the product istance product.category it was not maching the calss constructor

 I noticed that tax should be calculated after discount is taken, so I need to re-write my tax function