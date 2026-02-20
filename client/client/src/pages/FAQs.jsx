import React from 'react';

const FAQs = () => {
  return (
    <div className="py-10 px-4 md:px-20">
      {/* Static FAQ markup is fine here; move to CMS/config once content grows or needs localization. */}
      <h1 className="text-2xl font-bold mb-6">Frequently Asked Questions</h1>
      <div className="space-y-4">
        <div>
          <h3 className="font-semibold">1. How do I place an order?</h3>
          <p>
            Browse products by category, add items to your cart, and proceed to checkout. You can pay using Stripe or choose Cash on Delivery.
          </p>
        </div>

        <div>
          <h3 className="font-semibold">2. Do I need to create an account to order?</h3>
          <p>
            Yes, you need to register or log in to place an order and track your previous purchases.
          </p>
        </div>

        <div>
          <h3 className="font-semibold">3. How can I track my order status?</h3>
          <p>
            You can check your order status by visiting the "My Orders" section in your account. Admin updates the status manually as "Processing" or "Delivered".
          </p>
        </div>

        <div>
          <h3 className="font-semibold">4. What payment methods are accepted?</h3>
          <p>
            We support secure online payments through Stripe as well as Cash on Delivery.
          </p>
        </div>

        <div>
          <h3 className="font-semibold">5. Are all products organic?</h3>
          <p>
            Yes, most of our products are sourced from local farmers and are either organic or naturally grown. Packaged snacks and beverages may include standard preservatives.
          </p>
        </div>

        <div>
          <h3 className="font-semibold">6. Can I return or cancel my order?</h3>
          <p>
            Orders can't be canceled once placed. Returns are only accepted for damaged or incorrect items. Please contact us immediately after delivery in such cases.
          </p>
        </div>
      </div>
    </div>
  );
};

export default FAQs;
