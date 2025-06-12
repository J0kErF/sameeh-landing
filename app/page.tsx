"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import Image from "next/image"

const translations = {
  he: {
    logoAlt: "סמיח מזגנים לוגו",
    heroTitle: "סמיח מזגנים – מומחים במזגני רכב מאז 2015",
    heroText:
      "פתרונות מיזוג לרכב פרטי, אוטובוסים וציוד כבד. שירותים בפריסה ארצית, אמינות, מהירות ומקצוענות – זה הסיפור שלנו.",
    servicesTitle: "השירותים שלנו",
    services: [
      "התקנת מערכות מזגנים",
      "תיקון תקלות",
      "החלפת פילטרים",
      "תחזוקה תקופתית",
      "מילוי גז",
      "שירותים עונתיים",
      "תיקונים בשטח לציוד כבד ואוטובוסים"
    ],
    aboutTitle: "עלינו",
    aboutText:
      "סמיח מזגנים הוא עסק מוביל הפועל מאז 2015 בעראבה ומספק שירותים מקצועיים לכל סוגי הרכב, כולל ציוד כבד ואוטובוסים. עם ניסיון מצטבר של למעלה מ־30 שנה, אנו מבטיחים ללקוחותינו מענה מהיר, שירות אמין, פתרונות בהתאמה אישית ואחריות מלאה בתיאום מראש.",
    contactTitle: "📞 בקשת שירות או הצעת מחיר",
    contactText:
      "לקבלת שירות מיידי או הצעת מחיר מהירה – ניתן ליצור קשר טלפוני או לשלוח הודעה בוואטסאפ.",
    contactNote:
      "זמינים לשירותך בכל הארץ – לרכב פרטי, משאיות, אוטובוסים וציוד כבד.",
    contactWhatsapp: "📲 שלח וואטסאפ עכשיו",
    contactCall: "📞 חייג עכשיו",
    locationTitle: "📍 איך מגיעים אלינו?",
    locationText: "כביש 804 מול תחנת דלק יעד, עראבה | שירותי שטח לכל הארץ",
    waze: "📍 נווט עם Waze",
    gmaps: "פתח ב-Google Maps"
  },
  en: {
    logoAlt: "Samih AC Logo",
    heroTitle: "Samih AC – Experts in Vehicle Air Conditioning Since 2015",
    heroText:
      "AC solutions for private cars, buses, and heavy equipment. Nationwide service with honesty, speed, and professionalism.",
    servicesTitle: "Our Services",
    services: [
      "AC System Installation",
      "Fault Diagnosis",
      "Filter Replacement",
      "Routine Maintenance",
      "Gas Refill",
      "Seasonal Services",
      "On-site Repairs for Heavy Equipment and Buses"
    ],
    aboutTitle: "About Us",
    aboutText:
      "Samih AC has been serving Israel since 2015 from our garage in Arraba. With over 30 years of hands-on experience, we provide fast, reliable, and professional service for all vehicle types including heavy-duty and buses.",
    contactTitle: "📞 Service Request or Price Quote",
    contactText:
      "For fast service or a price quote – call us directly or send a message on WhatsApp.",
    contactNote:
      "We serve all of Israel – cars, trucks, buses, and heavy machinery.",
    contactWhatsapp: "📲 Message on WhatsApp",
    contactCall: "📞 Call Now",
    locationTitle: "📍 How to Reach Us?",
    locationText: "Route 804, opposite Yaad gas station – Arraba | On-site service nationwide",
    waze: "📍 Navigate with Waze",
    gmaps: "Open in Google Maps"
  }
}

