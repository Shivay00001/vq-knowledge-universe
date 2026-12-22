import Link from "next/link";
import { PageHeader } from "@/components/ui";

const updated = "22 December 2026";

export default function PrivacyPage() {
  return (
    <main className="anim-page">
      <PageHeader
        back={{ href: "/", label: "Universe" }}
        eyebrow="Privacy"
        title="Privacy policy"
        subtitle="English and Hindi. The app keeps your work on your device."
      />

      <article className="px-5 pb-6 text-[13.5px] leading-relaxed text-muted">
        <p className="border-y border-line py-3 font-mono text-[10px] uppercase tracking-[0.1em] text-faint">
          Last updated: {updated}
        </p>

        <h2 className="mt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-gold">English</h2>

        <p className="mt-3">
          Knowledge Universe is a reading and research app for a 40-volume book project. It has no account, no
          advertising and no analytics. The Android app does not request the Internet permission, so it cannot send
          data anywhere.
        </p>

        <h3 className="mt-5 font-serif text-[19px] leading-tight text-parchment">What the app stores</h3>
        <p className="mt-2">
          The app saves your reading progress, personal notes, chapter steps, page counts, streak, research queue and
          the last opened note on your own device. On Android this is the app&apos;s private storage. On the web it is
          the browser&apos;s local storage under the key <span className="font-mono text-[12px] text-parchment">ku.v1</span>.
          This information stays on that device.
        </p>

        <h3 className="mt-5 font-serif text-[19px] leading-tight text-parchment">What the app sends</h3>
        <p className="mt-2">
          Nothing. There is no server, no login and no cloud sync. The app makes no third-party request. It does not
          collect your name, email, location, contacts, files, device identifiers or usage data.
        </p>

        <h3 className="mt-5 font-serif text-[19px] leading-tight text-parchment">Downloads</h3>
        <p className="mt-2">
          If you tap a download link, your browser opens a file from this site. That request is an ordinary web
          request to the host. The app itself does not make this request.
        </p>

        <h3 className="mt-5 font-serif text-[19px] leading-tight text-parchment">Children</h3>
        <p className="mt-2">
          The app is a general reference work. It is not directed at children under 13 and collects no data from any
          user, including children.
        </p>

        <h3 className="mt-5 font-serif text-[19px] leading-tight text-parchment">Delete your data</h3>
        <p className="mt-2">
          Open Plan → Settings and tap Reset progress to clear the saved record. On the web you can also clear site
          data for this site. Uninstalling the Android app removes its private storage. Because no data leaves the
          device, there is no server copy to delete.
        </p>

        <h3 className="mt-5 font-serif text-[19px] leading-tight text-parchment">Contact</h3>
        <p className="mt-2">
          For a privacy question, open an issue on the public support page or use the developer contact shown on the
          Google Play listing.
        </p>

        <div className="deva-body mt-8 border-t border-line pt-6">
          <h2 className="font-deva text-[15px] uppercase tracking-[0.14em] text-gold">हिंदी</h2>

          <p className="mt-3">
            नॉलेज यूनिवर्स एक पठन और शोध ऐप है। इसमें खाता, विज्ञापन और एनालिटिक्स नहीं है। Android ऐप इंटरनेट की
            अनुमति नहीं मांगता, इसलिए यह कहीं भी डेटा नहीं भेज सकता।
          </p>

          <h3 className="font-deva mt-5 text-[20px] leading-tight text-parchment">ऐप क्या रखता है</h3>
          <p className="mt-2">
            ऐप आपकी पठन प्रगति, निजी नोट्स, अध्याय के चरण, पेज की गिनती, स्ट्रीक, शोध सूची और अंतिम खुला नोट आपके
            ही डिवाइस पर सहेजता है। Android पर यह ऐप की निजी स्टोरेज है। वेब पर यह ब्राउज़र की लोकल स्टोरेज में{" "}
            <span className="font-mono text-[12px] text-parchment">ku.v1</span> नाम से रहता है। यह जानकारी उसी डिवाइस
            पर रहती है।
          </p>

          <h3 className="font-deva mt-5 text-[20px] leading-tight text-parchment">ऐप क्या भेजता है</h3>
          <p className="mt-2">
            कुछ नहीं। कोई सर्वर, लॉगिन या क्लाउड सिंक नहीं है। ऐप किसी तीसरे पक्ष से कोई अनुरोध नहीं करता। यह आपका
            नाम, ईमेल, स्थान, संपर्क, फाइल, डिवाइस पहचान या उपयोग डेटा नहीं लेता।
          </p>

          <h3 className="font-deva mt-5 text-[20px] leading-tight text-parchment">डाउनलोड</h3>
          <p className="mt-2">
            डाउनलोड लिंक दबाने पर आपका ब्राउज़र इस साइट से फाइल लेता है। यह एक सामान्य वेब अनुरोध है। ऐप खुद यह
            अनुरोध नहीं करता।
          </p>

          <h3 className="font-deva mt-5 text-[20px] leading-tight text-parchment">बच्चे</h3>
          <p className="mt-2">
            यह एक सामान्य संदर्भ ऐप है। यह 13 वर्ष से कम बच्चों के लिए नहीं बनाया गया है और किसी भी उपयोगकर्ता से
            डेटा नहीं लेता।
          </p>

          <h3 className="font-deva mt-5 text-[20px] leading-tight text-parchment">अपना डेटा मिटाएं</h3>
          <p className="mt-2">
            Plan → Settings में Reset progress दबाएं। वेब पर इस साइट का साइट डेटा भी मिटा सकते हैं। Android ऐप
            हटाने पर उसकी निजी स्टोरेज मिट जाती है। डेटा डिवाइस से बाहर नहीं जाता, इसलिए सर्वर पर मिटाने के लिए
            कुछ नहीं है।
          </p>

          <h3 className="font-deva mt-5 text-[20px] leading-tight text-parchment">संपर्क</h3>
          <p className="mt-2">
            गोपनीयता के प्रश्न के लिए Google Play लिस्टिंग में दिए डेवलपर संपर्क का उपयोग करें।
          </p>
        </div>
      </article>

      <p className="px-5 pb-8">
        <Link
          href="/download"
          className="inline-flex min-h-[44px] items-center font-mono text-[10px] uppercase tracking-[0.1em] text-gold"
        >
          ← Downloads and Play build
        </Link>
      </p>
    </main>
  );
}
