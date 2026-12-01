"""English reproduction of the competitive analysis (benchs.pdf): the written analysis only, translated.
Items boxed on the original board are marked ★ ("highlighted on the board"), without interpretation."""
import html

E = html.escape

# (page heading, [(n, text, highlighted)])
engines = [
    {
        'name': 'Omnibees',
        'ux': [
            'Omnibees is the engine with the strategies closest to Letsbook, and so it is the main and most sensitive competitor. It has similar features; the main difference is how it handles the steps. Today it presents a more sales-focused, more aggressive UI, highlighting prices and using many colours and sales devices. Its layout works harder to capture the user than Letsbook, which looks more neutral today. The highlighted minimum room price and the best-price guarantee tag confirm it.',
            'Even with a similar layout, often copying features introduced by Letsbook, Omnibees today prioritises and filters the site’s information better. Despite having many rates, it chose to show the minimum needed on the page, avoiding repeated information or very detailed descriptions. In the hotel area, icons show the available facilities, while the fuller text is limited to a few lines. In each room’s rates, keywords quickly show the differences between them, making the decision faster.',
            'I believe Letsbook still has fewer clicks and a faster booking today, but its larger amount of information increases the user’s decision time, making the choice more tiring, especially for the most meticulous. I believe Omnibees falls behind on simpler functional details, such as prices in the calendar and payment methods, which seem the most important. Even so, these limits don’t seem to harm the purchase much, and they keep the layout simpler.',
        ],
        'words': 'Dynamic, lively, attractive, direct, leisure-oriented, economic advantages.',
        'opp': [
            ('Page 1 · Hotel home', [(1, 'Portuguese, Spanish, English and German.', False), (2, '“Book like an investor”.', False)]),
            ('Page 2 · Search with no results', [(3, 'With no results, a call to action inviting the guest to see the same dates at another hotel.', True)]),
            ('Page 2 · Successful search', [(4, 'A shorter hotel section, less scrolling.', True), (5, 'Icons for the hotel’s main advantages and facilities.', True), (6, 'A photo slider, without opening the photos.', True), (7, 'TripAdvisor rating.', True), (8, 'The starting price of each room’s rates highlighted.', False), (9, 'Very summarised rates, with keywords highlighted.', False), (15, 'Package suggestions.', False)]),
            ('Page 3 · Personal details', [(10, 'Breadcrumbs for the booking process.', False), (11, 'A detailed closing, with a summary of the prices.', False), (12, 'Best-price guarantee seals.', False), (13, 'The finish button at the end of the form, more visible.', False)]),
            ('Cart', [(14, 'Advantages in the cart, highlighted as keywords.', False)]),
        ],
        'par': [
            ('Page 1 · Hotel home', [(1, 'The same initial fields.', False), (2, 'A coupon at the start.', False)]),
            ('Page 2 · Search with no results', [(3, 'Suggests changing the dates.', False)]),
            ('Page 2 · Successful search', [(4, 'Hotel information before the rooms.', False), (5, 'A room selector with quantities; different rooms and rates can be selected.', False), (9, 'A limit of rooms per booking.', False)]),
            ('Page 3 · Personal details', [(6, 'Guest lists with details filled in before the purchase.', False), (7, 'Additional information: date of birth and preferences.', False), (8, 'Special requests, in a text field.', False)]),
        ],
        'dis': [
            ('Page 1 · Hotel home', [(1, 'No daily prices in the calendar.', False)]),
            ('Page 2 · Successful search', [(2, 'No maximum number of people per room.', False)]),
            ('Page 3 · Personal details', [(3, 'Fewer payment methods: card or later payment only.', False), (4, 'A coupon only at the end.', False)]),
            ('Cart', [(5, 'Heavy loading limits, slowness.', False)]),
        ],
        'q': ['Do the rates really need this much detail and text for the user to understand and decide?', 'Doesn’t the amount of information end up confusing users and delaying their decision?'],
    },
    {
        'name': 'SynXis',
        'ux': [
            'A simpler layout, with less information, fewer features and a more corporate look. Like Letsbook, there is no sales appeal with calls or highlighted prices, only a clear and objective treatment of information. Its three main differentials are the value given to pet stays, with a whole selection area; comparing rooms and rates; and a filter in the rooms area with several options.',
            'In sales, its strategy seems close to Letsbook, but very corporate, with little highlighted about the hotel’s and rooms’ amenities and leisure. The purchase has few steps, and the registration collects information that can later make check-in easier. As in other competitors, information is presented leanly and can be read by clicking “More about”, “Compare” and so on. Less information helps users compare options more easily, though in SynXis the main points could be better highlighted.',
            'Another problem: rates must be compared before the chosen one is selected, and in many cases there is only one. It ends up as an unnecessary extra step, lengthening the user’s time in the purchase flow.',
        ],
        'words': 'Fixed, formal, analytical, clean, trustworthy.',
        'opp': [
            ('Page 2 · Successful search', [(1, 'A room filter, with options for prices, rates and amenities.', False), (2, 'Rates hidden in the first view.', False), (3, 'Room comparison.', True), (6, 'Many currencies: over 20 options.', False)]),
            ('Page 2 · Extras', [(4, 'A pet-stay step, as a package.', False)]),
            ('Page 3 · Personal details', [(5, 'A booking policy that is visible, summarised and single.', False)]),
        ],
        'par': [
            ('Page 1 · Hotel home', [(1, 'A promo code.', False)]),
            ('Page 2 · Search with no results', [(2, 'The number of rooms and of people seem separate.', False), (3, 'Children selected with their age.', False), (4, 'Prices shown in the calendar.', False)]),
            ('Page 2 · Successful search', [(5, 'Room description as text.', False), (6, 'A link to a table of rates by day.', False), (7, 'Spanish, English and Portuguese.', False)]),
            ('Page 3 · Personal details', [(8, 'The same payment methods.', False), (9, 'Additional details as text.', False)]),
        ],
        'dis': [
            ('Page 1 · Hotel home', [(1, 'No daily prices in the calendar.', False), (9, 'No selection of people.', False)]),
            ('Page 2 · Successful search', [(2, 'The full calendar appears only when there is no availability.', False)]),
            ('Page 3 · Personal details', [(3, 'No number of people or advantage icons.', False), (4, 'No photo slider.', False)]),
            ('Extras / pets', [(5, 'Buttons that lead to the same path.', False)]),
            ('Page 3 · Personal details', [(6, 'Registration required.', False), (7, 'No multiple guests.', False), (8, 'Many policies to confirm.', False)]),
        ],
        'q': ['Couldn’t we move the rates to a second view?', 'Isn’t it time to invest in pet stays too?', 'Should we bring extras into the moment of purchase?', 'Shouldn’t we treat extras as a joint sale?', 'Would it be better to add the cancellation policy’s details at the end?'],
    },
    {
        'name': 'Hsystem',
        'ux': [
            'A layout that mixes Booking.com-style information, with many details, but more filtered: the main points first, more complex information behind links. It is not so relaxed, but uses several sales devices, such as sold-out tags and highlighted instalment conditions. Different rates and rooms can be selected.',
            'Its main functional differential is a more detailed room video, besides the photos. As the differences between rates are highlighted with keywords, it is easy to identify and compare them. Many small summarised details also help the user not to get lost.',
        ],
        'words': '— (left blank on the board)',
        'opp': [
            ('Page 2 · Successful search', [(1, 'A best-price tag.', True), (2, 'Payment methods highlighted.', True), (3, 'Universal advantages shown separately.', True), (4, 'Repeats and reformulates the search, even with the widget above.', False), (5, 'Room details in the background.', False), (6, 'Rates without long descriptions; details on mouseover.', False), (7, 'Room videos.', True), (8, 'A link back to the site.', True), (9, 'Security highlighted.', False), (10, 'Cards shown before the next steps.', False), (11, 'A map of the hotel.', False), (12, 'Hotel highlights as icons.', True), (13, 'Terms and conditions at the bottom, unified.', False)]),
            ('Page 3 · Extras', [(14, 'Breadcrumbs.', False)]),
            ('Page 5 · Personal details', [(15, 'A very detailed summary.', False)]),
            ('Cart', [(16, 'A summary of how many people fit.', False)]),
        ],
        'par': [
            ('Page 2 · Successful search', [(1, 'Several rooms can be added with a button.', False), (2, 'Hotel details at the end, fixed across the site.', False)]),
            ('Page 5 · Personal details', [(3, 'The same payment methods.', False), (4, 'One checkbox for the policies.', False)]),
        ],
        'dis': [
            ('Page 1 · Hotel home', [(1, 'No booking widget on the home page.', False)]),
            ('Page 2 · Successful search', [(2, 'No error when people and rooms don’t match: you can request as many rooms as you like, whatever the number of people.', False)]),
            ('Page 3 · Extras', [(3, 'No photos of the extras.', False)]),
            ('Page 3 · Identification', [(3, 'Asks for a name as well as an email.', False)]),
            ('Cart', [(4, 'No payment details or prices.', False)]),
        ],
        'q': ['Should the hotel’s information be at the top or at the end of the page?', 'Is it worth having the terms and conditions summarised at the end?', 'Is it important to add more detailed summaries?'],
    },
    {
        'name': 'GuestCentric',
        'ux': [
            'GuestCentric is an international booking engine quite different from the references we use day to day. The main difference is how it distributes information: besides distinct features, its layout shows the calendar at the same time as the rooms, packages and extras.',
            'Like Omnibees, also European, it has many promotion and advantage tags that encourage sales, but its UI is more elegant and serious, better suited to tourism and corporate clients than to family leisure. Although the screen carries a lot of information, much of it the calendar, the arrangement isn’t chaotic and avoids multiple transitions and steps, since everything is on one screen.',
            'An advantage: varied quantities of the same rate or room can’t be selected; each selection replaces the previous one. Each room can have several rates, hidden in the first view and shown when you select, without affecting navigation. Its biggest problem comes with its best advantage: with rooms, extras and packages together and no clear separation, the first selections are confusing. It also seems to work better for a single hotel than for a chain.',
        ],
        'words': 'Concentrated, sophisticated, grouped.',
        'opp': [
            ('Page 2 · Successful search', [(1, 'The number of rooms first.', False), (2, 'A single calendar.', False), (3, 'Notices that encourage a sense of urgency.', False), (4, 'Summarised rooms, with a link to more information in modals.', False), (5, 'Links to social networks.', False), (6, 'A quality seal.', False), (7, 'A chat for questions.', False), (8, 'A link back to the site.', True), (9, 'Highlighted tips for navigating.', False), (10, 'Highlight tags, e.g. “Best offer”.', False), (11, 'Universal advantages shown separately, e.g. All inclusive.', True), (15, 'Rates in a second view.', False), (14, 'Rate information summarised, with more in a secondary view.', False), (16, 'A sense of urgency.', False)]),
            ('Page 3 · Personal details', [(12, 'A more complete purchase summary.', False), (13, 'Flight integration.', False)]),
        ],
        'par': [
            ('Page 2 · Successful search', [(1, 'A calendar with prices.', False)]),
            ('Page 3 · Personal details', [(2, 'Additional information.', False), (3, 'The same payment methods.', False)]),
        ],
        'dis': [
            ('Page 1 · Hotel home', [(1, 'No booking widget on the home page.', False)]),
            ('Page 2 · Successful search', [(2, 'Multiple rooms can’t be selected.', False)]),
            ('Page 3 · Personal details', [(2, 'More registration fields.', False), (3, 'Two validation fields.', False)]),
        ],
        'q': ['Is it important to ask for the number of rooms first?'],
    },
    {
        'name': 'NetAffinity',
        'ux': [
            'NetAffinity offers its booking engine as one of several digital solutions. Also European, it has quite a different layout and a purchase organisation that separates hotel bookings from spa, packages, restaurant and gift vouchers. Each has its own entry and leads to a different path through the engine, related directly to the user’s need: complex, but complete. The hotel can also separate classic rooms from other types before dates or people are chosen, on the same screen.',
            'Despite this interesting organisation, room selection is a confusing table, with prices itemised by day and no total for the stay. Any information that isn’t practical is hidden at first; photos and descriptions only appear from the information icon.',
            'Although spa and restaurant can be bought separately from the start, the engine can add extras, separated into categories. Probably because some hotels have many, they are listed with a name, price and small photo, which shortens the scroll.',
        ],
        'words': 'Diverse, complete, summarised, clean, organised, succinct.',
        'opp': [
            ('Page 1 · Home', [(1, 'Several types of booking right at the entrance.', False)]),
            ('Page 2 · Type selection', [(2, 'A date selector with flexibility.', False), (6, 'A single calendar.', False), (5, 'A date selector with flexibility.', False)]),
            ('Page 3 · Result', [(3, 'A bar appeared on selection.', False), (7, 'Purchase advantages.', False), (8, 'Filters.', False)]),
            ('Page 4 · Extras', [(4, 'Extras divided into categories.', False)]),
        ],
        'par': [
            ('Page 2 · Type selection', [(5, 'A promo code at the start.', False)]),
            ('Page 2 · Type selection', [(1, 'Rooms compared in a table.', False), (2, 'Multiple rooms can be selected.', False), (6, 'Selection of people.', False)]),
            ('Page 3 · Result', [(1, 'Details of only one guest.', False)]),
            ('Page 4 · Extras', [(4, 'Registration in steps.', False)]),
        ],
        'dis': [
            ('Page 1 · Home', [(1, 'No booking widget on the home page.', False)]),
            ('Page 2 · Type selection', [(5, 'No selection of people.', False)]),
            ('Page 3 · Result', [(2, 'Rooms in photos.', False), (4, 'Purchase advantages.', False)]),
            ('Page 5 · Closing', [(3, 'More fields.', False)]),
        ],
        'q': ['Shouldn’t we separate spa and restaurant into their own personalised sales flows?', 'Shouldn’t we show more personalised room-type options, separated into flows?', 'Shouldn’t we present different hotels in different ways?'],
    },
    {
        'name': 'La Torre',
        'ux': [
            'La Torre built its own booking engine, adapted to its needs: a single hotel, focused on tourism and closeness to its guests. Despite some functional limits compared with Letsbook, it has many interesting features that bring guests closer to the hotel: choosing the number of pets, sharing a room, tags with advantages, and more.',
            'What stands out overall is a cleaner, more fragmented layout with highlighted information, pets, a loyalty plan and a cart, allowing a booking in a few clicks. Online check-in is possible without logging in. The whole structure is very similar to Letsbook, but its language, being its own platform, matches the site perfectly.',
        ],
        'words': 'Relaxed, personal, available, simple, direct and committed.',
        'opp': [
            ('Page 1 · Home', [(1, 'Online check-in without logging in.', True), (2, 'An opportunity: the possibility of bringing pets.', False), (3, 'A cart, allowing multiple purchases.', False)]),
            ('Page 2 · Successful search', [(6, 'Urgency tags, “High demand”.', True), (7, 'Highlight tags, “Best price”.', False), (8, 'Sharing.', True), (9, 'Likes, as in “favourite rooms”.', False)]),
            ('Page 3 · Personal details', [(10, 'Breadcrumbs with a sense of urgency.', False), (11, 'A coupon only at the end.', True), (12, 'Advantages right below.', True)]),
            ('Page 3 · Personal details', [(4, 'Facebook login.', False), (5, 'Several payment methods: debit.', False)]),
        ],
        'par': [
            ('Page 1 · Home', [(1, 'Prices in the calendar; the price doesn’t change with the number of people.', False), (2, 'No separation by age, only by age band.', False)]),
            ('Page 3 · Personal details', [(3, 'Steps like ours.', False)]),
        ],
        'dis': [
            ('Page 1 · Hotel home', [(1, 'Site only in English and Spanish.', False), (2, 'Compiled into two fields.', False)]),
            ('Page 3 · Personal details', [(3, 'No day-by-day price breakdown at the end.', False)]),
        ],
        'q': ['Do we really need every rate in the first view?', 'Do we need a coupon at both the start and the end?'],
    },
]

