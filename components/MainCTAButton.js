"use client";

export default function MainCTAButton() {
  return (
    <a
      href="tel:+971563614561"
      className="inline-block bg-red-600 hover:bg-red-700 text-white text-2xl font-bold py-4 px-8 rounded-full shadow-lg transform hover:scale-105 transition duration-300"
      onClick={() => sendGTMEvent({ event: "buttonClicked", value: "xyz" })}
    >
      📞 CALL NOW: +971 56 361 4561
    </a>
  );
}
