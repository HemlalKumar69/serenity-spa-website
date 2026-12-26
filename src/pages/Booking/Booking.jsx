// import {
//   ArrowUpRight,
//   CalendarCheck,
//   Clock,
//   MapPin,
//   MessageCircle,
//   Phone,
//   ShieldCheck,
// } from "lucide-react";

// import BookingForm from "../../components/booking/BookingForm";

// import FadeIn from "../../components/common/FadeIn";

// const Booking = () => {
//   const phoneNumber = "919942376468";

//   const whatsappMessage =
//     "Hello Simran DayNight Spa, I would like to know more about your spa and massage services.";

//   const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
//     whatsappMessage
//   )}`;

//   return (
//     <>
//       {/* ==================== HERO ==================== */}
//       <section
//         className="relative overflow-hidden bg-[#3F4A38] py-20 sm:py-24 lg:py-28"
//         aria-labelledby="booking-heading"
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
//                 Book Your Spa Visit in Digha
//               </p>

//               <span
//                 className="h-px w-10 bg-[#C6A96B]"
//                 aria-hidden="true"
//               />
//             </div>

//             <h1
//               id="booking-heading"
//               className="text-4xl font-semibold leading-[1.08] tracking-tight text-[#FFFDF8] sm:text-5xl lg:text-6xl"
//             >
//               Your Time to
//               <span className="mt-2 block font-light italic text-[#D9C7A2]">
//                 Relax Starts Here.
//               </span>
//             </h1>

//             <div className="mt-6 flex items-center justify-center gap-2">
//               <span
//                 className="h-1 w-10 rounded-full bg-[#C6A96B]"
//                 aria-hidden="true"
//               />

//               <span
//                 className="h-1 w-2 rounded-full bg-[#C6A96B]/60"
//                 aria-hidden="true"
//               />
//             </div>

//             <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[#E5E9DE] sm:text-base">
//               Book your preferred spa or massage treatment at{" "}
//               <strong className="font-semibold text-white">
//                 Simran DayNight Spa
//               </strong>{" "}
//               in New Digha, Digha, West Bengal. Choose your preferred date
//               and time, and our team will contact you to confirm your
//               appointment.
//             </p>
//           </div>
//         </FadeIn>
//       </section>

//       {/* ==================== BOOKING SECTION ==================== */}
//       <section
//         className="bg-[#EFF2E7] py-16 sm:py-20 lg:py-24"
//         aria-labelledby="appointment-heading"
//       >
//         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//           <div className="grid gap-10 lg:grid-cols-[1fr_360px] lg:items-start lg:gap-12">
//             {/* ==================== FORM ==================== */}
//             <FadeIn direction="right">
//               <div className="overflow-hidden rounded-[1.5rem] border border-white/80 bg-white p-5 shadow-[0_10px_35px_rgba(63,74,56,0.08)] sm:p-7 lg:p-8">
//                 <div className="mb-7">
//                   <div className="mb-4 flex items-center gap-3">
//                     <span
//                       className="h-px w-10 bg-[#C6A96B]"
//                       aria-hidden="true"
//                     />

//                     <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8D713D]">
//                       Spa Appointment
//                     </p>
//                   </div>

//                   <h2
//                     id="appointment-heading"
//                     className="text-2xl font-semibold text-[#252923] sm:text-3xl"
//                   >
//                     Book Your
//                     <span className="ml-2 font-light italic text-[#3F4A38]">
//                       Treatment in Digha
//                     </span>
//                   </h2>

//                   <p className="mt-3 text-sm leading-6 text-[#62675E]">
//                     Fill in your details below and choose a convenient
//                     appointment time for your spa or massage treatment in
//                     New Digha.
//                   </p>
//                 </div>

//                 <BookingForm />
//               </div>
//             </FadeIn>

//             {/* ==================== SIDEBAR ==================== */}
//             <aside
//               className="space-y-5"
//               aria-label="Spa booking information and contact details"
//             >
//               {/* ==================== QUICK INFO ==================== */}
//               <FadeIn direction="left">
//                 <div className="relative overflow-hidden rounded-[1.5rem] bg-[#3F4A38] p-7 text-white shadow-[0_12px_35px_rgba(63,74,56,0.14)]">
//                   <div
//                     className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#C6A96B]/10 blur-2xl"
//                     aria-hidden="true"
//                   />

//                   <div className="relative">
//                     <div className="flex items-center gap-3">
//                       <span
//                         className="h-px w-8 bg-[#C6A96B]"
//                         aria-hidden="true"
//                       />

