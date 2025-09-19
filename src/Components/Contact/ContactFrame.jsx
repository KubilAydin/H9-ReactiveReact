function ContactFrame() {
    return ( 
        <>
    <iframe
      className="w-full h-[450px] md:h-[500px]"
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1257.2612204898298!2d-70.55893387327436!3d41.45466898472261!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e52963ac45bbcb%3A0xf05e8d125e82af10!2sDos%20Mas!5e0!3m2!1str!2str!4v1756311707558!5m2!1str!2str"
      style={{ border: 0 }}
      allowFullScreen=""
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade">
      </iframe>
        </>
     );
}

export default ContactFrame;