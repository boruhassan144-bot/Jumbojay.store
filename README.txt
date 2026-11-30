JumboJay Store - real-launch preparation packages

CONTENTS
- index.html: customer storefront with product browsing, cart, Kenya-wide checkout, M-Pesa manual verification and Cash on Delivery.
- admin.html: product management and local order review, delivery quotation, customer-approval tracking and payment status controls.

IMPORTANT LIMITATIONS
This is a front-end prototype for testing the workflow. It uses browser localStorage. The storefront and admin can share data only when both files are deployed on the SAME origin (same domain) and opened in the same browser profile. It is not a cloud database, does not sync across devices, and is not secured with administrator login. Do not use it for live customer personal data or rely on it as a production order system.

BEFORE PUBLIC LAUNCH
1. Back up your existing Netlify/GitHub website.
2. Merge index.html and admin.html into the existing site root; do not overwrite other assets or configuration.
3. Replace sample catalogue items with genuine products and accurate prices/stock.
4. Implement Firebase Authentication, Firestore, secure rules, server-side validation and protected admin access.
5. Add reliable order notifications and an audited delivery-approval workflow.
6. For M-Pesa, verify payments independently. Never treat a customer-entered transaction code or screenshot as proof of payment. For automated STK Push, use an approved Daraja integration with secrets kept server-side.
7. Test on a staging URL with dummy data before production.

DELIVERY FLOW
Customer submits product order with county/town/address and selects M-Pesa or COD. Delivery fee is quoted after order submission. Customer must approve the delivery fee and final total before payment/dispatch. Admin manually records payment verification.

These packages do not connect to Firebase automatically and have not been deployed to your live site.