//                       <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D9C7A2]">
//                         Appointment Info
//                       </p>
//                     </div>

//                     <h2 className="mt-3 text-2xl font-semibold">
//                       What to Expect
//                     </h2>

//                     <div className="mt-7 space-y-6">
//                       {/* Easy Booking */}
//                       <FadeIn delay={0.1} direction="left">
//                         <div className="flex gap-4">
//                           <div
//                             className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C6A96B]/30 bg-white/10 text-[#D9C7A2]"
//                             aria-hidden="true"
//                           >
//                             <CalendarCheck size={19} />
//                           </div>

//                           <div>
//                             <h3 className="font-semibold">
//                               Easy Booking
//                             </h3>

//                             <p className="mt-1 text-xs leading-5 text-[#E5E9DE]">
//                               Choose a treatment, date and convenient time
//                               for your spa visit.
//                             </p>
//                           </div>
//                         </div>
//                       </FadeIn>

//                       {/* Flexible Timings */}
//                       <FadeIn delay={0.2} direction="left">
//                         <div className="flex gap-4">
//                           <div
//                             className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C6A96B]/30 bg-white/10 text-[#D9C7A2]"
//                             aria-hidden="true"
//                           >
//                             <Clock size={19} />
//                           </div>

//                           <div>
//                             <h3 className="font-semibold">
//                               Flexible Timings
//                             </h3>

//                             <p className="mt-1 text-xs leading-5 text-[#E5E9DE]">
//                               Appointment availability depends on the
//                               selected date and time.
//                             </p>
//                           </div>
//                         </div>
//                       </FadeIn>

//                       {/* Personal Care */}
//                       <FadeIn delay={0.3} direction="left">
//                         <div className="flex gap-4">
//                           <div
//                             className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C6A96B]/30 bg-white/10 text-[#D9C7A2]"
//                             aria-hidden="true"
//                           >
//                             <ShieldCheck size={19} />
//                           </div>

//                           <div>
//                             <h3 className="font-semibold">
//                               Personal Care
//                             </h3>

//                             <p className="mt-1 text-xs leading-5 text-[#E5E9DE]">
//                               Every treatment is designed around your
//                               comfort and wellness needs.
//                             </p>
//                           </div>
//                         </div>
//                       </FadeIn>
//                     </div>
//                   </div>
//                 </div>
//               </FadeIn>

//               {/* ==================== CONTACT CARD ==================== */}
//               <FadeIn direction="left" delay={0.2}>
//                 <div className="rounded-[1.5rem] border border-white/80 bg-white p-7 shadow-[0_10px_35px_rgba(63,74,56,0.08)]">
//                   <div className="mb-4 flex items-center gap-3">
//                     <span
//                       className="h-px w-8 bg-[#C6A96B]"
//                       aria-hidden="true"
//                     />

//                     <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8D713D]">
//                       Contact Simran DayNight Spa
//                     </p>
//                   </div>

//                   <h3 className="text-2xl font-semibold text-[#252923]">
//                     Need Help?
//                   </h3>

//                   <p className="mt-2 text-sm leading-6 text-[#62675E]">
//                     Have questions about spa or massage treatments in
//                     Digha? Contact our team before booking.
//                   </p>

//                   <div className="mt-6 space-y-4">
//                     {/* Phone */}
//                     <a
//                       href="tel:+919942376468"
//                       aria-label="Call Simran DayNight Spa in Digha"
//                       className="group flex items-center gap-3 text-sm font-medium text-[#62675E] transition hover:text-[#3F4A38]"
//                     >
//                       <span
//                         className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D9C7A2]/50 bg-[#F1EEE3] text-[#8D713D] transition group-hover:bg-[#3F4A38] group-hover:text-white"
//                         aria-hidden="true"
//                       >
//                         <Phone size={18} />
//                       </span>

//                       +91 9942376468
//                     </a>

//                     {/* Location */}
//                     <div className="flex items-center gap-3 text-sm font-medium text-[#62675E]">
//                       <span
//                         className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D9C7A2]/50 bg-[#F1EEE3] text-[#8D713D]"
//                         aria-hidden="true"
//                       >
//                         <MapPin size={18} />
//                       </span>

//                       <span>
//                         New Digha, Digha,
//                         <br />
//                         West Bengal 721428
//                       </span>
//                     </div>
//                   </div>

//                   {/* ==================== CALL & WHATSAPP ==================== */}
//                   <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
//                     {/* Call */}
//                     <a
//                       href="tel:+919942376468"
//                       aria-label="Call Simran DayNight Spa"
//                       className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#3F4A38] px-5 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#30382B] hover:shadow-lg"
//                     >
//                       <Phone size={19} aria-hidden="true" />