css = open('base.css').read() + """
.grid{display:grid;grid-template-columns:repeat(6,1fr);gap:48px}
.eng h2{font-size:30px;margin-bottom:4px}
.eng .main{font-size:13px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#e07b24;margin-bottom:14px;display:block}
.label{font-size:13px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#777;margin:22px 0 8px}
.ux p{font-size:15px;color:#333;margin-bottom:10px}
.words{font-size:15px;font-style:italic}
.list{border-left:3px solid;padding-left:14px;margin-top:6px}
.list.opp{border-color:#3dbb4f}.list.par{border-color:#e8a23a}.list.dis{border-color:#e05555}
.list h4{font-size:16px;margin:0 0 6px}
.pg{font-size:13px;font-weight:700;color:#666;margin:10px 0 4px}
.it{font-size:14.5px;margin:3px 0;padding:2px 6px}
.it.hl{outline:2px solid #3dbb4f;outline-offset:-1px}
.it.hl.or{outline-color:#e8a23a}
.q{font-size:15px;margin:6px 0;font-weight:600}
.key{font-size:14px;color:#555;margin:-28px 0 40px}
.key span{outline:2px solid #3dbb4f;padding:0 6px}
"""


def lst(kind, title, groups, name):
    out = [f"<div class='list {kind}'><h4>{title}</h4>"]
    for pg, items in groups:
        out.append(f"<p class=pg>{E(pg)}</p>")
        for n, t, hl in items:
            cls = 'it hl' + (' or' if name == 'SynXis' else '') if hl else 'it'
            out.append(f"<p class='{cls}'><b>{n}.</b> {E(t)}</p>")
    out.append('</div>')
    return ''.join(out)


