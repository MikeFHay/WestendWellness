import { Link } from "react-router";
import { ExternalLink } from "./components/ui/external_link";
import bottle from "./assets/products/bottle.webp";
import socks from "./assets/products/socks.webp";

export function meta() {
  return [
    { title: "Gifts | Westend Wellness" },
    {
      name: "description",
      content:
        "Give the gift of health and exercise with a class pass, membership or gift card from Westend Wellness, Dundee.",
    },
  ];
}

const GIFT_CARD_URL = "https://momence.com/gcc/310814";
const STORE_URL = "https://momence.com/Westend-Wellness/products/310814";

const linkClassName = "text-[#5F6446] underline";

export default function Gifts() {
  return (
    <div className="bg-[#f8f7f3] text-gray-900 text-center text-pretty text-balance">
      <section className="bg-[#5F6446] py-10 px-6 text-white">
        <h1 className="text-4xl font-semibold">Gifts</h1>
      </section>

      <section className="max-w-4xl mx-auto py-10 px-6 p-6">
        <h2 className="text-3xl font-semibold text-[#5F6446] mb-5">
          Give the gift of wellness
        </h2>
        <p className="mt-3 text-lg text-gray-700 leading-relaxed">
          You can gift any <Link to="/memberships" className={linkClassName}>class pass or membership</Link>. Just open the product and click "Gift to a friend".
        </p>
        <p className="mt-3 text-lg text-gray-700 leading-relaxed">
          We also offer{" "}
          <ExternalLink to={GIFT_CARD_URL} className={linkClassName}>
            gift cards
          </ExternalLink>, and you can buy our <ExternalLink to={STORE_URL} className={linkClassName}>products</ExternalLink> including grip socks and water bottles from the studio reception.
        </p>

        <div className="mt-6 flex flex-wrap justify-center items-end gap-12">
          <figure>
            <img src={socks} alt="Westend Wellness grip socks" className="h-48 w-auto mx-auto" />
          </figure>
          <figure>
            <img src={bottle} alt="Westend Wellness water bottle" className="h-48 w-auto mx-auto" />
          </figure>
        </div>
      </section>
    </div>
  );
}
