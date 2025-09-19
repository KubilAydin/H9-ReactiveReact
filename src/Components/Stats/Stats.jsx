import StatsCards from "./StatsCards";

function Stats() {
    return ( 
        <>
        <section id="stats" class="bg-blue-50 py-12">
        <div class="container mx-auto flex justify-center items-center">
            <div class="w-1/2 md:w-full grid grid-col-1 md:grid-cols-4 gap-8 text-center">
                <StatsCards/>
            </div>
        </div>
        </section>
        </>
     );
}

export default Stats;