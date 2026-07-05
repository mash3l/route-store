export default function About() {
  return (
    <div className="mt-24 container mx-auto px-4 pb-16 min-h-screen max-w-3xl">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">About Us</h1>
      <p className="text-gray-600 leading-relaxed mb-4">
        FreshCart is an online store built for everyday shopping. We bring
        together fashion, electronics, and home essentials in one simple
        place, so you can shop without the hassle.
      </p>
      <p className="text-gray-600 leading-relaxed mb-4">
        We ship across Egypt with Cash on Delivery, fast shipping, and easy
        returns — because a good store should be easy to trust.
      </p>
      <p className="text-gray-600 leading-relaxed">
        Have a question? Visit our <a href="/contact" className="text-orange-600 font-semibold">Contact page</a> and we'll get back to you.
      </p>
    </div>
  );
}
