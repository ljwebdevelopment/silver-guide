export interface Faq {
  question: string;
  answer: string;
}

export const generalFaqs: Faq[] = [
  {
    question: "How long does shipping take?",
    answer:
      "Standard shipping is 7–14 business days after a 1–3 day processing window. Expedited options are available at checkout for most destinations. You'll receive tracking the moment your order ships.",
  },
  {
    question: "Do you ship internationally?",
    answer:
      "Yes, we ship to most countries worldwide. Shipping costs and delivery windows vary by destination and are calculated at checkout before you pay.",
  },
  {
    question: "What is your return policy?",
    answer:
      "We offer a 30-day return window from the date of delivery. Items must be unworn and in their original packaging. See our Refund Policy for full details.",
  },
  {
    question: "How do I track my order?",
    answer:
      "Once your order ships, you'll receive a tracking link by email. You can also view live tracking anytime from your Account under Order History.",
  },
  {
    question: "Are your materials genuine?",
    answer:
      "Yes. Every product page lists the exact materials used — full-grain leather, 316L stainless steel, titanium, tungsten, and sterling silver, depending on the piece. We don't use the word 'genuine' loosely.",
  },
  {
    question: "Do you offer a warranty?",
    answer:
      "Every purchase includes a 12-month warranty against manufacturing defects. If something isn't right, reach out and we'll make it right.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit cards, Apple Pay, Google Pay, and PayPal. All transactions are encrypted and processed securely through Stripe.",
  },
  {
    question: "Can I change or cancel my order?",
    answer:
      "Orders can be modified or canceled within a few hours of purchase, before they enter processing. Contact us as soon as possible and we'll do what we can.",
  },
];