//                       Call Now

//                       <ArrowUpRight
//                         size={16}
//                         aria-hidden="true"
//                         className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
//                       />
//                     </a>

//                     {/* WhatsApp */}
//                     <a
//                       href={whatsappUrl}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       aria-label="Chat with Simran DayNight Spa on WhatsApp"
//                       className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#4CAF50] px-5 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#3D9141] hover:shadow-lg"
//                     >
//                       <MessageCircle size={19} aria-hidden="true" />

//                       WhatsApp

//                       <ArrowUpRight
//                         size={16}
//                         aria-hidden="true"
//                         className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
//                       />
//                     </a>
//                   </div>
//                 </div>
//               </FadeIn>
//             </aside>
//           </div>
//         </div>
//       </section>

//       {/* ==================== BOTTOM CTA ==================== */}
//       <section
//         className="bg-[#EFF2E7] pb-20 pt-4 sm:pb-24"
//         aria-labelledby="wellness-cta-heading"
//       >
//         <FadeIn>
//           <div className="mx-auto max-w-5xl px-4 sm:px-6">
//             <div className="relative overflow-hidden rounded-[1.5rem] bg-[#3F4A38] px-6 py-14 text-center shadow-[0_15px_40px_rgba(63,74,56,0.15)] sm:px-10">
//               <div
//                 className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#C6A96B]/15 blur-3xl"
//                 aria-hidden="true"
//               />

//               <div
//                 className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#D9C7A2]/10 blur-3xl"
//                 aria-hidden="true"
//               />

//               <div className="relative">
//                 <div className="mb-5 flex items-center justify-center gap-3">
//                   <span
//                     className="h-px w-10 bg-[#C6A96B]"
//                     aria-hidden="true"
//                   />

//                   <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D9C7A2] sm:text-sm">
//                     Spa & Massage in Digha
//                   </p>

//                   <span
//                     className="h-px w-10 bg-[#C6A96B]"
//                     aria-hidden="true"
//                   />
//                 </div>

//                 <h2
//                   id="wellness-cta-heading"
//                   className="text-3xl font-semibold leading-[1.12] text-[#FFFDF8] sm:text-4xl"
//                 >
//                   Take a Moment for
//                   <span className="mt-2 block font-light italic text-[#D9C7A2]">
//                     Yourself
//                   </span>
//                 </h2>

//                 <div className="mt-6 flex items-center justify-center gap-2">
//                   <span
//                     className="h-1 w-10 rounded-full bg-[#C6A96B]"
//                     aria-hidden="true"
//                   />

//                   <span
//                     className="h-1 w-2 rounded-full bg-[#C6A96B]/60"
//                     aria-hidden="true"
//                   />
//                 </div>

//                 <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#E5E9DE] sm:text-base">
//                   Give yourself time to relax and recharge at Simran
//                   DayNight Spa in New Digha, Digha. Book your spa or
//                   massage appointment today.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </FadeIn>
//       </section>
//     </>
//   );
// };

// export default Booking;







