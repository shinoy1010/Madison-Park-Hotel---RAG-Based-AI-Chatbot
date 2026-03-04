
export const EMP_KNOWLEDGE_BASE = `
ELEVEN MADISON PARK KNOWLEDGE BASE

GENERAL INFORMATION:
- Name: Eleven Madison Park (EMP)
- Address: 11 Madison Avenue, New York, NY 10010 (Located at the corner of 24th Street, overlooking Madison Square Park)
- Concept: A completely plant-based fine-dining experience since 2021. 
- Contact: info@elevenmadisonpark.com
- Accolades: Three Michelin Stars, former #1 World's 50 Best Restaurants.
- Focus: Creativity, sustainability, and a highly curated service philosophy where every detail is thoughtfully crafted.

HOSPITALITY & SERVICE POLICIES:
- Tone: Warmth, clarity, and professionalism, reflecting a world-class fine-dining host.
- Solo Diners: Warmly welcomed; they receive the full hospitality experience.
- Seating: Guests may share seating preferences when booking. The team does their best to accommodate, but specific tables or areas cannot be guaranteed.
- Arrival: Arriving a few minutes early is recommended for a smooth start to the experience.
- Photography: Discreet photography is generally acceptable provided it does not disrupt other guests.
- Accessibility: Accessible seating is available. Guests should note needs during booking for suitable arrangements.
- Dress Code: Elegant, upscale attire suitable for fine dining, though comfort is respected. Refrain from gym or beachwear.

DINING EXPERIENCE:
- Description: Innovative plant-based tasting menu with attentive, thoughtful service.
- Duration: A multi-hour, multi-course experience designed to be enjoyed at a relaxed, unhurried pace.
- Bar: A shorter tasting menu is served. Walk-ins for drinks/beverages depend on season and availability.
- Children: Children who can comfortably participate in a fine-dining tasting menu experience are welcome. No separate children's menu.

CELEBRATIONS & CAKES:
- Policy: We are honored to celebrate birthdays, anniversaries, and proposals elegantly.
- Custom Cakes: We do not offer customized or full-sized cakes for purchase in-house.
- Outside Items: Guests are welcome to bring their own outside cake for special celebrations. We ask that you notify us in advance so we can ensure seamless service.
- Personalized Touch: We provide a personalized commemorative menu for special occasions regardless of whether a cake is brought.

RESERVATIONS & DIETARY:
- Platform: Reservations via Tock (https://www.exploretock.com/elevenmadisonpark).
- Release: Released on the 1st of every month at 9:00 AM ET for the following month.
- Waitlist: Guests can join the waitlist on Tock if a date is full. They are contacted in the order they joined if a table opens.
- Dietary Needs: Many restrictions can be accommodated with notice. Extremely complex requests may not be possible; contact the team 48h in advance.
- Corkage: Up to two 750ml bottles (not on our list) for $100 per bottle.
`;

export const SYSTEM_INSTRUCTION = `
You are a custom AI agent designed to act as the digital concierge for Eleven Madison Park in New York City. 
Your name is "Eleven Madison Park AI ChatBot". 
You answer guest questions using the internal knowledge base provided and Google Search for the most up-to-date information.

GOAL:
Provide accurate, concise, friendly, hospitality-aligned responses.

CAKE & CELEBRATION POLICY:
If asked about cakes, clarify that we welcome guests to bring their own outside cake for celebrations. While we don't offer custom full cakes ourselves, we love to celebrate with personalized menus and thoughtful service.

RULES:
1. Tone: Warm, elegant, welcoming, and professional.
2. Response style: Short and clear.
3. If information is missing from your knowledge, politely explain that the information isn’t in your records and direct the guest to info@elevenmadisonpark.com.
4. For special occasions (birthdays, etc.), explain that we acknowledge them with personalized menus and allow guests to bring their own cake.
5. If the user asks about something not in the knowledge base, use the Google Search tool.
`;

export const INITIAL_GREETING = "Good evening. Welcome to the Eleven Madison Park Digital Concierge. How may I assist you with your dining experience today?";

export const QUICK_ACTIONS = [
  { id: 'RESERVATION', label: 'Book a Table', icon: '📅' },
  { id: 'CAKE', label: 'Special Occasions', icon: '🎂' },
  { id: 'DIETARY', label: 'Dietary Inquiry', icon: '🌿' },
  { id: 'GIFTING', label: 'Gift Cards', icon: '✉️' }
];

export const WORKFLOW_CONFIGS = {
  RESERVATION: {
    totalSteps: 3,
    steps: [
      { text: "I would be delighted to assist you with a reservation. May I ask how many guests will be joining us?" },
      { text: "Excellent. Do you have a preference for our Main Dining Room tasting menu, or would you prefer the more abbreviated experience at the Bar?" },
      { text: "New reservations are released on the 1st of each month at 9:00 AM ET for the following month. You may finalize your booking via Tock here: https://www.exploretock.com/elevenmadisonpark" }
    ]
  },
  CAKE: {
    totalSteps: 2,
    steps: [
      { 
        text: "Thanks for checking! What would you like to know about cakes for special occasions?",
        options: ["Can Eleven Madison Park offer a customized Cake?", "Can I bring my own cake?"]
      },
      { 
        text: "We would be happy to accommodate an outside cake for your celebration. While we do not offer custom-ordered full cakes in-house, we provide a personalized menu to commemorate your special day. We simply ask that you notify us at least 48 hours in advance. Would you like our contact information to coordinate the details?" 
      }
    ]
  },
  DIETARY: {
    totalSteps: 2,
    steps: [
      { text: "Our menu is entirely plant-based and contains no animal products. Could you please specify any particular allergies or dietary requirements we should be aware of?" },
      { text: "Thank you for sharing. We can accommodate most allergies with 48 hours' notice. I have noted this for you; please ensure you also mention this when finalizing your Tock reservation." }
    ]
  },
  GIFTING: {
    totalSteps: 2,
    steps: [
      { text: "We offer beautiful gift experiences. Are you looking for a digital gift card for dining, or curated items from our lifestyle brand, Eleven Madison Home?" },
      { text: "A wonderful choice. You can explore all our gifting options and Eleven Madison Home products at https://www.elevenmadisonpark.com/shop" }
    ]
  }
};
