import ReviewCards from "./ReviewCards";

function Review() {
    return ( 
        <>
        <div id="review" class="container mx-auto">
            <div class="text-center">
                <h2 class="inline-block text-blue-800 font-extrabold md:font-bold text-3xl md:text-5xl after:content-[''] after:block after:w-25 after:h-2 after:bg-orange-400 after:mx-auto after:mt-5 after:rounded uppercase pt-15 pb-15">Review Client</h2>
                <p class="text-gray-700 w-70 mx-auto md:w-full text-xl font-bold">Lorem Ipsum is not simply random text. It has roots in a piece of classical at <br></br> Hampden-Sydney College.</p>
            </div>
            <div class="grid grid-col-1 md:grid-cols-2 my-5 mx-4 justify-evenly gap-x-6 gap-y-12">
                <ReviewCards/>
            </div>
        </div>
        </>
     );
}

export default Review;