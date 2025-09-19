function ContactForm() {
    return ( 
        <>
        <form action="" class="flex flex-col space-y-5">
            <input class="rounded bg-blue-50 px-4 py-4 w-full placeholder:text-xl" type="text" placeholder="Your Name"></input>
            <input class="rounded bg-blue-50 px-4 py-4 w-full placeholder:text-xl" type="e-mail" placeholder="Your Mail"></input>
            <textarea class="rounded-t-lg bg-blue-50 px-4 py-4 w-full h-40 placeholder:text-xl max-h-50 min-h-20 overflow-y-auto" placeholder="Your Message"></textarea>
        </form>
        </>
     );
}

export default ContactForm;