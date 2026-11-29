// All copy, links and asset paths for the homepage live here so the
// components stay presentational and easy to edit.

export const SIGN_UP_URL = "https://dashboard.sparkplugin.com/?action=sign-up";

export const announcement = {
  text: "Our only sale of the year is here! Get 33% off any plan with code",
  code: "BLACKWEEK33",
  suffix: "✨",
};

export const navLinks = [
  { label: "Features", href: "/customizations" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing" },
];

export const toolkitTabs = [
  {
    title: "Content",
    body: "Create richer ways to showcase your work, products and stories with galleries, sliders, video popups and more.",
    image: "/spark/toolkit-1.png",
    icon: "content",
  },
  {
    title: "Motion",
    body: "Go beyond Squarespace's defaults with custom animations, hover effects, text effects and scroll interactions.",
    image: "/spark/toolkit-2.png",
    icon: "motion",
  },
  {
    title: "Design",
    body: "Customize every detail of your site, from layouts and colors to fonts and styling, to make your website truly your own.",
    image: "/spark/toolkit-3.png",
    icon: "design",
  },
  {
    title: "Marketing",
    body: "Engage visitors and guide them through your site, from popups and cookie banners to custom CTAs and scroll indicators.",
    image: "/spark/toolkit-4.png",
    icon: "marketing",
  },
] as const;

export type Feature = {
  title: string;
  description: string;
  href: string;
  poster: string;
  video?: string;
};

export const features: Feature[] = [
  {
    title: "Smart Filter",
    description:
      "Adds a filter function to any section to quickly sort and display specific items.",
    href: "/smart-filter",
    poster: "/spark/features/smart-filter.webp",
    video: "/spark/videos/Smart-Filters.mp4",
  },
  {
    title: "Scrolling Logo Carousel",
    description:
      "Slide images across a section to showcase brands, partners, or products.",
    href: "/scrolling-logo-carousel",
    poster: "/spark/features/logo-carousel.webp",
    video: "/spark/videos/scrolling-logo-carousel.mp4",
  },
  {
    title: "Mega Menu",
    description:
      "A large navigation that helps visitors find what they need faster.",
    href: "/mega-menu",
    poster: "/spark/features/mega-menu.webp",
    video: "/spark/videos/Mega-Menu.mp4",
  },
  {
    title: "Testimonial Slider",
    description:
      "Showcase customer feedback with a fully customizable testimonial slider.",
    href: "/testimonial-slider",
    poster: "/spark/features/testimonial-slider.webp",
    video: "/spark/videos/Testimonial-Slider-Compressed.mp4",
  },
  {
    title: "Word Loop Effect",
    description: "Loop through words to make your headlines more engaging.",
    href: "/word-loop",
    poster: "/spark/features/word-loop.webp",
    video: "/spark/videos/Word-Loop-Effect.mp4",
  },
  {
    title: "Lists & Carousel Styles",
    description: "Redesign your carousel, list, blog post or slideshow.",
    href: "/inset-lists-and-carousels",
    poster: "/spark/features/list-styles.webp",
  },
  {
    title: "Momentum Scroll Animations",
    description: "Super smooth animations that move as you scroll.",
    href: "/scroll-animations",
    poster: "/spark/features/momentum-scroll.webp",
    video: "/spark/videos/momentum-scroll-animations.mp4",
  },
  {
    title: "Block Text Options",
    description: "Adjust font size, color, and styling, anywhere on your site.",
    href: "/global-text-options",
    poster: "/spark/features/text-options.webp",
    video:
      "/spark/videos/Individual-Squarespace-Text-Options-for-Every-Block.mp4",
  },
  {
    title: "Back to Top Button",
    description: "Let visitors jump back to the top with one click.",
    href: "/back-to-top-button",
    poster: "/spark/features/back-to-top.webp",
    video: "/spark/videos/back-to-top-buttom.mp4",
  },
];

export const benefits = [
  {
    icon: "/spark/icon-adapt.webp",
    title: ["Adapt to", "Squarespace updates."],
    body: "Spark keeps all your edits hosted on your site and adapts seamlessly to every Squarespace update",
  },
  {
    icon: "/spark/icon-browsers.webp",
    title: ["Works in all browsers, mobile included."],
    body: "Fully tested across all major browsers and mobile devices, Spark guarantees your site always looks and works perfectly.",
  },
  {
    icon: "/spark/icon-updates.webp",
    title: ["Fresh updates,", "every month."],
    body: "Spark releases a new feature every month, so your Squarespace site keeps improving without extra effort.",
  },
];

export const testimonials = [
  { src: "/spark/testimonials/1.png", mobileSrc: "/spark/testimonials/1m.webp", alt: "Monet Goode" },
  { src: "/spark/testimonials/2.png", mobileSrc: "/spark/testimonials/2m.webp", alt: "Emmett Marsh" },
  { src: "/spark/testimonials/3.png", mobileSrc: "/spark/testimonials/3m.png", alt: "Eleanor Parks" },
  { src: "/spark/testimonials/4.png", mobileSrc: "/spark/testimonials/4m.png", alt: "Karl Holland" },
];

export type FaqPart = string | { label: string; href: string };

export const faqs: { question: string; answer: FaqPart[][] }[] = [
  {
    question: "Can I customize Spark Plugin features without coding?",
    answer: [
      [
        "Absolutely! Spark Plugin is user-friendly and doesn’t require any coding knowledge to customize features.",
      ],
    ],
  },
  {
    question: "How does Spark Plugin differ from other plugins?",
    answer: [
      ["There are two key differences:"],
      [
        "1. No code: Spark Plugin offers a quick no-code workflow - you can browse through 100+ customizations in no time, and see the changes instantly as you add them. This saves a lot of time and makes the creation process much more creative.",
      ],
      [
        "2. Reliability: Spark Plugin is more reliable as it keeps the customizations updated for you. Regular plugins and custom CSS will eventually break as Squarespace updates its service.",
      ],
    ],
  },
  {
    question: "Is Spark Plugin compatible with all Squarespace templates?",
    answer: [
      [
        "Yes, Spark Plugin is designed to work seamlessly with most Squarespace templates. Old templates on Squarespace 7.0 and sites on the Personal plan are not supported.",
      ],
      [
        "Here's how you can ",
        {
          label: "upgrade",
          href: "https://www.sparkplugin.com/blog/how-to-upgrade-squarespace-to-7-1",
        },
        " to Squarespace 7.1 or ",
        {
          label: "switch",
          href: "https://account.squarespace.com/project-picker",
        },
        " to a supported plan. If you encounter any issues, feel free to reach out for support.",
      ],
    ],
  },
  {
    question: "What is included in the free trial?",
    answer: [
      [
        "The free trial grants you full access to all features for 14 days, and you don't need to provide a credit card to start it. If you want to retain your designs beyond the trial period, you can choose one of our ",
        { label: "subscription plans", href: "/pricing" },
        ".",
      ],
    ],
  },
  {
    question: "How do I install Spark Plugin on my site?",
    answer: [
      [
        "Installation is quick and simple, taking just one or two minutes. Once you ",
        { label: "sign up", href: SIGN_UP_URL },
        " for the free trial, you’ll receive an installation code along with instructions on where to add it.",
      ],
      [
        "For more details, head over to our ",
        { label: "How it works", href: "/how-it-works" },
        " page.",
      ],
    ],
  },
  {
    question: "How often is Spark Plugin updated?",
    answer: [
      [
        "We release a new customization every month and regularly update our existing features to stay aligned with the latest Squarespace updates.",
      ],
    ],
  },
];

export const footerColumns = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/customizations" },
      { label: "How it works", href: "/how-it-works" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Affiliates", href: "/affiliate" },
      { label: "About us", href: "/about" },
      { label: "Contact us", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "SQSP Weekly", href: "https://www.sqspweekly.com" },
      { label: "Login", href: "https://dashboard.sparkplugin.com/" },
      { label: "Blog", href: "/blog" },
    ],
  },
];

