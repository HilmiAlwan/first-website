import React from 'react';

function TestimonialSection() {
  const testimonials = [
    {
      name: 'Citra Widya',
      title: 'Marketing Manager, TechCorp',
      quote: 'Arie mampu memahami kebutuhan tim kami dengan cepat dan memberikan solusi yang sangat user-friendly. Komunikatif dan deliver on time.',
      avatar: 'https://placehold.co/60x60/E0F2FE/3B82F6?text=CW',
    },
    {
      name: 'Marvin Putra',
      title: 'CEO, InnovateX',
      quote: 'Detail dan keterampilannya luar biasa. Arie selalu terbuka untuk feedback dan menghasilkan produk berkualitas tinggi.',
      avatar: 'https://placehold.co/60x60/E0F2FE/3B82F6?text=MP',
    },
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Client Testimonials
        </h2>
        <p className="text-gray-600 mb-12">
          What do those who have worked with me say.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg p-8 text-left border border-gray-200"
            >
              <div className="flex items-center mb-4">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full mr-4 object-cover"
                />
                <div>
                  <h3 className="text-lg font-bold text-gray-800">
                    {testimonial.name}
                  </h3>
                  <p className="text-gray-500 text-sm">
                    {testimonial.title}
                  </p>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed italic">
                "{testimonial.quote}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TestimonialSection;
