// script.js for Knighteric Fitness
//
// // Set current year in footer
// document.addEventListener("DOMContentLoaded", () => {
//   const yearSpan = document.getElementById("year");
//     if (yearSpan) {
//         yearSpan.textContent = new Date().getFullYear();
//           }
//           });
//
//           // Mobile menu toggle
//           const toggle = document.querySelector(".menu-toggle");
//           const nav = document.querySelector(".nav");
//
//           if (toggle && nav) {
//             toggle.addEventListener("click", () => {
//                 nav.classList.toggle("open");
//                     toggle.classList.toggle("open");
//                       });
//                       }
//
//                       // Smooth scroll for all anchor links
//                       const links = document.querySelectorAll("a[href^='#']");
//                       links.forEach(link => {
//                         link.addEventListener("click", function (e) {
//                             e.preventDefault();
//                                 const targetId = this.getAttribute("href").substring(1);
//                                     const target = document.getElementById(targetId);
//                                         if (target) {
//                                               target.scrollIntoView({ behavior: "smooth" });
//                                                   }
//                                                       // Close mobile nav after click
//                                                           nav.classList.remove("open");
//                                                               toggle.classList.remove("open");
//                                                                 });
//                                                                 });
//
//                                                                 // Contact form submission feedback
//                                                                 const form = document.querySelector(".contact-form");
//                                                                 if (form) {
//                                                                   form.addEventListener("submit", function (e) {
//                                                                       e.preventDefault(); // prevent actual submission for prototype
//                                                                           const name = form.querySelector("input[name='name']").value;
//                                                                               const email = form.querySelector("input[name='email']").value;
//                                                                                   const message = form.querySelector("textarea[name='message']").value;
//
//                                                                                       if (name && email && message) {
//                                                                                             alert(`Thank you, ${name}! We will contact you at ${email}.`);
//                                                                                                   form.reset();
//                                                                                                       } else {
//                                                                                                             alert("Please fill out all fields before submitting.");
//                                                                                                                 }
//                                                                                                                   });
//                                                                                                                   }
//
