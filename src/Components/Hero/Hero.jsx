import HeroButton from "./HeroButton";
import HeroText from "./HeroText";

function Hero() {
    return ( 
        <>
        <section id="hero" class="relative h-screen bg-cover bg-center bg-[url(image/hero-man.jpg)] pt-28">
        <div class="z-10 relative container px-5 mx-auto py-28 md:py-0 xl:py-28 text-start ">
            <HeroText/>
            <HeroButton/>
        </div>
        </section>
        </>
     );
}

export default Hero;