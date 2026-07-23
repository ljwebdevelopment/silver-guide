export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: 1 | 2 | 3 | 4 | 5;
  quote: string;
  product: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "James Whitfield",
    location: "Austin, TX",
    rating: 5,
    quote:
      "I've bought watches from three different brands over the years and this is the first one that actually feels like it costs more than it does. Clean, no logos screaming at you, just solid design.",
    product: "Meridian Chronograph",
  },
  {
    id: "t2",
    name: "Marcus Ade",
    location: "Chicago, IL",
    rating: 5,
    quote:
      "The wallet alone converted me. Ordered the belt to match a week later. Everything shows up exactly as photographed, which honestly isn't a given anymore.",
    product: "Bifold Wallet",
  },
  {
    id: "t3",
    name: "Daniel Cho",
    location: "Seattle, WA",
    rating: 5,
    quote:
      "Got the Essentials gift set for my dad's birthday. He wears the watch every single day now. Packaging alone made it feel like a real gift, not something thrown in a poly mailer.",
    product: "Essentials Gift Set",
  },
  {
    id: "t4",
    name: "Ryan Alvarez",
    location: "Denver, CO",
    rating: 4,
    quote:
      "Shipping took about ten days which was longer than I expected but customer support kept me updated the whole way. The sunglasses were worth the wait.",
    product: "Aviator Polarized",
  },
  {
    id: "t5",
    name: "Elijah Brooks",
    location: "Charlotte, NC",
    rating: 5,
    quote:
      "Understated is the right word. Nothing about it looks cheap or try-hard. It just looks like something you'd pay a lot more for.",
    product: "Cuban Link Bracelet",
  },
];
