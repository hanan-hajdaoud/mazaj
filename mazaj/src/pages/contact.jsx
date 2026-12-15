import { useState } from 'react';

export default function Contact() {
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

  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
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
              <label
                htmlFor="details-name"
                className="block text-sm font-medium text-[#3D251B] mb-1"
              >
                Name
              </label>
              <input
                id="details-name"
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
              <label
                htmlFor="details-email"
                className="block text-sm font-medium text-[#3D251B] mb-1"
              >
                Email
              </label>
              <input
                id="details-email"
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