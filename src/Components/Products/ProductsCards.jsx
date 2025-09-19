function ProductsCards() {
    return ( 
        <>
        <div class="rounded shadow-xl/30 mb-10 w-md h-auto md:w-full">
            <img class="rounded-tl-xl rounded-tr-xl" src="image/purchase1.jpg" alt="Product 1"></img>
            <div class="flex flex-col items-center h-max">
                        <h2 class="text-gray-700 text-2xl font-bold">Kettlebell / 5kg</h2>
                        <p class="py-1 text-gray-700 text-lg font-bold"><span class="line-through">89,99</span> / 59,99$</p>
                        <div class="grid grid-cols-3 items-center p-3">
                            <div class="flex justify-start">
                                <span class="text-gray-700 text-lg font-bold text-start"><i class="fa-solid fa-cart-shopping"></i></span>
                            </div>
                            <div class="flex justify-center">
                                <span class="text-gray-700 text-lg font-bold text-center">Add To Cart</span>
                            </div>
                            <div></div> 
                        </div>
            </div>
        </div>
        <div class="rounded shadow-xl/30 mb-10 w-md h-auto md:w-full">
            <img class="rounded-tl-xl rounded-tr-xl" src="image/purchase2.jpg" alt="Product 2"></img>
            <div class="flex flex-col items-center h-max">
                        <h2 class="text-gray-700 text-2xl font-bold">Treadmill / 5kg</h2>
                        <p class="py-1 text-gray-700 text-lg font-bold"><span class="line-through">899,99</span> / 599,999$</p>
                        <div class="grid grid-cols-3 items-center p-3">
                            <div class="flex justify-start">
                                <span class="text-gray-700 text-lg font-bold text-start"><i class="fa-solid fa-cart-shopping"></i></span>
                            </div>
                            <div class="flex justify-center">
                                <span class="text-gray-700 text-lg font-bold text-center">Add To Cart</span>
                            </div>
                            <div></div>
                        </div>                 
            </div>
        </div>
        <div class="rounded shadow-xl/30 mb-10 w-md h-auto md:w-full">
            <img class="rounded-tl-xl rounded-tr-xl" src="image/purchase3.jpg" alt="Product 2"></img>
            <div class="flex flex-col items-center h-max">
                <h2 class="text-gray-700 text-2xl font-bold text-center">Adjustable Dumbbell</h2>
                <p class="py-1 text-gray-700 text-lg font-bold"><span class="line-through">89,99$</span> / 59,99$</p>
                    <div class="grid grid-cols-3 items-center p-3">
                        <div class="flex justify-start">
                            <span class="text-gray-700 text-lg font-bold text-start"><i class="fa-solid fa-cart-shopping"></i></span>
                        </div>
                        <div class="flex justify-center">
                            <span class="text-gray-700 text-lg font-bold text-center">Add To Cart</span>
                        </div>
                        <div></div>
                    </div>                 
            </div>
        </div>                
        <div class="rounded shadow-xl/30 mb-10 w-md h-auto md:w-full">
            <img class="rounded-tl-xl rounded-tr-xl" src="image/purchase4.jpg" alt="Product 4"></img>
            <div class="flex flex-col items-center h-max">
                <h2 class="text-gray-700 text-2xl font-bold">Kettlebell / 3kg</h2>
                <p class="py-1 text-gray-700 text-lg font-bold"><span class="line-through">89.99</span> / 59.99$</p>
            <div class="grid grid-cols-3 items-center p-3">
            <div class="flex justify-start">
                <span class="text-gray-700 text-lg font-bold text-start"><i class="fa-solid fa-cart-shopping"></i></span>
            </div>
            <div class="flex justify-center">
                <span class="text-gray-700 text-lg font-bold text-center">Add To Cart</span>
            </div>
            <div></div>
            </div>              
        </div>
        </div>                
        </>
     );
}

export default ProductsCards;