export default function HomePage() {
  const [lang, setLang] = useState<"he" | "en">("he")

  useEffect(() => {
    const stored = localStorage.getItem("lang") as "he" | "en" | null
    if (stored) setLang(stored)
  }, [])

  const t = translations[lang]

  return (
    <div className="space-y-20 text-right">
      {/* Hero Section */}
      <section className="text-center flex flex-col items-center px-4">
        <Image
          src="/logo.png"
          alt={t.logoAlt}
          width={140}
          height={140}
          className="mb-4"
        />
        <h1 className="text-4xl md:text-5xl font-bold text-blue-800 mb-2">{t.heroTitle}</h1>
        <p className="text-lg text-gray-700 max-w-xl">{t.heroText}</p>
      </section>

      {/* Services Overview */}
      <section className="bg-gray-50 py-12 px-4 md:px-12 lg:px-32 rounded-xl">
        <h2 className="text-3xl font-semibold mb-8 text-blue-700 text-center">{t.servicesTitle}</h2>
        <div className="grid md:grid-cols-3 gap-6 text-gray-800">
          {t.services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-4 rounded-lg shadow text-center text-sm md:text-base"
            >
              {service}
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="px-4 md:px-12 lg:px-32 text-gray-700">
        <h2 className="text-3xl font-semibold mb-4 text-blue-700">{t.aboutTitle}</h2>
        <p className="leading-8">{t.aboutText}</p>
      </section>

      {/* Contact Section */}
      <section className="bg-blue-50 p-6 rounded-xl shadow-sm mx-4 md:mx-12 lg:mx-32 text-center">
        <h2 className="text-3xl font-bold mb-6 text-blue-800">{t.contactTitle}</h2>
        <p className="text-gray-700 mb-6 text-lg">{t.contactText}</p>
        <div className="flex flex-col md:flex-row justify-center items-center gap-4">
          <a
            href="https://wa.me/972525332401"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg text-lg shadow-md transition"
          >
            {t.contactWhatsapp}
          </a>
          <a
            href="tel:0525332401"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg text-lg shadow-md transition"
          >
            {t.contactCall}
          </a>
        </div>
        <p className="text-sm text-gray-500 mt-4">{t.contactNote}</p>
      </section>

      {/* Location Section */}
      <section className="px-4 md:px-12 lg:px-32">
        <h2 className="text-3xl font-semibold mb-4 text-blue-700">{t.locationTitle}</h2>
        <p className="text-gray-700 mb-4">{t.locationText}</p>
        <div className="w-full h-[350px] mb-4">
          <iframe
            title="Google Maps - Samih AC"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3388.3409875890293!2d35.33354167609962!3d32.861202171598245!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151c37ff36741d8d%3A0xc4e2c09b39eeafa9!2z15nXkdeZINeV15DXkNeZ15nXnNeV15nXqA!5e0!3m2!1sen!2sil!4v1718205120000!5m2!1sen!2sil"
            width="100%"
            height="100%"
            loading="lazy"
            allowFullScreen
            className="rounded-lg border"
          ></iframe>
        </div>
        <div className="flex flex-col md:flex-row gap-4">
          <a
            href="https://www.waze.com/he/live-map/directions/%D7%A1%D7%9E%D7%99%D7%97-%D7%9E%D7%96%D7%92%D7%A0%D7%99%D7%9D-804-%D7%A2%D7%A8%D7%90%D7%91%D7%94?to=place.w.23134537.231607510.278916"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button className="w-full md:w-auto">{t.waze}</Button>
          </a>
          <a
            href="https://www.google.com/maps/place/%D7%A1%D7%9E%D7%99%D7%97+%D7%9E%D7%96%D7%92%D7%A0%D7%99%D7%9D%E2%80%AD/@32.8612033,35.335473,19z/data=!3m1!4b1!4m6!3m5!1s0x151c37ff36741d8d:0xc4e2c09b39eeafa9!8m2!3d32.8612022!4d35.3361167!16s%2Fg%2F11rsf3p893?entry=ttu&g_ep=EgoyMDI1MDYwOS4xIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline" className="w-full md:w-auto">
              {t.gmaps}
            </Button>
          </a>
        </div>
      </section>
    </div>
  )
}
