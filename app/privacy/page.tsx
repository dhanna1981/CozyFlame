export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Privacy Policy</h1>
        <p className="text-sm text-gray-500 mb-8">Last Updated: October 22, 2025</p>

        <div className="space-y-6 text-gray-700">
          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-3">1. Information We Collect</h2>
            <p className="mb-2">
              We collect information that you provide directly to us, including:
            </p>
            <ul className="list-disc ml-6 space-y-1">
              <li>Name, email address, shipping address, and phone number</li>
              <li>Payment information (processed securely through Stripe)</li>
              <li>Order history and purchase information</li>
              <li>Customer service communications</li>
              <li>Newsletter subscription preferences</li>
            </ul>
            <p className="mt-3">
              We also automatically collect certain information when you visit our website:
            </p>
            <ul className="list-disc ml-6 space-y-1">
              <li>Device information (browser type, operating system)</li>
              <li>IP address and location data</li>
              <li>Pages viewed and time spent on our site</li>
              <li>Referring website or source</li>
              <li>Cookies and similar tracking technologies</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-3">2. How We Use Your Information</h2>
            <p className="mb-2">We use the information we collect to:</p>
            <ul className="list-disc ml-6 space-y-1">
              <li>Process and fulfill your orders</li>
              <li>Send order confirmations and shipping updates</li>
              <li>Respond to customer service inquiries</li>
              <li>Send promotional emails and newsletters (with your consent)</li>
              <li>Send abandoned cart recovery emails</li>
              <li>Improve our website and product offerings</li>
              <li>Detect and prevent fraud</li>
              <li>Analyze website traffic and user behavior</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-3">3. Information Sharing</h2>
            <p>
              We do not sell or rent your personal information to third parties. We may share your information with:
            </p>
            <ul className="list-disc ml-6 space-y-1 mt-2">
              <li><strong>Service Providers:</strong> Companies that help us process payments (Stripe), ship products, send emails, and analyze data</li>
              <li><strong>Shipping Partners:</strong> To deliver your orders</li>
              <li><strong>Analytics Partners:</strong> Google Analytics and Meta Pixel to understand website usage</li>
              <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-3">4. Cookies and Tracking Technologies</h2>
            <p>
              We use cookies and similar technologies to enhance your browsing experience, analyze website traffic, and deliver 
              personalized content and advertisements.
            </p>
            <p className="mt-2">
              You can control cookies through your browser settings. However, disabling cookies may limit your ability to use 
              certain features of our website.
            </p>
            <p className="mt-2">
              We use the following types of cookies:
            </p>
            <ul className="list-disc ml-6 space-y-1 mt-2">
              <li><strong>Essential Cookies:</strong> Required for website functionality (shopping cart, checkout)</li>
              <li><strong>Analytics Cookies:</strong> Google Analytics to understand how visitors use our site</li>
              <li><strong>Marketing Cookies:</strong> Meta Pixel for targeted advertising and retargeting</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-3">5. Email Communications</h2>
            <p>
              When you provide your email address, we may send you:
            </p>
            <ul className="list-disc ml-6 space-y-1 mt-2">
              <li>Order confirmations and shipping notifications</li>
              <li>Promotional emails about new products and special offers</li>
              <li>Abandoned cart reminders</li>
              <li>Post-purchase follow-ups and review requests</li>
            </ul>
            <p className="mt-3">
              You can unsubscribe from promotional emails at any time by clicking the "unsubscribe" link in any email. 
              Transactional emails (order confirmations, shipping updates) cannot be unsubscribed from as they are essential 
              to your purchase.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-3">6. Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect your personal information from unauthorized 
              access, disclosure, alteration, or destruction. This includes:
            </p>
            <ul className="list-disc ml-6 space-y-1 mt-2">
              <li>Secure SSL encryption for all data transmission</li>
              <li>PCI-compliant payment processing through Stripe</li>
              <li>Regular security audits and updates</li>
              <li>Restricted access to personal information</li>
            </ul>
            <p className="mt-3">
              However, no method of transmission over the internet is 100% secure. We cannot guarantee absolute security of your information.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-3">7. Your Rights and Choices</h2>
            <p>You have the right to:</p>
            <ul className="list-disc ml-6 space-y-1 mt-2">
              <li>Access the personal information we hold about you</li>
              <li>Request correction of inaccurate information</li>
              <li>Request deletion of your personal information</li>
              <li>Opt-out of promotional emails</li>
              <li>Disable cookies through your browser settings</li>
            </ul>
            <p className="mt-3">
              To exercise these rights, please contact us at privacy@cozyflame.com.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-3">8. Children's Privacy</h2>
            <p>
              Our website is not intended for children under 13 years of age. We do not knowingly collect personal information 
              from children under 13. If you believe we have collected information from a child under 13, please contact us 
              immediately.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-3">9. Data Retention</h2>
            <p>
              We retain your personal information for as long as necessary to fulfill the purposes outlined in this Privacy Policy, 
              unless a longer retention period is required by law. Order information is typically retained for 7 years for tax and 
              accounting purposes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-3">10. International Users</h2>
            <p>
              Our website is operated in the United States. If you are located outside the United States, please be aware that 
              information we collect will be transferred to and processed in the United States. By using our services, you consent 
              to this transfer.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-3">11. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated "Last Updated" 
              date. We encourage you to review this policy periodically.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-gray-900 mb-3">12. Contact Us</h2>
            <p>
              If you have questions or concerns about this Privacy Policy, please contact us:
            </p>
            <p className="mt-2">
              Email: privacy@cozyflame.com<br />
              Phone: 1-800-COZY-FLAME<br />
              Mail: CozyFlame, 123 Wellness Way, Suite 100, San Francisco, CA 94102
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
