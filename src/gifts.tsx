import { Link } from "react-router";
import { ExternalLink } from "./components/ui/external_link";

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

const MOMENCE_URL = "https://momence.com/u/westend-wellness-iidzU6";
const GIFT_CARD_URL = "https://momence.com/gcc/310814";

const linkClassName = "text-[#5F6446] underline";
const buttonClassName =
  "inline-block rounded-full bg-[#5F6446] px-5 py-2 font-semibold text-white transition-colors hover:bg-[#4b4f37] text-box-trim supports-text-box:py-3.5";

export default function Gifts() {
  return (
    <div className="bg-[#f8f7f3] text-gray-900">
      <section className="bg-[#5F6446] py-10 px-6 text-center text-white">
        <h1 className="text-4xl font-semibold">Gifts</h1>
      </section>

      <section className="max-w-4xl mx-auto py-10 px-6 p-6 text-center">
        <h2 className="text-3xl font-semibold text-[#5F6446] mb-5">
          Give the gift of wellness
        </h2>
        <p className="mt-3 text-lg text-gray-700 leading-relaxed text-pretty">
          You can gift any <Link to="/memberships" className={linkClassName}>class pass or membership</Link>. Just open the product and click "Gift to a friend".
        </p>
        <p className="mt-3 text-lg text-gray-700 leading-relaxed">
          We also offer{" "}
          <ExternalLink to={GIFT_CARD_URL} className={linkClassName}>
            gift cards
          </ExternalLink>
        </p>
      </section>
    </div>
  );
}
