import React from 'react';
const About = () => {
    return (
        <div className="py-6 px-4 max-w-4xl mx-auto">
            {/* Long-form brand content stays in semantic sections for better scan/read accessibility. */}
            {/* Hero Section */}
            <div className="mt-[-10px] mb-12 text-center">
                <h2 className="text-2xl font-semibold mb-4 text-green-600">Welcome to FarmGrocery</h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                    Your trusted partner for fresh, organic, and locally sourced groceries delivered right to your doorstep.
                </p>
            </div>

            {/* Our Story Section */}
            <div className="mb-12">
                <h3 className="text-xl font-semibold mb-4">Our Story</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                    Founded with a passion for sustainable living and healthy eating, FarmGrocery was born from the idea that everyone deserves access to fresh, high-quality groceries without compromising on convenience or environmental responsibility.
                </p>
                <p className="text-gray-700 leading-relaxed">
                    We partner directly with local farmers and organic producers to bring you the freshest produce while supporting sustainable farming practices and reducing our carbon footprint.
                </p>
            </div>

            {/* Our Mission Section */}
            <div className="mb-12">
                <h3 className="text-xl font-semibold mb-4">Our Mission</h3>
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-green-50 p-6 rounded-lg">
                        <h4 className="font-semibold text-green-700 mb-2">🌱 Sustainability</h4>
                        <p className="text-gray-700 text-sm">
                            Promoting eco-friendly practices and supporting local farmers to create a sustainable food ecosystem.
                        </p>
                    </div>
                    <div className="bg-green-50 p-6 rounded-lg">
                        <h4 className="font-semibold text-green-700 mb-2">🥬 Quality</h4>
                        <p className="text-gray-700 text-sm">
                            Ensuring every product meets our high standards for freshness, taste, and nutritional value.
                        </p>
                    </div>
                    <div className="bg-green-50 p-6 rounded-lg">
                        <h4 className="font-semibold text-green-700 mb-2">🚚 Convenience</h4>
                        <p className="text-gray-700 text-sm">
                            Making healthy eating accessible with fast, reliable delivery and user-friendly shopping experience.
                        </p>
                    </div>
                    <div className="bg-green-50 p-6 rounded-lg">
                        <h4 className="font-semibold text-green-700 mb-2">🤝 Community</h4>
                        <p className="text-gray-700 text-sm">
                            Building strong relationships with customers, farmers, and local communities we serve.
                        </p>
                    </div>
                </div>
            </div>

            {/* Why Choose Us Section */}
            <div className="mb-12">
                <h3 className="text-xl font-semibold mb-6">Why Choose FarmGrocery?</h3>
                <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                        <span className="text-green-600 font-bold">✓</span>
                        <div>
                            <h4 className="font-semibold">Farm-Fresh Produce</h4>
                            <p className="text-gray-700 text-sm">Direct sourcing from local farms ensures maximum freshness and flavor.</p>
                        </div>
                    </div>
                    <div className="flex items-start space-x-3">
                        <span className="text-green-600 font-bold">✓</span>
                        <div>
                            <h4 className="font-semibold">Organic & Natural</h4>
                            <p className="text-gray-700 text-sm">Wide selection of certified organic and naturally grown products.</p>
                        </div>
                    </div>
                    <div className="flex items-start space-x-3">
                        <span className="text-green-600 font-bold">✓</span>
                        <div>
                            <h4 className="font-semibold">Fast & Local Delivery</h4>
                            <p className="text-gray-700 text-sm">
                                Our delivery service is fast and reliable—typically within the same day in urban areas and by the next day in nearby rural regions where service is available. Thanks to local sourcing, your groceries reach you quicker and fresher.
                            </p>
                        </div>
                    </div>
                    <div className="flex items-start space-x-3">
                        <span className="text-green-600 font-bold">✓</span>
                        <div>
                            <h4 className="font-semibold">Competitive Prices</h4>
                            <p className="text-gray-700 text-sm">Fair pricing that supports farmers while keeping groceries affordable.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Team Section */}
            <div className="mb-12">
                <h3 className="text-xl font-semibold mb-6 text-center">Our Commitment</h3>
                <div className="bg-gray-50 p-6 rounded-lg text-center">
                    <p className="text-gray-700 leading-relaxed">
                        At FarmGrocery, we're more than just a grocery delivery service. We're committed to transforming how people think about food shopping by making healthy, sustainable choices the easy choice. Every order you place supports local agriculture and contributes to a healthier planet.
                    </p>
                </div>
            </div>

            {/* Contact CTA */}
            <div className="text-center">
                <h3 className="text-xl font-semibold mb-4">Get in Touch</h3>
                <p className="text-gray-700 mb-6">
                    Have questions or suggestions? We'd love to hear from you!
                </p>
                <a
                    href="/contact"
                    className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors inline-block"
                >
                    Contact Us
                </a>
            </div>
        </div>
    );
};

export default About;
