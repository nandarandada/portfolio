"""English reproduction of the research board (pesquisa.pdf): text only, translated."""
import html

E = html.escape

factors = [
    ("Price", "Direct sales at competitive prices, and different prices available on platforms such as Booking.com and Decolar."),
    ("Promotions and loyalty programmes", "Direct sales at competitive prices, and different prices available on platforms such as Booking.com and Decolar."),
    ("Location", "Close to sights and beaches. Easy access to transport."),
    ("Rooms", "Room comfort: bed size, clean bathrooms and the room's structure."),
    ("Facilities", "Services available at the hotel: pool, gym, sauna, spa, restaurants, horse and bicycle hire. How far the hotel can provide leisure within itself."),
    ("Innovative extras", "Features that don't necessarily benefit guests directly but are part of the hotel's positioning: tablets at the entrance, ecological equipment."),
    ("Brand positioning", "How well known the hotel is, and what for, influences the decision because it is the theme the guest is looking for: family resort, perfect for couples, simple and well located, perfect to relax."),
    ("Others' opinions", "Opinions, testimonials and ratings inside and, above all, outside the hotel's own platforms help guests trust what it sells."),
    ("Flexible policies", "The possibility of cancelling or rebooking."),
    ("Cleanliness", "Cleaning policy, frequency and special care. The general cleanliness of the rooms."),
]

studies = [
    ("Study 1 · 2012", "CABI, Leisure Tourism", ["Location", "Price", "Others' opinions", "Brand positioning", "Promotions and loyalty programmes"],
     ["Location is still the main factor in choosing a hotel, especially for leisure guests and older, higher-income travellers.", "Price and past experience come next; past experience has grown in importance.", "Smaller shares go to a friend's recommendation, the brand's reputation, promotions, loyalty programmes and online reviews."]),
    ("Study 2 · 2012", "Academic paper (Hippocampus)", ["Location", "Others' opinions", "Price", "Promotions and loyalty programmes", "Facilities"],
     ["Location 31.5% of respondents.", "Recommendation from an acquaintance or travel agency 28.8%.", "Price 25.3%.", "Promotion 22%.", "Facilities 15.9%."]),
    ("Study 3 · 2018", "Hospedin blog", ["Rooms", "Facilities", "Price", "Others' opinions", "Location"],
     ["Booking.com: 59% of Brazilian travellers choose stays that are “instagrammable”.", "Younger generations prefer booking on third-party sites, where they can compare prices and other information.", "Toluna: for 33% of travellers, location and view were the most memorable part of a stay, more than any amenity."]),
    ("Study 4 · 2020", "SiteMinder", ["Flexible policies", "Cleanliness", "Facilities", "Location"],
     ["Many guests will hesitate to book far ahead and may have to cancel at short notice; relaxed cancellation fees are widespread.", "Crowding must be avoided, and cleaning intensified in high-touch areas.", "After months indoors, travellers crave new experiences: a time to build packages with local companies.", "Guests will check that reliable health services are close by."]),
]

