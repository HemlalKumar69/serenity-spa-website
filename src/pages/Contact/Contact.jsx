// import { API_BASE_URL } from "../../utils/constants";

// import {
//   ArrowUpRight,
//   Clock3,
//   MapPin,
//   MessageCircle,
//   MessageSquare,
//   Phone,
//   Send,
// } from "lucide-react";

// import { useState } from "react";
// import axios from "axios";

// import FadeIn from "../../components/common/FadeIn";
// import LocationMap from "../../components/common/LocationMap";

// const Contact = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     message: "",
//   });

//   const [submitted, setSubmitted] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const phoneNumber = "919942376468";

//   const whatsappMessage =
//     "Hello Simran DayNight Spa, I would like to know more about your spa and massage services.";

//   const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
//     whatsappMessage
//   )}`;

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));

//     setError("");
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     // Required fields
//     if (!formData.name || !formData.email || !formData.message) {
//       setError("Please fill all required fields.");
//       return;
//     }

//     try {
//       setLoading(true);
//       setError("");

//       const response = await axios.post(
//         `${API_BASE_URL}/api/contacts`,
//         {
//           name: formData.name,
//           email: formData.email,
//           phone: formData.phone,
//           message: formData.message,
//         }
//       );

//       if (response.data.success) {
//         setSubmitted(true);
//       }
//     } catch (error) {
//       console.error("Contact API Error:", error);