export const socials = [
  {
    name: "YouTube",
    href: "https://www.youtube.com/@sparkplugin?sub_confirmation=1",
    path: "M46.7,26c0,0-0.3-2.1-1.2-3c-1.1-1.2-2.4-1.2-3-1.3C38.3,21.4,32,21.4,32,21.4h0 c0,0-6.3,0-10.5,0.3c-0.6,0.1-1.9,0.1-3,1.3c-0.9,0.9-1.2,3-1.2,3S17,28.4,17,30.9v2.3c0,2.4,0.3,4.9,0.3,4.9s0.3,2.1,1.2,3 c1.1,1.2,2.6,1.2,3.3,1.3c2.4,0.2,10.2,0.3,10.2,0.3s6.3,0,10.5-0.3c0.6-0.1,1.9-0.1,3-1.3c0.9-0.9,1.2-3,1.2-3s0.3-2.4,0.3-4.9 v-2.3C47,28.4,46.7,26,46.7,26z M28.9,35.9l0-8.4l8.1,4.2L28.9,35.9z",
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@spark_plugin",
    path: "M37.9281 17C38.4298 21.2545 40.825 23.7941 45 24.0658V28.8451C42.5859 29.0794 40.4652 28.3016 38.0038 26.821V35.7423C38.0038 47.147 25.4788 50.7361 20.4233 42.5457C17.1856 37.3073 19.1642 28.1048 29.5496 27.73V32.781C28.7296 32.9058 27.9219 33.1002 27.1355 33.362C24.835 34.1398 23.5191 35.583 23.8883 38.1413C24.5889 43.033 33.6584 44.4856 32.901 34.9176V17H37.9091H37.9281Z",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/sparkplugin/",
    path: "M46.91,25.816c-0.073-1.597-0.326-2.687-0.697-3.641c-0.383-0.986-0.896-1.823-1.73-2.657c-0.834-0.834-1.67-1.347-2.657-1.73c-0.954-0.371-2.045-0.624-3.641-0.697C36.585,17.017,36.074,17,32,17s-4.585,0.017-6.184,0.09c-1.597,0.073-2.687,0.326-3.641,0.697c-0.986,0.383-1.823,0.896-2.657,1.73c-0.834,0.834-1.347,1.67-1.73,2.657c-0.371,0.954-0.624,2.045-0.697,3.641C17.017,27.415,17,27.926,17,32c0,4.074,0.017,4.585,0.09,6.184c0.073,1.597,0.326,2.687,0.697,3.641c0.383,0.986,0.896,1.823,1.73,2.657c0.834,0.834,1.67,1.347,2.657,1.73c0.954,0.371,2.045,0.624,3.641,0.697C27.415,46.983,27.926,47,32,47s4.585-0.017,6.184-0.09c1.597-0.073,2.687-0.326,3.641-0.697c0.986-0.383,1.823-0.896,2.657-1.73c0.834-0.834,1.347-1.67,1.73-2.657c0.371-0.954,0.624-2.045,0.697-3.641C46.983,36.585,47,36.074,47,32S46.983,27.415,46.91,25.816z M44.21,38.061c-0.067,1.462-0.311,2.257-0.516,2.785c-0.272,0.7-0.597,1.2-1.122,1.725c-0.525,0.525-1.025,0.85-1.725,1.122c-0.529,0.205-1.323,0.45-2.785,0.516c-1.581,0.072-2.056,0.087-6.061,0.087s-4.48-0.015-6.061-0.087c-1.462-0.067-2.257-0.311-2.785-0.516c-0.7-0.272-1.2-0.597-1.725-1.122c-0.525-0.525-0.85-1.025-1.122-1.725c-0.205-0.529-0.45-1.323-0.516-2.785c-0.072-1.582-0.087-2.056-0.087-6.061s0.015-4.48,0.087-6.061c0.067-1.462,0.311-2.257,0.516-2.785c0.272-0.7,0.597-1.2,1.122-1.725c0.525-0.525,1.025-0.85,1.725-1.122c0.529-0.205,1.323-0.45,2.785-0.516c1.582-0.072,2.056-0.087,6.061-0.087s4.48,0.015,6.061,0.087c1.462,0.067,2.257,0.311,2.785,0.516c0.7,0.272,1.2,0.597,1.725,1.122c0.525,0.525,0.85,1.025,1.122,1.725c0.205,0.529,0.45,1.323,0.516,2.785c0.072,1.582,0.087,2.056,0.087,6.061S44.282,36.48,44.21,38.061z M32,24.297c-4.254,0-7.703,3.449-7.703,7.703c0,4.254,3.449,7.703,7.703,7.703c4.254,0,7.703-3.449,7.703-7.703C39.703,27.746,36.254,24.297,32,24.297z M32,37c-2.761,0-5-2.239-5-5c0-2.761,2.239-5,5-5s5,2.239,5,5C37,34.761,34.761,37,32,37z M40.007,22.193c-0.994,0-1.8,0.806-1.8,1.8c0,0.994,0.806,1.8,1.8,1.8c0.994,0,1.8-0.806,1.8-1.8C41.807,22.999,41.001,22.193,40.007,22.193z",
  },
];

export const badges = [
  { src: "/spark/badge-planet.png", alt: "1% for the Planet", width: "26%" },
  { src: "/spark/badge-stripe.webp", alt: "Stripe Climate", width: "32%" },
  {
    src: "/spark/badge-circle.png",
    alt: "Squarespace Circle Gold Partner",
    width: "36%",
  },
];
