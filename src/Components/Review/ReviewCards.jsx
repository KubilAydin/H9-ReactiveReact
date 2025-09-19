function ReviewCards() {
    return ( 
        <>
        <div class="reviews">
            <div class="flex items-center mt-5">
                <img src="image/client1.jpg" alt="Client 1" class="w-12 h-12 rounded-full"></img>
                <div id="badges">
                    <h2 class="text-gray-900 font-bold text-lg mx-2">Diet Expert</h2>
                    <p class="text-gray-600 text-md mx-2">CFO</p>
                </div>
                </div>
            <div class="relative bg-blue-800 p-4 rounded max-w-xl mt-5">
                <p class="text-white px-2 text-lg font-medium leading-relaxed">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nulla, sequi quia, libero voluptate 
                ducimus earum quidem minus eveniet, ex esse rem sed numquam. Error magnam in vero 
                molestiae tempora nostrum.</p>
                <div class="absolute triangle-l bg-blue-800 opacity-25 w-10 h-10"></div>
                <div class="absolute triangle-r bg-blue-800 opacity-25 w-10 h-10"></div>
            </div>
        </div>
        <div class="reviews">
                    <div class="flex items-center mt-5">
                        <img src="image/client2.jpg" alt="Client 2" class="w-12 h-12 rounded-full"></img>
                        <div id="badges">
                            <h2 class="text-gray-900 font-bold text-lg mx-2">Cardio Trainer</h2>
                            <p class="text-gray-600 text-md mx-2">CEO</p>
                        </div>
                    </div>
                    <div class="relative bg-blue-800 p-4 rounded max-w-xl mt-5">
                        <p class="text-white px-2 text-lg font-medium leading-relaxed">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nulla, sequi quia, libero voluptate 
                        ducimus earum quidem minus eveniet, ex esse rem sed numquam. Error magnam in vero 
                        molestiae tempora nostrum.
                        </p>
                        <div class="absolute triangle-l bg-blue-800 opacity-25 w-10 h-10"></div>
                        <div class="absolute triangle-r bg-blue-800 opacity-25 w-10 h-10"></div>
                    </div>
        </div>
        </>
     );
}

export default ReviewCards;