import {
  ArrowUpRight,
  CalendarCheck,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";

import BookingForm from "../../components/booking/BookingForm";

import FadeIn from "../../components/common/FadeIn";
import SEO from "../../components/common/SEO";

const Booking = () => {
  const phoneNumber = "919942376468";

  const whatsappMessage =
    "Hello Simran DayNight Spa, I would like to know more about your spa and massage services.";

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <>
      {/* ==================== SEO ==================== */}
      <SEO
        title="Book Spa & Massage in Digha | Simran Day/Night Spa"
        description="Book a spa and massage appointment at Simran Day/Night Spa in New Digha, Digha, West Bengal. Explore our wellness treatments, select your preferred date and time, and contact our team for appointment confirmation."
        canonical="/booking"
      />

      {/* ==================== HERO ==================== */}
      <section
        className="relative overflow-hidden bg-[#3F4A38] py-20 sm:py-24 lg:py-28"
        aria-labelledby="booking-heading"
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
                Book Your Spa Visit in Digha
              </p>

              <span
                className="h-px w-10 bg-[#C6A96B]"
                aria-hidden="true"
              />
            </div>

            <h1
              id="booking-heading"
              className="text-4xl font-semibold leading-[1.08] tracking-tight text-[#FFFDF8] sm:text-5xl lg:text-6xl"
            >
              Your Time to
              <span className="mt-2 block font-light italic text-[#D9C7A2]">
                Relax Starts Here.
              </span>
            </h1>

            <div className="mt-6 flex items-center justify-center gap-2">
              <span
                className="h-1 w-10 rounded-full bg-[#C6A96B]"
                aria-hidden="true"
              />

              <span
                className="h-1 w-2 rounded-full bg-[#C6A96B]/60"
                aria-hidden="true"
              />
            </div>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[#E5E9DE] sm:text-base">
              Book your preferred spa or massage treatment at{" "}
              <strong className="font-semibold text-white">
                Simran DayNight Spa
              </strong>{" "}
              in New Digha, Digha, West Bengal. Choose your preferred date
              and time, and our team will contact you to confirm your
              appointment.
            </p>
          </div>
        </FadeIn>
      </section>

      {/* ==================== BOOKING SECTION ==================== */}
      <section
        className="bg-[#EFF2E7] py-16 sm:py-20 lg:py-24"
        aria-labelledby="appointment-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_360px] lg:items-start lg:gap-12">
            {/* ==================== FORM ==================== */}
            <FadeIn direction="right">
              <div className="overflow-hidden rounded-[1.5rem] border border-white/80 bg-white p-5 shadow-[0_10px_35px_rgba(63,74,56,0.08)] sm:p-7 lg:p-8">
                <div className="mb-7">
                  <div className="mb-4 flex items-center gap-3">
                    <span
                      className="h-px w-10 bg-[#C6A96B]"
                      aria-hidden="true"
                    />

                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8D713D]">
                      Spa Appointment
                    </p>
                  </div>

                  <h2
                    id="appointment-heading"
                    className="text-2xl font-semibold text-[#252923] sm:text-3xl"
                  >
                    Book Your
                    <span className="ml-2 font-light italic text-[#3F4A38]">
                      Treatment in Digha
                    </span>
                  </h2>

                  <p className="mt-3 text-sm leading-6 text-[#62675E]">
                    Fill in your details below and choose a convenient
                    appointment time for your spa or massage treatment in
                    New Digha.
                  </p>
                </div>

                <BookingForm />
              </div>
            </FadeIn>

            {/* ==================== SIDEBAR ==================== */}
            <aside
              className="space-y-5"
              aria-label="Spa booking information and contact details"
            >
              {/* ==================== QUICK INFO ==================== */}
              <FadeIn direction="left">
                <div className="relative overflow-hidden rounded-[1.5rem] bg-[#3F4A38] p-7 text-white shadow-[0_12px_35px_rgba(63,74,56,0.14)]">
                  <div
                    className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#C6A96B]/10 blur-2xl"
                    aria-hidden="true"
                  />

                  <div className="relative">
                    <div className="flex items-center gap-3">
                      <span
                        className="h-px w-8 bg-[#C6A96B]"
                        aria-hidden="true"
                      />

                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D9C7A2]">
                        Appointment Info
                      </p>
                    </div>

                    <h2 className="mt-3 text-2xl font-semibold">
                      What to Expect
                    </h2>

                    <div className="mt-7 space-y-6">
                      {/* Easy Booking */}
                      <FadeIn delay={0.1} direction="left">
                        <div className="flex gap-4">
                          <div
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C6A96B]/30 bg-white/10 text-[#D9C7A2]"
                            aria-hidden="true"
                          >
                            <CalendarCheck size={19} />
                          </div>

                          <div>
                            <h3 className="font-semibold">
                              Easy Booking
                            </h3>

                            <p className="mt-1 text-xs leading-5 text-[#E5E9DE]">
                              Choose a treatment, date and convenient time
                              for your spa visit.
                            </p>
                          </div>
                        </div>
                      </FadeIn>

                      {/* Flexible Timings */}
                      <FadeIn delay={0.2} direction="left">
                        <div className="flex gap-4">
                          <div
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C6A96B]/30 bg-white/10 text-[#D9C7A2]"
                            aria-hidden="true"
                          >
                            <Clock size={19} />
                          </div>

                          <div>
                            <h3 className="font-semibold">
                              Flexible Timings
                            </h3>

                            <p className="mt-1 text-xs leading-5 text-[#E5E9DE]">
                              Appointment availability depends on the
                              selected date and time.
                            </p>
                          </div>
                        </div>
                      </FadeIn>

                      {/* Personal Care */}
                      <FadeIn delay={0.3} direction="left">
                        <div className="flex gap-4">
                          <div
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#C6A96B]/30 bg-white/10 text-[#D9C7A2]"
                            aria-hidden="true"
                          >
                            <ShieldCheck size={19} />
                          </div>

                          <div>
                            <h3 className="font-semibold">
                              Personal Care
                            </h3>

                            <p className="mt-1 text-xs leading-5 text-[#E5E9DE]">
                              Every treatment is designed around your
                              comfort and wellness needs.
                            </p>
                          </div>
                        </div>
                      </FadeIn>
                    </div>
                  </div>
                </div>
              </FadeIn>

              {/* ==================== CONTACT CARD ==================== */}
              <FadeIn direction="left" delay={0.2}>
                <div className="rounded-[1.5rem] border border-white/80 bg-white p-7 shadow-[0_10px_35px_rgba(63,74,56,0.08)]">
                  <div className="mb-4 flex items-center gap-3">
                    <span
                      className="h-px w-8 bg-[#C6A96B]"
                      aria-hidden="true"
                    />

                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8D713D]">
                      Contact Simran DayNight Spa
                    </p>
                  </div>

                  <h3 className="text-2xl font-semibold text-[#252923]">
                    Need Help?
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#62675E]">
                    Have questions about spa or massage treatments in
                    Digha? Contact our team before booking.
                  </p>

                  <div className="mt-6 space-y-4">
                    {/* Phone */}
                    <a
                      href="tel:+919942376468"
                      aria-label="Call Simran DayNight Spa in Digha"
                      className="group flex items-center gap-3 text-sm font-medium text-[#62675E] transition hover:text-[#3F4A38]"
                    >
                      <span
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D9C7A2]/50 bg-[#F1EEE3] text-[#8D713D] transition group-hover:bg-[#3F4A38] group-hover:text-white"
                        aria-hidden="true"
                      >
                        <Phone size={18} />
                      </span>

                      +91 9942376468
                    </a>

                    {/* Location */}
                    <div className="flex items-center gap-3 text-sm font-medium text-[#62675E]">
                      <span
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D9C7A2]/50 bg-[#F1EEE3] text-[#8D713D]"
                        aria-hidden="true"
                      >
                        <MapPin size={18} />
                      </span>

                      <span>
                        New Digha, Digha,
                        <br />
                        West Bengal 721428
                      </span>
                    </div>
                  </div>

                  {/* ==================== CALL & WHATSAPP ==================== */}
                  <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                    {/* Call */}
                    <a
                      href="tel:+919942376468"
                      aria-label="Call Simran DayNight Spa"
                      className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#3F4A38] px-5 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#30382B] hover:shadow-lg"
                    >
                      <Phone size={19} aria-hidden="true" />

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
                      <MessageCircle size={19} aria-hidden="true" />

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
            </aside>
          </div>
        </div>
      </section>

      {/* ==================== BOTTOM CTA ==================== */}
      <section
        className="bg-[#EFF2E7] pb-20 pt-4 sm:pb-24"
        aria-labelledby="wellness-cta-heading"
      >
        <FadeIn>
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="relative overflow-hidden rounded-[1.5rem] bg-[#3F4A38] px-6 py-14 text-center shadow-[0_15px_40px_rgba(63,74,56,0.15)] sm:px-10">
              <div
                className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#C6A96B]/15 blur-3xl"
                aria-hidden="true"
              />

              <div
                className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#D9C7A2]/10 blur-3xl"
                aria-hidden="true"
              />

              <div className="relative">
                <div className="mb-5 flex items-center justify-center gap-3">
                  <span
                    className="h-px w-10 bg-[#C6A96B]"
                    aria-hidden="true"
                  />

                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D9C7A2] sm:text-sm">
                    Spa & Massage in Digha
                  </p>

                  <span
                    className="h-px w-10 bg-[#C6A96B]"
                    aria-hidden="true"
                  />
                </div>

                <h2
                  id="wellness-cta-heading"
                  className="text-3xl font-semibold leading-[1.12] text-[#FFFDF8] sm:text-4xl"
                >
                  Take a Moment for
                  <span className="mt-2 block font-light italic text-[#D9C7A2]">
                    Yourself
                  </span>
                </h2>

                <div className="mt-6 flex items-center justify-center gap-2">
                  <span
                    className="h-1 w-10 rounded-full bg-[#C6A96B]"
                    aria-hidden="true"
                  />

                  <span
                    className="h-1 w-2 rounded-full bg-[#C6A96B]/60"
                    aria-hidden="true"
                  />
                </div>

                <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#E5E9DE] sm:text-base">
                  Give yourself time to relax and recharge at Simran
                  DayNight Spa in New Digha, Digha. Book your spa or
                  massage appointment today.
                </p>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>
    </>
  );
};

export default Booking;
