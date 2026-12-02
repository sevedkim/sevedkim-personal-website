// Public essay text copied from app/writing/*/page.tsx.
// Order matches the list on /writing. app/writing/[slug]/page.tsx is an unused placeholder and is not included.

export type Essay = {
  slug: string
  title: string
  indexTitle?: string
  date: string
  indexDate: string
  year: number
  path: string
  summary: string
  body: string
}

export const essays: Essay[] = [
  {
    slug: "execution",
    title: "Execution is cheap, ideas are everything",
    date: "December 10, 2023",
    indexDate: "12.10",
    year: 2023,
    path: "/writing/execution",
    summary: "Execution is cheap, ideas are everything.",
    body: `There's a popular saying that "ideas are cheap, execution is everything."

It's a common belief today that in order to make change in the world, dreams are not enough. For businesses, one must write the code, create the content, and market the product. In order for an idea to manifest, one must either acquire the skills and execute or pay the expensive labor to get the job done. However, execution is becoming more accessible and cheaper.

As Marc Andreesen put it, software is eating the world. SaaS is enabling more ways to sell, reach, and create on the internet. Platforms like YouTube and TikTok allow anyone with a phone to create content and start a following. Shopify and Stripe bootstrap anyone to build an e-commerce store. Now with the emergence of generative AI, GitHub Copilot helps create code and Midjourney with the creation of visuals.

We are moving closer to evening out the playing field.

With a snap of the fingers, any idea can be brought into existence. Tools and infrastructure are making it so that anyone with an idea can create change with little to no cost. The barriers to entry are lowering. The next wave of innovators will be ones that leverage their ideas through creativity and taste.

A common misconception is that creativity is the same as creation. While AI tools contribute to the ongoing process of idea generation, it is the individual who must initiate a prompt. Because AI tools cannot inherently seed an idea, creativity remains a critical factor in execution of creating.

While taking some form of action will always be the linchpin to success, it will be the big dreamers that make the biggest dent in the universe.`,
  },
  {
    slug: "tinkering",
    title: "Tinkering",
    date: "November 16, 2023",
    indexDate: "11.16",
    year: 2023,
    path: "/writing/tinkering",
    summary: "To spend time tinkering is to spend time being human.",
    body: `We spend a lot of our energy on things outside of our physical control.

Trying to influence your manager to increase the headcount of your team. Organizing a ski trip with friends. Even placing an order to Amazon to have a package delivered.

Not only are these things outside of our physical control, but they make us dependent on outside factors.

I've recently found peace in making tiny, almost insignificant changes to my personal website. Updating the hyperlink text color and sorting my posts by newest first. When you try to compare it to other chores, tasks and projects, it is such a small thing that you might ask yourself why spend time doing this at all?

I find satisfaction in the mundane, small, almost insignificant work that must be done.

There's such a constant pressure to be doing and working on the highest priority things on your todo list. I want to ensure I'm leveraging my time wisely and having the biggest impact on myself, the company I work for, and those people around me. To spend time tinkering feels like moving grains of sand compared to shaking mountains.

We need a moment to pause the optimization of reach and scale.

Take the time to paint the lip of your baseboards. Tweak your website to format the way you want it to. Learn how to make your own pasta from scratch. In a world where we're always trying to get things done the fastest and most efficient ways, we miss the opportunity to put ourselves in the middle.

To spend time tinkering is to spend time being human.`,
  },
  {
    slug: "favorite-books",
    title: "Favorite Books",
    date: "October 18, 2023",
    indexDate: "10.18",
    year: 2023,
    path: "/writing/favorite-books",
    summary: "A list of my favorite books that have inspired me and shape the way I think",
    body: `A list of my favorite books that have inspired me and shape the way I think

- ["Fight Club"](https://www.amazon.com/Fight-Club-Chuck-Palahniuk/dp/0393039765?qid=&sr=) by Chuck Palahniuk
- ["The Alchemist"](https://www.amazon.com/Alchemist-25th-Anniversary-Paulo-Coelho/dp/0062390627/ref=pd_lpo_sccl_2/130-0117433-7804830?content-id=amzn1.sym.116f529c-aa4d-4763-b2b6-4d614ec7dc00) by Paulo Coelho
- ["Atomic Habits"](https://www.amazon.com/Atomic-Habits-Proven-Build-Break/dp/0735211299) by James Clear
- ["The Phoenix Project"](https://www.amazon.com/Phoenix-Project-DevOps-Helping-Business/dp/1942788290) by Gene Kim, Kevin Behr, George Spafford
- ["The Design of Everyday Things"](https://www.amazon.com/Design-Everyday-Things-Donald-Norman/dp/0465067107?crid=26VYBD0KHMP9M&keywords=the+design+of+everyday+things&qid=1697677581&s=books&sprefix=the+design+of,stripbooks,90&sr=1-4) by Donald A. Norman
- ["Why We Sleep"](https://www.amazon.com/Why-We-Sleep-Unlocking-Dreams/dp/1501144316) by Matthew Walker
- ["Service Design"](https://www.amazon.com/Good-Services-Decoding-Mystery-Service/dp/9063695438) by Lou Downe
- ["Ametora"](https://www.amazon.com/gp/product/B012271ONK?caller=Goodreads) by W. David Marx
- ["The Almanack of Naval Ravikant"](https://www.amazon.com/Almanack-Naval-Ravikant-Wealth-Happiness-ebook/dp/B08FF8MTM6) by Eric Jorgenson

Last updated: 2023.11.16`,
  },
  {
    slug: "joy",
    title: "Joy Log",
    date: "September 18, 2023",
    indexDate: "09.18",
    year: 2023,
    path: "/writing/joy",
    summary: "A list of things and memories to remind myself what gives me joy",
    body: `A list of things and memories to remind myself what gives me joy

- "The Alchemist" by Paulo Coelho
- "That's on you" by Kid Ink
- Somtum Der Thai Restaurant
- "Yellow Stone"
- "True Detective" Season 1
- Afrobeat

Last updated: 2023.11.16`,
  },
  {
    slug: "manifesto",
    title: "My Personal Manifesto",
    date: "July 29, 2023",
    indexDate: "07.29",
    year: 2023,
    path: "/writing/manifesto",
    summary: "Being nice doesn't mean being kind.",
    body: `## Kindness over nice

Being nice doesn't mean being kind. Being nice makes people feel good today, but being kind makes people be better tomorrow.

## Be crystal clear with your needs & boundaries

No one can read your mind. Don't leave anything up for assumptions. If you don't state your needs clearly, your needs will not be met. If you don't set clear boundaries, someone else will set them for you.

## No one's coming to save you. Save yourself

Your success and failure, joy and pain, are no one's responsibility but your own. Take ownership over your life, otherwise you'll wait a lifetime for someone else to.

## Start with the end and work backwards

A goal is an end state. Work backwards from the end and it will be easier to make progress.

## Be present

Ground your mind and body into this very moment. Time and energy are wasted unless it's fully focused on what's happening right now.

## Take the path of most curiosity

The best paths I've taken have been the ones that are driven by my intrinsic motivation.

## Teach others how to fish by fishing with them

Empowerment of others comes not only from describing how, but showing up and being there with them.

## Here for a good, long time

You can have both a good time and a long time. Make sure your decisions today consider both.

## Make space for feelings

There's always a place for reason and logic, but that does not negate how we're feeling.

## Success favors consistency

Small behaviors invested thousands of times results in unimaginable return.

## Fly your own flag

Thinking critically for yourself will sometimes yield a contrarian, non-conforming perspective. It is better to be free and against the current than be a blind sheep following the crowd.`,
  },
  {
    slug: "platform",
    title: "What is a \"Platform\"?",
    date: "June 7, 2023",
    indexDate: "06.07",
    year: 2023,
    path: "/writing/platform",
    summary: "#platform is an overloaded buzzword.",
    body: `#platform is an overloaded buzzword. To disambiguate this term, I've broken down 3 uses of "Platform" with a quoted definition and examples.

## Platform as a Business Model (Marketplace)

> "A platform is a business model that creates value by facilitating exchanges between two or more interdependent groups, usually consumers and producers." -Alex Moazed, Platform Business Model

Typical business models have considered the linear downstream approach of producing goods or services to consumers. The platform business model is where a two-sided market creates an exchange between two or more groups. Airbnb is a platform for hosts and guests. Lyft is a platform for drivers and passengers. Amazon is a platform for buying and selling common goods.

## Platform as a Service (PaaS)

> "Platform as a service (PaaS) is a complete development and deployment environment in the cloud, with resources that enable you to deliver everything from simple cloud-based apps to sophisticated, cloud-enabled enterprise applications." -Microsoft Azure, What is PaaS?

Unlike the platform business model companies, PaaS companies have a linear relationship of providing service to users hosting their applications on their platforms. Some examples are Heroku or OpenShift.

## Platform as a Product

> "The use of the word "platform" is defined as a set of technologies that enable products to share data and experiences with one another." -Wyatt Jenkins, Making the Shift to Platform Product Management

A Platform as a Product typically starts internal and proprietary to a company that provides a set of capabilities. A platform could provide the capability of managing paid subscriptions, content recommendations, or search. Stripe as a Software as a Service (SaaS) company act as a payment processing platform in offering this capability to its customers.`,
  },
  {
    slug: "plan",
    title: "Plan for No Plans",
    date: "June 5, 2021",
    indexDate: "06.05",
    year: 2021,
    path: "/writing/plan",
    summary: "My entire month of May was jam-packed with housewarmings, picnics, dinner parties, and birthdays.",
    body: `My entire month of May was jam-packed with housewarmings, picnics, dinner parties, and birthdays.

Those who've played calendar tetris know the feeling of trying to make plans that work for both parties. We were finally able to have that double date we set a month and a half ago.

Being overbooked and underbooked present its own consequences.

A completely open schedule allows you to roam freely and completely flexible. But with the endless flow of events, you're always competing with those committed to hasty RSVPs and the "Sorry, I'm busy today." Also if you're not planning anything at all, your time will not be managed by you but influenced and directed by everyone but you. I've been in the other camp where I've tightly held on to every minute to ensure that an agenda and itinerary have been set. It can certainly feel you're a prisoner of your own schedule and miss on the random but exciting opportunities that pop up.

Like everything, you need to balance the duality of the two.

I will still advocate for reserving time for yourself, whether that be for personal growth, physical and mental health, and connecting with others. But we also need to allocate a percentage of our days and weeks for the fortuitous occasion. Waking up and having nowhere to be is invigorating and gives you real-time control of what you want to happen next. My best vacations or most memorable times were unexpected and done out of pure openness.

By dedicating space for serendipity, you can always expect the unexpected.`,
  },
  {
    slug: "products-platforms",
    title: "What's the Difference Between Digital Products & Platforms?",
    indexTitle: "Products & Platforms",
    date: "June 16, 2021",
    indexDate: "06.16",
    year: 2021,
    path: "/writing/products-platforms",
    summary: "Just as we think differently of how we grow grapes and how we make wine, digital products and platforms yield value in different ways.",
    body: `Just as we think differently of how we grow grapes and how we make wine, digital products and platforms yield value in different ways.

The way in which we think about digital products and platforms can impact the way we manage and prioritize them. Referring to products as "front-end" and platforms as "back-end" might be true but it doesn't explain the value each has on its own. Understanding the differences will enable you to leverage each of them appropriately.

## Digital products provide experiences, platforms provide capabilities

Experiences are composed of capabilities.

An airline provides its passengers the experience of traveling to and from a destination through different experiences and touch-points. Those experiences are comprised of the capability to search for flights, book, and check-in. Digital products are the touch-points between end-consumers and the business. They provide value by facilitating interaction, engagement, and a combination of our capabilities. Platforms are the underlying set of services & assets that provide one or more capabilities.

Understanding your opportunities for product experiences can help inform the highest impact platform capabilities you need.

## Digital products serve D2C, platforms serve B2B

Especially in the digital age, organizations must provide different channels to reach and engage different users.

The experiences provided by digital products are primarily direct to consumer (D2C). Platforms have the responsibility of being interoperable not only with other internal platforms but also interface with the array of digital products and potentially external partners. The teams surrounding products or platforms have to keep this in mind as they should operate in alignment with those business models.

Considering which type of market you want to focus on, it helps to know the trade-offs that come with prioritizing products or platforms.

## Digital products are streamlined, platforms are extensible

You can be generic or specific but it's difficult to both at the same time.

A company that focuses on fast food delivery will function quite differently than a company that provides delivery & shipping management. A great set of platform capabilities can enable a broad set of experiences but doesn't solve any specific experience deeply. The inverse is true for product experiences that solve a specific problem but will have difficulties abstracting their capabilities for adjacent use cases.

Balancing both are critical and will depend on the maturity of your portfolio.

Just as we think differently of how we grow grapes and how we make wine, digital products and platforms yield value in different ways.`,
  },
  {
    slug: "1000-words",
    title: "A Picture's Worth a 1,000 Docs",
    date: "May 31, 2021",
    indexDate: "05.31",
    year: 2021,
    path: "/writing/1000-words",
    summary: "Documentation will be the death of me.",
    body: `Documentation will be the death of me.

I've found that working in software, I have to take a systems-thinking approach to a lot of my design and planning work. There are so many different components, systems, and teams that need to be considered. As I meet with different people discussing different perspectives, my Google Drive proliferates with the one-off documents that probably never get touched again.

The pandemic has forced us to lose access to a very important communication device, the whiteboard.

Although we're seeing more virtual whiteboarding tools come out, teams have taken to opening notes in google docs, emails, and other written language in order to retain the 15-minutes-over conversation that just got good the last 15 minutes of the meeting. The whiteboard allowed us to quickly draw out our conceptual understanding of a timeline, application layers, data flows, and user journeys.

Why type out a paragraph when you could draw two boxes and an arrow?

It is much easier to get on the same page as someone if you are both looking at the same object. Inferring what someone means from the written text is not as easy as interpreting a simple diagram. Creating visual diagrams obviously requires labels and words to help describe it, but it takes far fewer keystrokes.

In short, creating scrappy visuals allows for quicker alignment, a sharable artifact and in my opinion, makes meetings much more fun and collaborative experience.`,
  },
  {
    slug: "less-consumption",
    title: "Less Consumption, More Creation",
    date: "April 21, 2021",
    indexDate: "04.21",
    year: 2021,
    path: "/writing/less-consumption",
    summary: "It has taken almost 30 years to get to this turning point from strictly consuming to creating content.",
    body: `> "Reader! — You have been bred in a land abounding with men, able in arts, learning, and knowledges manifold, this man in one, this in another, few in many, none in all. But there is one art, of which every man should be'master, the art of reflection. If you are not a thinking man, to what purpose are you a man at all?"
>
> –Samuel Taylor Coleridge

My mornings start off showering to NPR morning briefs. I'll read the latest tweets or queue some podcasts up. I just got a puppy, so I'm learning some training tips on YouTube. I form my workout routines based on advice from Reddit. I play post-hardcore or deep house music during workouts or runs. In the evenings I'll watch some reality TV with my girlfriend, Steph. My entire life is being shaped by content made by someone else.

Don't get me wrong, this environment of consumption has helped shape who I am today. But the flow of information has been unidirectional. Subscriptions and following accounts have this compounding effect of habitually looking outward for answers. I am so busy seeking out and regurgitating other peoples ideas that I hardly have space to reflect on my own. It's daunting not being able to differentiate original thought and the external forces that influence me.

Today I start to draw that line. I've started the journey to exercise my free will to think for myself and the right to share it publicly. Up until now, a lot of emotions, opinions and questions have swirled in my mind. Instead writing my thoughts down in a journal that I might only see, my thoughts are going to be made public and open sourced for the world to access. I want the accountability that comes with publicly displaying my writings so that I am intentional in forming my own reflections.

It has taken almost 30 years to get to this turning point from strictly consuming to creating content. The main point of friction that has prevented me from getting here was the question "Does the world need yet another blog?" Probably not. Do there need to be several fashion designers? Do we absolutely need new music to be created? Is there a need for another podcast or twitch channel? The other side of this is that maybe I feel like I have to compete with what already exists in the world. If there is already 10,000 blogs, why should I try to continue to be number 10,001? The space for content can feel oversaturated but maybe a small differentiator you bring will strike a chord with someone.

I have arrived to the conclusion that it is not my responsibility to ensure the music, fashion, information or art in the world resonates with every human being.

> "I can only control the waves that I create. It is up to others to find my signal in the sea of noise."

I know for a fact that there is at least one signal that this resonates with and that's me. Ultimately, this is a self-serving channel for my own internal dialogue. I am giving myself permission to speak freely and have the this blog streamline my emotions, opinions and insights into an open public space. If the collection of my prose resonates with others, that would simply be a consequence.`,
  },
  {
    slug: "grape-growing",
    title: "Grape Growing",
    date: "April 30, 2020",
    indexDate: "04.30",
    year: 2020,
    path: "/writing/grape-growing",
    summary: "A platform enables the flexibility to experiment in response to the everchanging complex world all while maintaining the simplicity of core business functionality.",
    body: `*Originally published on the [ThoughtWorks Insight Blog](https://www.thoughtworks.com/insights/blog/grape-growing-applying-product-thinking-digital-platforms)*

Imagine you are an owner of a small batch grape vineyard. You find yourself to be so successful that you are acquired by a large distributor who spans grocery stores, bakery and wine industries. Now being a part of a large organization that has many different types of consumers and ways of distribution, your grape vineyard is expected to meet those demands. Table grapes are considered not only for grocery store distribution, but sent for jam and juice processing. Your two wine varieties need to extend to ten varieties. Likewise, you notice that your grape harvesting process is too specific to the types of grapes. The grape distributor is looking to tap into new markets and scale but you are having a difficult time being flexible to meet their needs.

When considering how to scale your business one has to consider what core services drive your customers. By applying product-thinking you will; identify the data and assets teams need, define domain boundaries and identify clear ownership, whilst preventing production waste.

## Why build a platform?

To understand the case for building a digital platform, we need to appreciate the problem it addresses for a growing business with growing complexity. On one hand, start-ups are known for being nimble and fast-moving due to their size. But for the organizations needing to scale, their size hinders their growth and response to market changes.

As a business grows, it becomes more complex and causes points of friction between it's teams. This begins to significantly slow-down the rate at which teams deliver value to their customers. What we often hear from our clients is that the technology they'd expected to be an accelerator, is often what slows them down. Most new business initiatives never see any customer feedback because their budgets were more than the business could afford to invest.

Rapid experimentation is the hallmark of the Lean Enterprise, and is how a business finds what products will service their customers needs. However, unless these experiments are cheap to execute, teams will not explore them. This results in less experimentation and means less new ideas going to market and then we hear the stories of businesses like Kodak and Nokia, and a number of others that failed to respond to changing customer needs.

> "Unless these experiments are cheap to execute, teams will not explore them."
>
> –Ryan Murray, Principal Consultant, Thoughtworks

A platform enables the flexibility to experiment in response to the everchanging complex world all while maintaining the simplicity of core business functionality.

The reason for platforms is the promise of accelerated value delivery at scale. Maintaining simplicity within their internal domain model as it is incumbent upon the businesses that will flourish in an ever more complex world.

How do platforms hide or encapsulate domain complexity?

## Capabilities vs Touchpoints

Platforms are composed of these smaller units of business context called Capabilities. You are probably familiar with the components of a software product that a customer primarily interacts with, usually presented as a GUI and referred to as the "front-end" or even the "Product". Most organizations have gotten really good at applying iterative design, prioritization, continuous customer feedback to how they build these touchpoints (products). In a well architected platform, capabilities are the distinct engines behind those customer touchpoints.

A key component of a good platform strategy is identifying, building, evolving and managing your platform capabilities as products. We need to shift those product management skill sets further down into the platform so to speak.

Capabilities are not just your traditional "back-end" and treating them as mere implementation details will rapidly increase domain complexity for your software delivery teams.

This model of what we are calling "technical product thinking" isn't new. We find that it exists more clearly (and may be better recognized) in non-software business domains that's literally much older than software.

Growing grapes, Making wine, Producing jam...

Referencing back to our analogy of our grape vineyard with platform thinking applied, we see the importance of two types of roles to help ensure we are scaling appropriately. Let's think of product management at the platform level as grape growers and product managers at the customer touchpoints as the merchants of wine, jam or other grape products.

As we consider different market channels such as: wholesale grape distribution, grape juice and jam production, wine distillation and bottling, we see there is an overlap when it comes to how the grapes are grown and harvested. The grape merchants have an important role in having a full understanding of how to ensure customer and business value is generated for their specific products. But the wine merchants do not need to have a detailed understanding of how pinot noir grapes best thrive in certain temperatures nor do the jam merchants need to know the best soil conditions for grapes to make jam. This type of domain knowledge is important for the grape growers to own and produce a high yield to satisfy all use cases for the merchants. The separation of boundaries allows for both of these roles to have the focus they need for their respective domains.

When building your platform capabilities, you must have product ownership at your platform level to ensure you are supporting your current customer experiences and creating room to experiment for new ones. The product managers on the platform need to understand the engineers that will consume and leverage these APIs, libraries or tools to provide excellent developer experience. When you think of your core capabilities as a product, you increase the reusability of those capabilities and eliminate the need to reinvent the wheel.

There's some good news and bad news here. The bad news is that there's a key ingredient missing in your platform strategy. The good news is that the missing ingredient is available in plain site. Your product management organization and objectives need to be applied to shape your platform capabilities. This is similar to how it has shaped your customer touch points.

This craft of applying product-thinking to digital platforms is still in its infancy within the industry. For this reason, we've seen it go by many names even within Thoughtworks: Technical Product Management, Platform Product Management, Capability Product Management or our current personal favorite; Grape Growing.

*Disclaimer: The statements and opinions expressed in this article are those of the author(s) and do not necessarily reflect the positions of Thoughtworks.*`,
  },
]

export function essayBySlug(slug: string): Essay | undefined {
  return essays.find((essay) => essay.slug === slug)
}
