import React from 'react'
import ContactUsForm from '../../ContactPage/ContactUsForm'
import Footer from '../../common/Footer'

function ContactFormSection() {
    return (
        <section className="mx-auto">
        
            <p className="text-center text-4xl font-semibold">
                Get in Touch
            </p>
            
            <p className="text-center text-richblack-300 mt-3">
                We’d love to here for you, Please fill out this form.
            </p>

            <div className="mt-12 mx-auto">
                <ContactUsForm />
            </div>

        </section>
    )
}

export default ContactFormSection