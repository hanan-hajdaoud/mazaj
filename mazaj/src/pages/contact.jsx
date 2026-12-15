import { useState } from 'react';

export default function Contact() {

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
    setName("");
    setEmail("");
  };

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

      <section className="bg-[#FAF4F0] py-14 px-6 border-t border-[#E6DCD2] mt-10">
        <div className="max-w-xl mx-auto bg-white p-7 sm:p-8 rounded-xl shadow-sm border border-[#EDE4DA]">
          <h2 className="text-2xl font-bold text-[#3D251B] text-center mb-2">
            Leave Your Details
          </h2>
          <p className="text-sm text-[#3D251B]/75 text-center mb-6">
            Add your name and email and click submit.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#3D251B] mb-1">
                Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder="Your name"
                className="w-full px-4 py-2.5 rounded-lg border border-[#D8CFC4] bg-[#FAF4F0]/50 text-[#3D251B] focus:outline-none focus:border-[#A33E19]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#3D251B] mb-1">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder="Your email"
                className="w-full px-4 py-2.5 rounded-lg border border-[#D8CFC4] bg-[#FAF4F0]/50 text-[#3D251B] focus:outline-none focus:border-[#A33E19]"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#A33E19] hover:bg-[#803015] text-white font-medium py-3 rounded-lg transition cursor-pointer"
            >
              Submit
            </button>

            {submitted && (
              <p className="text-center text-sm font-medium text-[#3D251B] bg-[#F7E4D9] py-2.5 rounded-lg">
                Submitted successfully!
              </p>
            )}
          </form>
        </div>
      </section>

    </main>
  );
}