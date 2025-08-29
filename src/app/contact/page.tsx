import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import Link from "next/link";
import { Phone } from "lucide-react";

export default function ContactPage() {
  const whatsappMessage = encodeURIComponent("مرحباً! أود الاستفسار بخصوص...");
  const whatsappLink = `https://wa.me/212671227732?text=${whatsappMessage}`;

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <div className="max-w-2xl mx-auto">
            <h1 className="text-5xl font-bold font-headline text-gray-900 mb-4">
              اتصل بنا
            </h1>
            <p className="text-lg text-gray-600 mb-12">
              نحن هنا للمساعدة. تواصل معنا عبر الواتساب لأي استفسارات.
            </p>

            <div className="flex flex-col items-center gap-6">
                <Button
                  asChild
                  size="lg"
                  className="w-full max-w-xs bg-green-500 text-white hover:bg-green-600 transition-colors shadow-lg text-lg py-7"
                >
                  <Link href={whatsappLink} target="_blank">
                    <WhatsAppIcon className="w-6 h-6 ml-3 fill-current" />
                    تواصل معنا عبر الواتساب
                  </Link>
                </Button>
                
                <div className="flex items-center text-gray-700" dir="ltr">
                    <Phone className="w-5 h-5 mr-2 text-green-500"/>
                    <span>+212 671-227732</span>
                </div>
            </div>
            
          </div>
        </div>
      </main>
    </div>
  );
}
