import TrainersCards from "./TrainersCards";

function Trainers() {
    return ( 
        <>
        <section id="trainers" class="bg-blue-50 pt-15">
        <div class="container mx-auto">
            <div class="text-center">
                <h2 class="inline-block text-blue-800 font-extrabold md:font-bold text-3xl md:text-5xl after:content-[''] after:block after:w-25 after:h-2 after:bg-orange-400 after:mx-auto after:mt-5 after:rounded uppercase pt-15 pb-15">Our Best Trainers</h2>
                <p class="text-gray-700 w-70 mx-auto md:w-full text-xl font-bold">Lorem Ipsum is not simply random text. It has roots in a piece of classical at <br></br> Hampden-Sydney College.</p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 w-full justify-items-center gap-x-4 gap-y-6 mt-10 mb-10">
                <TrainersCards/>           
            </div>
        </div>
    </section>
        </>
     );
}

export default Trainers;