//       if (error.response?.data?.message) {
//         setError(error.response.data.message);
//       } else {
//         setError(
//           "Unable to send message. Please make sure the server is running."
//         );
//       }
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleNewMessage = () => {
//     setFormData({
//       name: "",
//       email: "",
//       phone: "",
//       message: "",
//     });

//     setSubmitted(false);
//     setError("");
//   };

//   return (
//     <main>
//       {/* ==================== HERO ==================== */}

//       <section
//         className="relative overflow-hidden bg-[#3F4A38] py-20 sm:py-24 lg:py-28"
//         aria-labelledby="contact-page-heading"
//       >
//         <div
//           className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#C6A96B]/15 blur-3xl"
//           aria-hidden="true"
//         />

//         <div
//           className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#D9C7A2]/10 blur-3xl"
//           aria-hidden="true"
//         />

//         <FadeIn>
//           <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
//             <div className="mb-5 flex items-center justify-center gap-3">
//               <span
//                 className="h-px w-10 bg-[#C6A96B]"
//                 aria-hidden="true"
//               />

//               <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D9C7A2] sm:text-sm">
//                 Contact Simran DayNight Spa
//               </p>

//               <span
//                 className="h-px w-10 bg-[#C6A96B]"
//                 aria-hidden="true"
//               />
//             </div>

//             <h1
//               id="contact-page-heading"
//               className="text-4xl font-semibold leading-[1.08] tracking-tight text-[#FFFDF8] sm:text-5xl lg:text-6xl"
//             >
//               Contact Our Spa in
//               <span className="mt-2 block font-light italic text-[#D9C7A2]">
//                 Digha
//               </span>
//             </h1>

//             <div
//               className="mt-6 flex items-center justify-center gap-2"
//               aria-hidden="true"
//             >
//               <span className="h-1 w-10 rounded-full bg-[#C6A96B]" />
//               <span className="h-1 w-2 rounded-full bg-[#C6A96B]/60" />
//             </div>

//             <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[#E5E9DE] sm:text-base">
//               Have a question about our spa and massage treatments in
//               Digha or New Digha? Contact Simran DayNight Spa and
//               our team will be happy to help you choose the right
//               wellness experience.
//             </p>
//           </div>
//         </FadeIn>
//       </section>

//       {/* ==================== CONTACT SECTION ==================== */}

//       <section
//         className="bg-[#EFF2E7] py-16 sm:py-20 lg:py-24"
//         aria-labelledby="contact-information-heading"
//       >
//         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//           <div className="grid gap-10 lg:grid-cols-[380px_1fr] lg:gap-14">
//             {/* ==================== CONTACT INFORMATION ==================== */}

//             <div>
//               <FadeIn direction="right">
//                 <div>
//                   <div className="mb-4 flex items-center gap-3">
//                     <span
//                       className="h-px w-10 bg-[#C6A96B]"
//                       aria-hidden="true"
//                     />

//                     <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8D713D]">
//                       Contact Information
//                     </p>
//                   </div>

//                   <h2
//                     id="contact-information-heading"
//                     className="text-3xl font-semibold leading-[1.12] text-[#252923] sm:text-4xl"
//                   >
//                     Let's Start a
//                     <span className="mt-2 block font-light italic text-[#3F4A38]">
//                       Conversation
//                     </span>
//                   </h2>

//                   <div
//                     className="mt-5 flex items-center gap-2"
//                     aria-hidden="true"
//                   >
//                     <span className="h-1 w-10 rounded-full bg-[#C6A96B]" />
//                     <span className="h-1 w-2 rounded-full bg-[#C6A96B]/50" />
//                   </div>

//                   <p className="mt-5 text-sm leading-7 text-[#62675E] sm:text-base">
//                     Our friendly team is available to answer your
//                     questions, discuss spa and massage treatments,
//                     and help you plan your wellness visit in Digha.
//                   </p>
//                 </div>
//               </FadeIn>

//               <div className="mt-8 space-y-5">
//                 {/* ==================== ADDRESS ==================== */}

//                 <FadeIn direction="right" delay={0.1}>
//                   <address className="not-italic">
//                     <div className="group flex gap-4 rounded-[1.25rem] border border-white/80 bg-white p-5 shadow-[0_10px_30px_rgba(63,74,56,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(63,74,56,0.11)]">
//                       <div
//                         className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D9C7A2]/50 bg-[#F1EEE3] text-[#8D713D] transition duration-300 group-hover:bg-[#3F4A38] group-hover:text-white"
//                         aria-hidden="true"
//                       >
//                         <MapPin size={20} />
//                       </div>

//                       <div>
//                         <h3 className="font-semibold text-[#252923]">
//                           Visit Us
//                         </h3>

//                         <p className="mt-1 text-sm leading-6 text-[#62675E]">
//                           Simran DayNight Spa
//                           <br />
//                           Plot No. 373-534, N2 Sector
//                           <br />
//                           New Digha, Digha, West Bengal 721428
//                         </p>
//                       </div>
//                     </div>
//                   </address>
//                 </FadeIn>

//                 {/* ==================== PHONE ==================== */}

//                 <FadeIn direction="right" delay={0.2}>
//                   <div className="rounded-[1.25rem] border border-white/80 bg-white p-5 shadow-[0_10px_30px_rgba(63,74,56,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(63,74,56,0.11)]">
//                     <div className="flex gap-4">
//                       <div
//                         className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D9C7A2]/50 bg-[#F1EEE3] text-[#8D713D]"
//                         aria-hidden="true"
//                       >
//                         <Phone size={20} />
//                       </div>

//                       <div>
//                         <h3 className="font-semibold text-[#252923]">
//                           Call Simran DayNight Spa
//                         </h3>

//                         <a
//                           href={`tel:+${phoneNumber}`}
//                           aria-label="Call Simran DayNight Spa in Digha"
//                           className="mt-1 block text-sm text-[#62675E] transition hover:text-[#3F4A38]"
//                         >
//                           +91 9942376468
//                         </a>
//                       </div>
//                     </div>

//                     {/* Call & WhatsApp */}

//                     <div className="mt-6 grid gap-3 sm:grid-cols-2">
//                       {/* Call */}

//                       <a
//                         href={`tel:+${phoneNumber}`}
//                         aria-label="Call Simran DayNight Spa"
//                         className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#3F4A38] px-5 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#30382B] hover:shadow-lg"
//                       >
//                         <Phone size={18} aria-hidden="true" />

//                         Call Now

//                         <ArrowUpRight
//                           size={16}
//                           aria-hidden="true"
//                           className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
//                         />
//                       </a>

//                       {/* WhatsApp */}

//                       <a
//                         href={whatsappUrl}
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         aria-label="Chat with Simran DayNight Spa on WhatsApp"
//                         className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#4CAF50] px-5 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#3D9141] hover:shadow-lg"
//                       >
//                         <MessageCircle
//                           size={18}
//                           aria-hidden="true"
//                         />

//                         WhatsApp

//                         <ArrowUpRight
//                           size={16}
//                           aria-hidden="true"
//                           className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
//                         />
//                       </a>
//                     </div>
//                   </div>
//                 </FadeIn>

//                 {/* ==================== HOURS ==================== */}

//                 <FadeIn direction="right" delay={0.4}>
//                   <div className="flex gap-4 rounded-[1.25rem] border border-white/80 bg-white p-5 shadow-[0_10px_30px_rgba(63,74,56,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(63,74,56,0.11)]">
//                     <div
//                       className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D9C7A2]/50 bg-[#F1EEE3] text-[#8D713D]"
//                       aria-hidden="true"
//                     >
//                       <Clock3 size={20} />
//                     </div>

//                     <div>
//                       <h3 className="font-semibold text-[#252923]">
//                         Opening Hours
//                       </h3>

//                       <p className="mt-1 text-sm leading-6 text-[#62675E]">
//                         Monday - Sunday
//                         <br />
//                         9:00 AM - 8:00 PM
//                       </p>
//                     </div>
//                   </div>
//                 </FadeIn>
//               </div>
//             </div>

//             {/* ==================== CONTACT FORM ==================== */}

//             <FadeIn direction="left" delay={0.15}>
//               <div className="rounded-[1.5rem] border border-white/80 bg-white p-6 shadow-[0_12px_40px_rgba(63,74,56,0.08)] sm:p-8 lg:p-10">
//                 {submitted ? (
//                   <FadeIn>
//                     <div className="flex min-h-[500px] flex-col items-center justify-center text-center">
//                       <div
//                         className="flex h-16 w-16 items-center justify-center rounded-full border border-[#D9C7A2]/60 bg-[#F1EEE3] text-[#8D713D]"
//                         aria-hidden="true"
//                       >
//                         <Send size={28} />
//                       </div>

//                       <h2 className="mt-6 text-2xl font-semibold text-[#252923] sm:text-3xl">
//                         Message Sent Successfully!
//                       </h2>

//                       <div
//                         className="mx-auto mt-4 flex items-center justify-center gap-2"
//                         aria-hidden="true"
//                       >
//                         <span className="h-1 w-10 rounded-full bg-[#C6A96B]" />
//                         <span className="h-1 w-2 rounded-full bg-[#C6A96B]/50" />
//                       </div>

//                       <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#62675E]">
//                         Thank you, {formData.name}. We have received
//                         your message and our team will get back to you
//                         shortly.
//                       </p>

//                       <button
//                         type="button"
//                         onClick={handleNewMessage}
//                         className="mt-7 rounded-full bg-[#3F4A38] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#30382B] hover:shadow-lg"
//                       >
//                         Send Another Message
//                       </button>
//                     </div>
//                   </FadeIn>
//                 ) : (
//                   <>
//                     <FadeIn direction="left">
//                       <div className="mb-7">
//                         <div className="mb-4 flex items-center gap-3">
//                           <span
//                             className="h-px w-10 bg-[#C6A96B]"
//                             aria-hidden="true"
//                           />

//                           <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8D713D]">
//                             Send a Message
//                           </p>
//                         </div>

//                         <h2 className="text-2xl font-semibold text-[#252923] sm:text-3xl">
//                           How Can We
//                           <span className="ml-2 font-light italic text-[#3F4A38]">
//                             Help?
//                           </span>
//                         </h2>

//                         <p className="mt-3 text-sm leading-6 text-[#62675E]">
//                           Have questions about our spa or massage
//                           treatments in Digha? Fill out the form and
//                           we'll get back to you as soon as possible.
//                         </p>
//                       </div>
//                     </FadeIn>

//                     <form
//                       onSubmit={handleSubmit}
//                       aria-label="Contact Simran DayNight Spa"
//                     >
//                       <div className="grid gap-5 sm:grid-cols-2">
//                         {/* ==================== NAME ==================== */}

//                         <FadeIn delay={0.1}>
//                           <div>
//                             <label
//                               htmlFor="contact-name"
//                               className="mb-2 block text-sm font-semibold text-[#3F433C]"
//                             >
//                               Full Name{" "}
//                               <span className="text-red-500">*</span>
//                             </label>

//                             <input
//                               id="contact-name"
//                               type="text"
//                               name="name"
//                               value={formData.name}
//                               onChange={handleChange}
//                               placeholder="Enter your name"
//                               autoComplete="name"
//                               required
//                               className="w-full rounded-xl border border-[#DDE1D7] bg-[#FBFCF9] px-4 py-3.5 text-sm text-[#252923] outline-none transition placeholder:text-[#9A9E96] focus:border-[#8D9A80] focus:bg-white focus:ring-2 focus:ring-[#D9E0D3]"
//                             />
//                           </div>
//                         </FadeIn>

//                         {/* ==================== EMAIL ==================== */}

//                         <FadeIn delay={0.2}>
//                           <div>
//                             <label
//                               htmlFor="contact-email"
//                               className="mb-2 block text-sm font-semibold text-[#3F433C]"
//                             >
//                               Email Address{" "}
//                               <span className="text-red-500">*</span>
//                             </label>

//                             <input
//                               id="contact-email"
//                               type="email"
//                               name="email"
//                               value={formData.email}
//                               onChange={handleChange}
//                               placeholder="Enter your email"
//                               autoComplete="email"
//                               required
//                               className="w-full rounded-xl border border-[#DDE1D7] bg-[#FBFCF9] px-4 py-3.5 text-sm text-[#252923] outline-none transition placeholder:text-[#9A9E96] focus:border-[#8D9A80] focus:bg-white focus:ring-2 focus:ring-[#D9E0D3]"
//                             />
//                           </div>
//                         </FadeIn>

//                         {/* ==================== PHONE ==================== */}

//                         <FadeIn delay={0.3}>
//                           <div className="sm:col-span-2">
//                             <label
//                               htmlFor="contact-phone"
//                               className="mb-2 block text-sm font-semibold text-[#3F433C]"
//                             >
//                               Phone Number
//                             </label>

//                             <input
//                               id="contact-phone"
//                               type="tel"
//                               name="phone"
//                               value={formData.phone}
//                               onChange={handleChange}
//                               placeholder="Enter your phone number"
//                               autoComplete="tel"
//                               className="w-full rounded-xl border border-[#DDE1D7] bg-[#FBFCF9] px-4 py-3.5 text-sm text-[#252923] outline-none transition placeholder:text-[#9A9E96] focus:border-[#8D9A80] focus:bg-white focus:ring-2 focus:ring-[#D9E0D3]"
//                             />
//                           </div>
//                         </FadeIn>

//                         {/* ==================== MESSAGE ==================== */}

//                         <FadeIn delay={0.4}>
//                           <div className="sm:col-span-2">
//                             <label
//                               htmlFor="contact-message"
//                               className="mb-2 block text-sm font-semibold text-[#3F433C]"
//                             >
//                               Your Message{" "}
//                               <span className="text-red-500">*</span>
//                             </label>

//                             <div className="relative">
//                               <MessageSquare
//                                 size={18}
//                                 aria-hidden="true"
//                                 className="pointer-events-none absolute left-4 top-4 text-[#9A9E96]"
//                               />

//                               <textarea
//                                 id="contact-message"
//                                 name="message"
//                                 value={formData.message}
//                                 onChange={handleChange}
//                                 rows="7"
//                                 placeholder="Write your message here..."
//                                 required
//                                 className="w-full resize-none rounded-xl border border-[#DDE1D7] bg-[#FBFCF9] py-3.5 pl-11 pr-4 text-sm text-[#252923] outline-none transition placeholder:text-[#9A9E96] focus:border-[#8D9A80] focus:bg-white focus:ring-2 focus:ring-[#D9E0D3]"
//                               />
//                             </div>
//                           </div>
//                         </FadeIn>
//                       </div>

//                       {/* ==================== ERROR ==================== */}

//                       {error && (
//                         <div
//                           role="alert"
//                           className="mt-6 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-600"
//                         >
//                           {error}
//                         </div>
//                       )}

//                       {/* ==================== SUBMIT ==================== */}

//                       <FadeIn delay={0.5}>
//                         <button
//                           type="submit"
//                           disabled={loading}
//                           className="group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#3F4A38] px-6 py-4 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#30382B] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:min-w-[190px]"
//                         >
//                           <Send size={18} aria-hidden="true" />

//                           {loading ? "Sending..." : "Send Message"}

//                           {!loading && (
//                             <ArrowUpRight
//                               size={17}
//                               aria-hidden="true"
//                               className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
//                             />
//                           )}
//                         </button>
//                       </FadeIn>

//                       <p className="mt-3 text-xs text-[#858A80]">
//                         * Required fields. Your message will be sent to
//                         our team.
//                       </p>
//                     </form>
//                   </>
//                 )}
//               </div>
//             </FadeIn>
//           </div>
//         </div>
//       </section>

//       {/* ==================== MAP / LOCATION ==================== */}

//       <section
//         className="bg-[#EFF2E7] pb-20 pt-4 sm:pb-24"
//         aria-labelledby="contact-location-heading"
//       >
//         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//           <FadeIn>
//             <div className="mb-8 text-center">
//               <div className="mb-4 flex items-center justify-center gap-3">
//                 <span
//                   className="h-px w-10 bg-[#C6A96B]"
//                   aria-hidden="true"
//                 />

//                 <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8D713D]">
//                   Find Us in Digha
//                 </p>

//                 <span
//                   className="h-px w-10 bg-[#C6A96B]"
//                   aria-hidden="true"
//                 />
//               </div>

//               <h2
//                 id="contact-location-heading"
//                 className="text-3xl font-semibold text-[#252923] sm:text-4xl"
//               >
//                 Visit Our
//                 <span className="ml-2 font-light italic text-[#3F4A38]">
//                   Spa in New Digha
//                 </span>
//               </h2>

//               <div
//                 className="mt-5 flex items-center justify-center gap-2"
//                 aria-hidden="true"
//               >
//                 <span className="h-1 w-10 rounded-full bg-[#C6A96B]" />
//                 <span className="h-1 w-2 rounded-full bg-[#C6A96B]/50" />
//               </div>

//               <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-[#62675E] sm:text-base">
//                 Looking for a spa in Digha, a massage spa in New Digha,
//                 or a relaxing body massage experience? Find Simran
//                 DayNight Spa on the map below.
//               </p>
//             </div>
//           </FadeIn>

//           <FadeIn delay={0.15}>
//             <div className="overflow-hidden rounded-[1.5rem] border border-white/80 bg-white p-1.5 shadow-[0_12px_40px_rgba(63,74,56,0.09)]">
//               <div className="overflow-hidden rounded-[1.2rem]">
//                 <LocationMap />
//               </div>
//             </div>
//           </FadeIn>
//         </div>
//       </section>
//     </main>
//   );
// };

// export default Contact;






import { API_BASE_URL } from "../../utils/constants";

import {
  ArrowUpRight,
  Clock3,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  Send,
} from "lucide-react";

import { useState } from "react";
import axios from "axios";

import FadeIn from "../../components/common/FadeIn";
import LocationMap from "../../components/common/LocationMap";
import SEO from "../../components/common/SEO";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const phoneNumber = "919942376468";

  const whatsappMessage =
    "Hello Simran DayNight Spa, I would like to know more about your spa and massage services.";

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Required fields
    if (!formData.name || !formData.email || !formData.message) {
      setError("Please fill all required fields.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await axios.post(
        `${API_BASE_URL}/api/contacts`,
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
        }
      );

      if (response.data.success) {
        setSubmitted(true);
      }
    } catch (error) {
      console.error("Contact API Error:", error);

      if (error.response?.data?.message) {
        setError(error.response.data.message);
      } else {
        setError(
          "Unable to send message. Please make sure the server is running."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const handleNewMessage = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    });

    setSubmitted(false);
    setError("");
  };

  return (
    <main>
      {/* ==================== SEO ==================== */}
      <SEO
        title="Contact Simran Day/Night Spa in Digha | Call & WhatsApp"
        description="Get in touch with Simran Day/Night Spa in New Digha, Digha, West Bengal. Call or WhatsApp us for spa appointments, massage services, treatment information and location details."
        canonical="/contact"
      />

      {/* ==================== HERO ==================== */}

      <section
        className="relative overflow-hidden bg-[#3F4A38] py-20 sm:py-24 lg:py-28"
        aria-labelledby="contact-page-heading"
      >
        <div
          className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#C6A96B]/15 blur-3xl"
          aria-hidden="true"
        />

        <div
          className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#D9C7A2]/10 blur-3xl"
          aria-hidden="true"
        />

        <FadeIn>
          <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
            <div className="mb-5 flex items-center justify-center gap-3">
              <span
                className="h-px w-10 bg-[#C6A96B]"
                aria-hidden="true"
              />

              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D9C7A2] sm:text-sm">
                Contact Simran DayNight Spa
              </p>

              <span
                className="h-px w-10 bg-[#C6A96B]"
                aria-hidden="true"
              />
            </div>

            <h1
              id="contact-page-heading"
              className="text-4xl font-semibold leading-[1.08] tracking-tight text-[#FFFDF8] sm:text-5xl lg:text-6xl"
            >
              Contact Our Spa in
              <span className="mt-2 block font-light italic text-[#D9C7A2]">
                Digha
              </span>
            </h1>

            <div
              className="mt-6 flex items-center justify-center gap-2"
              aria-hidden="true"
            >
              <span className="h-1 w-10 rounded-full bg-[#C6A96B]" />
              <span className="h-1 w-2 rounded-full bg-[#C6A96B]/60" />
            </div>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[#E5E9DE] sm:text-base">
              Have a question about our spa and massage treatments in
              Digha or New Digha? Contact Simran DayNight Spa and
              our team will be happy to help you choose the right
              wellness experience.
            </p>
          </div>
        </FadeIn>
      </section>

      {/* ==================== CONTACT SECTION ==================== */}

      <section
        className="bg-[#EFF2E7] py-16 sm:py-20 lg:py-24"
        aria-labelledby="contact-information-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[380px_1fr] lg:gap-14">
            {/* ==================== CONTACT INFORMATION ==================== */}

            <div>
              <FadeIn direction="right">
                <div>
                  <div className="mb-4 flex items-center gap-3">
                    <span
                      className="h-px w-10 bg-[#C6A96B]"
                      aria-hidden="true"
                    />

                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8D713D]">
                      Contact Information
                    </p>
                  </div>

                  <h2
                    id="contact-information-heading"
                    className="text-3xl font-semibold leading-[1.12] text-[#252923] sm:text-4xl"
                  >
                    Let's Start a
                    <span className="mt-2 block font-light italic text-[#3F4A38]">
                      Conversation
                    </span>
                  </h2>

                  <div
                    className="mt-5 flex items-center gap-2"
                    aria-hidden="true"
                  >
                    <span className="h-1 w-10 rounded-full bg-[#C6A96B]" />
                    <span className="h-1 w-2 rounded-full bg-[#C6A96B]/50" />
                  </div>

                  <p className="mt-5 text-sm leading-7 text-[#62675E] sm:text-base">
                    Our friendly team is available to answer your
                    questions, discuss spa and massage treatments,
                    and help you plan your wellness visit in Digha.
                  </p>
                </div>
              </FadeIn>

              <div className="mt-8 space-y-5">
                {/* ==================== ADDRESS ==================== */}

                <FadeIn direction="right" delay={0.1}>
                  <address className="not-italic">
                    <div className="group flex gap-4 rounded-[1.25rem] border border-white/80 bg-white p-5 shadow-[0_10px_30px_rgba(63,74,56,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(63,74,56,0.11)]">
                      <div
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D9C7A2]/50 bg-[#F1EEE3] text-[#8D713D] transition duration-300 group-hover:bg-[#3F4A38] group-hover:text-white"
                        aria-hidden="true"
                      >
                        <MapPin size={20} />
                      </div>

                      <div>
                        <h3 className="font-semibold text-[#252923]">
                          Visit Us
                        </h3>

                        <p className="mt-1 text-sm leading-6 text-[#62675E]">
                          Simran DayNight Spa
                          <br />
                          Plot No. 373-534, N2 Sector
                          <br />
                          New Digha, Digha, West Bengal 721428
                        </p>
                      </div>
                    </div>
                  </address>
                </FadeIn>

                {/* ==================== PHONE ==================== */}

                <FadeIn direction="right" delay={0.2}>
                  <div className="rounded-[1.25rem] border border-white/80 bg-white p-5 shadow-[0_10px_30px_rgba(63,74,56,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(63,74,56,0.11)]">
                    <div className="flex gap-4">
                      <div
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D9C7A2]/50 bg-[#F1EEE3] text-[#8D713D]"
                        aria-hidden="true"
                      >
                        <Phone size={20} />
                      </div>

                      <div>
                        <h3 className="font-semibold text-[#252923]">
                          Call Simran DayNight Spa
                        </h3>

                        <a
                          href={`tel:+${phoneNumber}`}
                          aria-label="Call Simran DayNight Spa in Digha"
                          className="mt-1 block text-sm text-[#62675E] transition hover:text-[#3F4A38]"
                        >
                          +91 9942376468
                        </a>
                      </div>
                    </div>

                    {/* Call & WhatsApp */}

                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {/* Call */}

                      <a
                        href={`tel:+${phoneNumber}`}
                        aria-label="Call Simran DayNight Spa"
                        className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#3F4A38] px-5 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#30382B] hover:shadow-lg"
                      >
                        <Phone size={18} aria-hidden="true" />

                        Call Now

                        <ArrowUpRight
                          size={16}
                          aria-hidden="true"
                          className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                      </a>

                      {/* WhatsApp */}

                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Chat with Simran DayNight Spa on WhatsApp"
                        className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#4CAF50] px-5 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#3D9141] hover:shadow-lg"
                      >
                        <MessageCircle
                          size={18}
                          aria-hidden="true"
                        />

                        WhatsApp

                        <ArrowUpRight
                          size={16}
                          aria-hidden="true"
                          className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                      </a>
                    </div>
                  </div>
                </FadeIn>

                {/* ==================== HOURS ==================== */}

                <FadeIn direction="right" delay={0.4}>
                  <div className="flex gap-4 rounded-[1.25rem] border border-white/80 bg-white p-5 shadow-[0_10px_30px_rgba(63,74,56,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_15px_35px_rgba(63,74,56,0.11)]">
                    <div
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D9C7A2]/50 bg-[#F1EEE3] text-[#8D713D]"
                      aria-hidden="true"
                    >
                      <Clock3 size={20} />
                    </div>

                    <div>
                      <h3 className="font-semibold text-[#252923]">
                        Opening Hours
                      </h3>

                      <p className="mt-1 text-sm leading-6 text-[#62675E]">
                        Monday - Sunday
                        <br />
                        9:00 AM - 8:00 PM
                      </p>
                    </div>
                  </div>
                </FadeIn>
              </div>
            </div>

            {/* ==================== CONTACT FORM ==================== */}

            <FadeIn direction="left" delay={0.15}>
              <div className="rounded-[1.5rem] border border-white/80 bg-white p-6 shadow-[0_12px_40px_rgba(63,74,56,0.08)] sm:p-8 lg:p-10">
                {submitted ? (
                  <FadeIn>
                    <div className="flex min-h-[500px] flex-col items-center justify-center text-center">
                      <div
                        className="flex h-16 w-16 items-center justify-center rounded-full border border-[#D9C7A2]/60 bg-[#F1EEE3] text-[#8D713D]"
                        aria-hidden="true"
                      >
                        <Send size={28} />
                      </div>

                      <h2 className="mt-6 text-2xl font-semibold text-[#252923] sm:text-3xl">
                        Message Sent Successfully!
                      </h2>

                      <div
                        className="mx-auto mt-4 flex items-center justify-center gap-2"
                        aria-hidden="true"
                      >
                        <span className="h-1 w-10 rounded-full bg-[#C6A96B]" />
                        <span className="h-1 w-2 rounded-full bg-[#C6A96B]/50" />
                      </div>

                      <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#62675E]">
                        Thank you, {formData.name}. We have received
                        your message and our team will get back to you
                        shortly.
                      </p>

                      <button
                        type="button"
                        onClick={handleNewMessage}
                        className="mt-7 rounded-full bg-[#3F4A38] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#30382B] hover:shadow-lg"
                      >
                        Send Another Message
                      </button>
                    </div>
                  </FadeIn>
                ) : (
                  <>
                    <FadeIn direction="left">
                      <div className="mb-7">
                        <div className="mb-4 flex items-center gap-3">
                          <span
                            className="h-px w-10 bg-[#C6A96B]"
                            aria-hidden="true"
                          />

                          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8D713D]">
                            Send a Message
                          </p>
                        </div>

                        <h2 className="text-2xl font-semibold text-[#252923] sm:text-3xl">
                          How Can We
                          <span className="ml-2 font-light italic text-[#3F4A38]">
                            Help?
                          </span>
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-[#62675E]">
                          Have questions about our spa or massage
                          treatments in Digha? Fill out the form and
                          we'll get back to you as soon as possible.
                        </p>
                      </div>
                    </FadeIn>

                    <form
                      onSubmit={handleSubmit}
                      aria-label="Contact Simran DayNight Spa"
                    >
                      <div className="grid gap-5 sm:grid-cols-2">
                        {/* ==================== NAME ==================== */}

                        <FadeIn delay={0.1}>
                          <div>
                            <label
                              htmlFor="contact-name"
                              className="mb-2 block text-sm font-semibold text-[#3F433C]"
                            >
                              Full Name{" "}
                              <span className="text-red-500">*</span>
                            </label>

                            <input
                              id="contact-name"
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              placeholder="Enter your name"
                              autoComplete="name"
                              required
                              className="w-full rounded-xl border border-[#DDE1D7] bg-[#FBFCF9] px-4 py-3.5 text-sm text-[#252923] outline-none transition placeholder:text-[#9A9E96] focus:border-[#8D9A80] focus:bg-white focus:ring-2 focus:ring-[#D9E0D3]"
                            />
                          </div>
                        </FadeIn>

                        {/* ==================== EMAIL ==================== */}

                        <FadeIn delay={0.2}>
                          <div>
                            <label
                              htmlFor="contact-email"
                              className="mb-2 block text-sm font-semibold text-[#3F433C]"
                            >
                              Email Address{" "}
                              <span className="text-red-500">*</span>
                            </label>

                            <input
                              id="contact-email"
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              placeholder="Enter your email"
                              autoComplete="email"
                              required
                              className="w-full rounded-xl border border-[#DDE1D7] bg-[#FBFCF9] px-4 py-3.5 text-sm text-[#252923] outline-none transition placeholder:text-[#9A9E96] focus:border-[#8D9A80] focus:bg-white focus:ring-2 focus:ring-[#D9E0D3]"
                            />
                          </div>
                        </FadeIn>

                        {/* ==================== PHONE ==================== */}

                        <FadeIn delay={0.3}>
                          <div className="sm:col-span-2">
                            <label
                              htmlFor="contact-phone"
                              className="mb-2 block text-sm font-semibold text-[#3F433C]"
                            >
                              Phone Number
                            </label>

                            <input
                              id="contact-phone"
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleChange}
                              placeholder="Enter your phone number"
                              autoComplete="tel"
                              className="w-full rounded-xl border border-[#DDE1D7] bg-[#FBFCF9] px-4 py-3.5 text-sm text-[#252923] outline-none transition placeholder:text-[#9A9E96] focus:border-[#8D9A80] focus:bg-white focus:ring-2 focus:ring-[#D9E0D3]"
                            />
                          </div>
                        </FadeIn>

                        {/* ==================== MESSAGE ==================== */}

                        <FadeIn delay={0.4}>
                          <div className="sm:col-span-2">
                            <label
                              htmlFor="contact-message"
                              className="mb-2 block text-sm font-semibold text-[#3F433C]"
                            >
                              Your Message{" "}
                              <span className="text-red-500">*</span>
                            </label>

                            <div className="relative">
                              <MessageSquare
                                size={18}
                                aria-hidden="true"
                                className="pointer-events-none absolute left-4 top-4 text-[#9A9E96]"
                              />

                              <textarea
                                id="contact-message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                rows="7"
                                placeholder="Write your message here..."
                                required
                                className="w-full resize-none rounded-xl border border-[#DDE1D7] bg-[#FBFCF9] py-3.5 pl-11 pr-4 text-sm text-[#252923] outline-none transition placeholder:text-[#9A9E96] focus:border-[#8D9A80] focus:bg-white focus:ring-2 focus:ring-[#D9E0D3]"
                              />
                            </div>
                          </div>
                        </FadeIn>
                      </div>

                      {/* ==================== ERROR ==================== */}

                      {error && (
                        <div
                          role="alert"
                          className="mt-6 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-600"
                        >
                          {error}
                        </div>
                      )}

                      {/* ==================== SUBMIT ==================== */}

                      <FadeIn delay={0.5}>
                        <button
                          type="submit"
                          disabled={loading}
                          className="group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#3F4A38] px-6 py-4 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#30382B] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:min-w-[190px]"
                        >
                          <Send size={18} aria-hidden="true" />

                          {loading ? "Sending..." : "Send Message"}

                          {!loading && (
                            <ArrowUpRight
                              size={17}
                              aria-hidden="true"
                              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                            />
                          )}
                        </button>
                      </FadeIn>

                      <p className="mt-3 text-xs text-[#858A80]">
                        * Required fields. Your message will be sent to
                        our team.
                      </p>
                    </form>
                  </>
                )}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ==================== MAP / LOCATION ==================== */}

      <section
        className="bg-[#EFF2E7] pb-20 pt-4 sm:pb-24"
        aria-labelledby="contact-location-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="mb-8 text-center">
              <div className="mb-4 flex items-center justify-center gap-3">
                <span
                  className="h-px w-10 bg-[#C6A96B]"
                  aria-hidden="true"
                />

                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8D713D]">
                  Find Us in Digha
                </p>

                <span
                  className="h-px w-10 bg-[#C6A96B]"
                  aria-hidden="true"
                />
              </div>

              <h2
                id="contact-location-heading"
                className="text-3xl font-semibold text-[#252923] sm:text-4xl"
              >
                Visit Our
                <span className="ml-2 font-light italic text-[#3F4A38]">
                  Spa in New Digha
                </span>
              </h2>

              <div
                className="mt-5 flex items-center justify-center gap-2"
                aria-hidden="true"
              >
                <span className="h-1 w-10 rounded-full bg-[#C6A96B]" />
                <span className="h-1 w-2 rounded-full bg-[#C6A96B]/50" />
              </div>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-[#62675E] sm:text-base">
                Looking for a spa in Digha, a massage spa in New Digha,
                or a relaxing body massage experience? Find Simran
                DayNight Spa on the map below.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="overflow-hidden rounded-[1.5rem] border border-white/80 bg-white p-1.5 shadow-[0_12px_40px_rgba(63,74,56,0.09)]">
              <div className="overflow-hidden rounded-[1.2rem]">
                <LocationMap />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </main>
  );
};

export default Contact;
