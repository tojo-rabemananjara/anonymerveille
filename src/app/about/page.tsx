import React from "react";

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-playfair font-bold text-center text-gray-900 mb-6">
        About Anonymerveille
      </h1>
      <p className="text-lg text-gray-600 font-inter text-center mb-10">
        Beautiful things don't ask for attention. At Anonymerveille, we believe
        in timeless elegance, individuality, and empowering confidence through
        fashion.
      </p>
      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-playfair font-semibold text-gray-900 mb-2">
            Our Story
          </h2>
          <p className="text-gray-700 font-inter">
            Founded in New York, Anonymerveille was born from a passion for
            celebrating the unique beauty in every woman. Our collections are
            curated to inspire confidence and self-expression, blending modern
            trends with classic sophistication.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-playfair font-semibold text-gray-900 mb-2">
            Our Mission
          </h2>
          <p className="text-gray-700 font-inter">
            To empower women to embrace their individuality and express their
            style without compromise. We are committed to quality,
            sustainability, and ethical craftsmanship in every piece we offer.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-playfair font-semibold text-gray-900 mb-2">
            Our Values
          </h2>
          <ul className="list-disc pl-6 text-gray-700 font-inter">
            <li>Timeless Elegance</li>
            <li>Empowerment & Confidence</li>
            <li>Inclusivity & Diversity</li>
            <li>Sustainability & Ethics</li>
            <li>Customer-Centric Service</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
