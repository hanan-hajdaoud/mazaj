
import { useState } from 'react';

export default function Contact() {

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function sendMessage(event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    setError("");
    setSuccess("");

    if (name === "") {
      setError("Please enter your name.");
    }

    else if (email === "" || !document.getElementById("email").validity.valid) {
      setError("Please enter a valid email.");
    }

    else if (message.length < 10) {
      setError("Your message must contain at least 10 characters.");
    }

    else {
      setSuccess("Thank you, " + name + "! Your message is ready (demo).");
      event.target.reset();
    }
  }

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">

      <section className="bg-[#F7E4D9] py-16 text-center">

        <p className="text-[#A33E19] font-bold mb-3">
          GET IN TOUCH
        </p>

        <h1 className="text-5xl font-serif font-bold mb-4">
          Contact Us
        </h1>

        <p className="text-lg text-stone-600">
          We would love to hear from you.
        </p>

      </section>

      <section className="py-12 px-8">

        <form
          onSubmit={sendMessage}
          noValidate
          className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-md">

          <h2 className="text-3xl font-serif font-bold mb-6">
            Send Us a Message
          </h2>

          <label htmlFor="name">Your Name</label>

          <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter your name"
            className="w-full border border-stone-300 rounded-lg p-3 mt-2 mb-5"
            required
          />

          <label htmlFor="email">Your Email</label>

          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            className="w-full border border-stone-300 rounded-lg p-3 mt-2 mb-5"
            required
          />

          <label htmlFor="message">Your Message</label>

          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="Write your message..."
            className="w-full border border-stone-300 rounded-lg p-3 mt-2 mb-5"
            required
          />

          {error !== "" && (
            <p className="bg-red-50 text-red-700 p-3 rounded-lg mb-4">
              {error}
            </p>
          )}

          {success !== "" && (
            <p className="bg-green-50 text-green-700 p-3 rounded-lg mb-4">
              {success}
            </p>
          )}

          <button
            type="submit"
            className="bg-[#A33E19] text-white w-full py-3 rounded-lg hover:bg-[#803015] cursor-pointer">

            Send Message

          </button>

        </form>

      </section>

      <section className="bg-[#F7E4D9] py-12 px-8">

        <h2 className="text-3xl font-serif font-bold text-center mb-8">
          Frequently Asked Questions
        </h2>

        <div className="max-w-2xl mx-auto space-y-4">

          <details className="bg-white p-5 rounded-lg shadow-sm">

            <summary className="font-bold cursor-pointer">
              How long does delivery take?
            </summary>

            <p className="mt-3">
              Delivery usually takes 3 to 5 business days.
            </p>

          </details>

          <details className="bg-white p-5 rounded-lg shadow-sm">

            <summary className="font-bold cursor-pointer">
              Can I return my order?
            </summary>

            <p className="mt-3">
              Yes, within 14 days of delivery.
            </p>

          </details>

          <details className="bg-white p-5 rounded-lg shadow-sm">

            <summary className="font-bold cursor-pointer">
              Do you offer gift packaging?
            </summary>

            <p className="mt-3">
              Yes, we offer beautiful gift packaging.
            </p>

          </details>

        </div>

      </section>

<section className="bg-[#F7E4D9] text-center px-6 py-16 mt-10">

  <p className="text-[#A33E19] text-sm font-bold mb-3">
    A LITTLE SOMETHING FOR YOU
  </p>

  <h2 className="text-4xl font-serif font-bold text-[#3D251B] mb-4">
    Join the MAZAJ Family
  </h2>

  <p className="text-stone-600 mb-8">
    Be the first to discover new collections,
    special offers and cozy moments.
  </p>

  <form
    className="max-w-2xl mx-auto grid gap-4"
    onSubmit={(e) => {
      e.preventDefault();
      alert("Thank you for subscribing! (Demo)");
      e.target.reset();
    }}
  >

    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

      <input
        type="text"
        placeholder="Your name"
        aria-label="Your name"
        required
        className="bg-white border border-stone-300 rounded-lg p-4"
      />

      <input
        type="email"
        placeholder="Your email address"
        aria-label="Your email address"
        required
        className="bg-white border border-stone-300 rounded-lg p-4"
      />

    </div>

    <button
      type="submit"
      className="bg-[#A33E19] text-white py-4 rounded-lg hover:bg-[#803015] cursor-pointer"
    >
      Subscribe Now
    </button>

  </form>

  <p className="text-xs text-stone-500 mt-5">
    A little warmth, delivered to your inbox.
  </p>

</section>


    </main>
  );
}