profiles = [
    ("Families with small children", True, "Parents research carefully, including the amenities that can make daily life easier in another city.",
     [("Offer a baby car seat, a pushchair and a cot.", ["List the availability of baby amenities among the hotel's highlights."]),
      ("If there is a pool, install protection too.", ["Allow adding this caption to the room photos."]),
      ("Tell families about the attractions that may interest them and how close they are.", ["Allow special highlighting for hotels whose target audience is related."]),
      ("Offer extra services, such as grocery shopping and a chef.", ["Suggest these to hotels as extras or experiences, focused on the audience."])]),
    ("Business travellers", False, "It is increasingly common for people travelling on business to be interested in rental-style stays.", []),
    ("Backpackers", False, "They look for rental properties with good value for money.", []),
    ("Large groups", True, "Space is decisive. People want the experience of a more private and economical place.",
     [("Say how many people the property accommodates.", ["Make it clear and prominent in each room."]),
      ("Make sure there are enough beds.", ["Should we consider a selectable bed arrangement (as Booking.com does)?"]),
      ("Give parking information: how many spaces, and whether there is private parking nearby.", ["Allow requesting a parking space (as Booking.com does)? Make parking information clear in the hotel's details."])]),
    ("Couples", True, "A private, comfortable, clean and safe place: a chance to leave the routine while keeping the comfort of a home. Couples often travel to celebrate something, an anniversary or a honeymoon.",
     [("Prepare a romantic welcome (sparkling wine and strawberries, for example).", ["Make these special touches clear in the hotel's details and suggest some extras and experiences."])]),
    ("Travellers with pets", True, "Many people won't travel without their pets, and many listings still refuse animals. Accepting them is a strong differential.",
     [("Make it very clear that pets are accepted.", ["Set aside a space in the hotel's details for its pet rules."]),
      ("Provide accessories: pet bed, bowls, leash and walking kit.", ["Add a check to request pet accessories?", "Add a check saying a pet is coming, and how many.", "Advise adding special extras or experiences for pets."])]),
    ("Luxury guests", True, "Luxury properties attract travellers who want incredible experiences with the most comfort possible away from home.",
     [("List every amenity: pool, jacuzzi, sauna, sports courts.", []),
      ("Make the size of the property very clear.", []),
      ("Reinforce the advantages of the location.", ["Distance to the main places, advantages and privileged views."]),
      ("Invest in incredible photos that match the property's standard.", ["Large photos, and the possibility of browsing many with ease."]),
      ("Offer extra services: private driver, cook, daily cleaning, guided tours.", ["Make the availability of extras and experiences clear."])]),
    ("Seniors", False, "Senior guests are like everyone else: they want to be well looked after and surprised. Caring for the smallest details makes the difference.",
     [("Tell them about rooms with grab bars, lifts and handrails.", []),
      ("Promotional prices for groups of seniors.", ["Create the possibility of promotional prices by age?"]),
      ("Have medical staff or a clinic available.", ["Tell guests about the special care available."])]),
]

questions = [
    ("Sex", ["Male", "Female", "Non-binary", "Intersex", "Prefer not to say"]),
    ("Age", ["18–25", "25–40", "40–55", "55–70", "70+"]),
    ("Children", ["0", "1–2", "3–4", "4+"]),
    ("What was your most common type of trip before the pandemic?", ["Work", "Holidays", "Studies", "Short breaks", "None"]),
    ("What is your most common type of trip now?", ["Work", "Holidays", "Studies", "Short breaks", "None"]),
    ("Who did you usually travel with before the pandemic?", ["My parents and siblings", "My partner and young children", "My partner and teenage or adult children", "One or two friends", "A group of friends", "Only my young children", "Only my teenage or adult children", "Only my partner", "Alone"]),
    ("Who do you usually travel with now?", ["My parents and siblings", "My partner and young children", "My partner and teenage or adult children", "One or two friends", "A group of friends", "Only my young children", "Only my teenage or adult children", "Only my partner", "Alone", "I don't travel"]),
    ("Where did you usually stay before the pandemic?", ["Luxury hotel", "Standard hotel", "Farm hotel", "Airbnb, whole place", "Airbnb, room", "Holiday rental", "Guesthouse", "Resort", "Hostel", "None"]),
    ("Where do you usually stay now?", ["Luxury hotel", "Standard hotel", "Farm hotel", "Airbnb, whole place", "Airbnb, room", "Holiday rental", "Guesthouse", "Resort", "Hostel", "None"]),
    ("What did you consider most when choosing where to stay before the pandemic? (choose up to 3)", ["Price", "Promotions and loyalty programmes", "Location", "Facilities", "Innovative extras (tablets, solar energy)", "Identification with the brand", "Others' opinions (acquaintances and websites)", "Flexible policies", "Cleanliness"]),
    ("What do you consider most when choosing where to stay now? (choose up to 3)", ["The same options"]),
]

