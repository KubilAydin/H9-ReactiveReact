import ContactForm from "./ContactForm";
import ContactFrame from "./ContactFrame";

function Contact() {
    return ( 
        <>
        <section id="contact" class="pt-15 mb-5">
        <div class="container mx-auto">
            <div class="text-center">
                <h2 class="inline-block text-blue-800 font-extrabold md:font-bold text-3xl md:text-5xl after:content-[''] after:block after:w-25 after:h-2 after:bg-orange-400 after:mx-auto after:mt-5 after:rounded uppercase pt-15 pb-15">Contact</h2>
                <p class="text-gray-700 w-70 mx-auto md:w-full text-xl font-bold">Lorem Ipsum is not simply random text. It has roots in a piece of classical at <br></br> Hampden-Sydney College.</p>
            </div>
            <div class="grid grid-col-1 md:grid-cols-2 mt-20 gap-x-20 gap-y-10">
                <div class="mx-auto md:mx-0">
                    <div class="flex space-x-8">
                        <div class="flex flex-col">
                            <h2 class="text-gray-700 text-3xl font-bold">Mobile Number</h2>
                            <p class="text-gray-700 text-md font-semibold">+135 773 321 4442</p>
                        </div>
                        <div class="flex flex-col">
                            <h2 class="text-gray-700 text-3xl font-bold">Email Address</h2>
                            <p class="text-gray-700 text-md font-semibold">demo@demo.com</p>
                        </div>
                    </div>
                    <h2 class="text-gray-700 text-3xl font-bold py-5">Make An Appointment</h2>
                    <ContactForm/>
                </div>
                <div class="iframe mx-3">
                    <ContactFrame/>
                </div>
            </div>
        </div>
    </section>
        </>
     );
}

export default Contact;