import FooterLinks from "./FooterLinks";
import FooterText from "./FooterText";

function Footer() {
    return ( 
        <>
        <footer id="footer" class="bg-[#355592] mt-30 pb-10 px-5">
        <div class="container mx-auto">
            <FooterText/>
            <div class="grid grid-cols-2 mt-10">
            <FooterLinks/>
            </div>
        </div>
    </footer>
        </>
     );
}

export default Footer;