out = [f"<!doctype html><meta charset=utf-8><style>{css}</style><div class=doc>",
       "<span class=note>English reproduction of the original competitive analysis (2020), translated from Portuguese. The written analysis only; the annotated screens are omitted.</span>",
       "<p class=phase>Benchmark</p><h1>Six booking engines, page by page</h1><p class=lede>For each engine: a reading of its UX and positioning, its strategy in a few words, its opportunities, parity and disadvantages by page, and the questions it raised for Letsbook. Numbers refer to the notes on the original screens.</p>",
       "<p class=key><span>Boxed items</span> were highlighted on the original board.</p><div class=grid>"]
for e in engines:
    out.append(f"<div class=eng><h2>{E(e['name'])}</h2>")
    if e['name'] == 'Omnibees':
        out.append("<span class=main>Main competitor</span>")
    else:
        out.append("<span class=main style='visibility:hidden'>.</span>")
    out.append("<p class=label>UX and positioning</p><div class=ux>" + ''.join(f"<p>{E(p)}</p>" for p in e['ux']) + "</div>")
    out.append(f"<p class=label>Strategy in a few words</p><p class=words>{E(e['words'])}</p>")
    out.append("<p class=label>Findings</p>")
    out.append(lst('opp', 'Opportunities', e['opp'], e['name']))
    out.append(lst('par', 'Parity', e['par'], e['name']))
    out.append(lst('dis', 'At a disadvantage', e['dis'], e['name']))
    out.append("<p class=label>Questions raised</p>" + ''.join(f"<p class=q>{E(q)}</p>" for q in e['q']))
    out.append('</div>')
out.append('</div></div>')
open('benchmark.html', 'w').write(''.join(out))
print('ok')