css = open('base.css').read() + """
.cols{display:grid;grid-template-columns:420px 1fr;gap:72px}
.factor{padding:12px 0;border-top:1px solid #e2e2e2}
.factor h3{font-size:19px}
.studies{display:grid;grid-template-columns:repeat(4,1fr);gap:28px}
.study .tag{font-size:13px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#e07b24}
.study ol{margin:10px 0 12px 0;padding:0;list-style:none}
.study ol li{border:2px solid #1f1f1f;padding:8px 10px;margin:-2px 0 0;font-weight:700;font-size:15px;text-align:center}
.study ul{padding-left:18px;font-size:15px;color:#333}
.study ul li{margin:4px 0}
.generic{display:grid;grid-template-columns:200px 1fr;gap:24px;align-items:center;margin-bottom:36px}
.profiles{display:grid;grid-template-columns:repeat(4,1fr);gap:28px 32px}
.profile .box{margin-bottom:12px;font-size:19px}
.profile p.d{font-size:15px;color:#333;margin-bottom:12px}
.advice{margin:10px 0;font-size:14.5px}
.advice b{display:block}
.advice .mine{display:block;color:#0a6f80}
.advice .mine::before{content:"→ ";font-weight:700}
.legend{font-size:14px;color:#555;margin:-20px 0 28px}
.legend span{color:#0a6f80;font-weight:700}
.qs{columns:3;column-gap:48px}
.q{break-inside:avoid;margin-bottom:22px}
.q h3{font-size:17px}
.q ul{list-style:none;font-size:15px;color:#444}
"""

out = [f"<!doctype html><meta charset=utf-8><style>{css}</style><div class=doc>",
       "<span class=note>English reproduction of the original research board (2020), translated from Portuguese. Comments and analysis only.</span>",
       "<p class=phase>Phase 1</p><h1>Secondary data</h1><p class=lede>What third-party research do we have on how people decide to buy a leisure trip?</p>",
       "<div class=cols><div><h2>Main decision factors</h2>"]
for t, d in factors:
    out.append(f"<div class=factor><h3>{E(t)}</h3><p class=small>{E(d)}</p></div>")
out.append("</div><div><h2>Four studies</h2><div class=studies>")
for tag, src, ranked, notes in studies:
    out.append(f"<div class=study><p class=tag>{E(tag)}</p><h3>{E(src)}</h3><ol>" + "".join(f"<li>{E(r)}</li>" for r in ranked) + "</ol><ul>" + "".join(f"<li>{E(n)}</li>" for n in notes) + "</ul></div>")
out.append("</div></div></div><div class=sep></div>")
out.append("<p class=phase>Phase 1</p><h1>Purchase profiles</h1><p class=lede>Guest profiles from a published guide to guest types (stays.net), written for holiday rentals. Each profile: the guide's description and advice, and my notes on what the engine could show or offer.</p>")
out.append("<div class=generic><div class=box>Generic</div><p class=small>Leisure audiences. Men aged 31 to 45. Buy less than a month in advance. Earn 5 to 10 minimum wages. Travel for work or study.</p></div>")
out.append("<p class=legend>Advice from the guide in bold; <span>→ my notes</span>.</p><div class=profiles>")
for name, orange, desc, advice in profiles:
    out.append(f"<div class=profile><div class='box{' or' if orange else ''}'>{E(name)}</div><p class=d>{E(desc)}</p>")
    for a, mine in advice:
        out.append("<p class=advice><b>" + E(a) + "</b>" + "".join(f"<span class=mine>{E(m)}</span>" for m in mine) + "</p>")
    out.append("</div>")
out.append("</div><div class=sep></div><p class=phase>Phase 3</p><h1>Survey script</h1><p class=lede>The questionnaire sent to travellers, asking each question about before the pandemic and now.</p><div class=qs>")
for q, opts in questions:
    out.append(f"<div class=q><h3>{E(q)}</h3><ul>" + "".join(f"<li>○ {E(o)}</li>" for o in opts) + "</ul></div>")
out.append("</div></div>")
open('research.html', 'w').write("".join(out))
print('ok')
