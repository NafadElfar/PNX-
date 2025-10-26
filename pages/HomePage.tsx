import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO } from '../constants';

const ContactInfoCard: React.FC<{icon: React.ReactNode, title: string, description: string, value: string, href?: string}> = ({icon, title, description, value, href}) => (
  <div className="flex items-start space-x-4 space-x-reverse">
    <div className="flex-shrink-0 bg-brand-gold/10 text-brand-gold p-3 rounded-lg">
      {icon}
    </div>
    <div>
      <h3 className="text-xl font-bold text-brand-primary">{title}</h3>
      <p className="text-brand-secondary mb-1">{description}</p>
      {href ? (
         <a href={href} className="text-xl text-brand-dark-text font-bold tracking-wider hover:text-brand-gold" dir="ltr">
            {value}
        </a>
      ) : (
        <p className="text-lg text-brand-dark-text">{value}</p>
      )}
    </div>
  </div>
);

const HomePage: React.FC = () => {
  return (
    <div className="space-y-16 md:space-y-24 pb-16">
      {/* Hero Section */}
      <section 
        className="relative h-[70vh] bg-cover bg-center text-white flex items-center justify-center"
        style={{ backgroundImage: "url('https://i.ibb.co/p6Zt6b5q/HD-wallpaper-food-olive-oil.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 text-center p-4">
          <h1 className="text-4xl md:text-6xl font-black leading-tight mb-4">جودة الطبيعة الأصيلة</h1>
          <p className="text-lg md:text-2xl mb-8">أفضل أنواع التمور وزيت الزيتون من أراضينا إليكم مباشرة</p>
          <Link to="/products" className="bg-brand-gold text-white font-bold py-3 px-8 rounded-lg text-lg hover:bg-opacity-90 transition-all duration-300">
            تصفح المنتجات
          </Link>
        </div>
      </section>

      {/* About Products Section */}
      <section className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-primary">منتجاتنا: قصة من الجودة</h2>
          <p className="text-brand-secondary mt-4 max-w-3xl mx-auto">
            نؤمن بأن الجودة تبدأ من المصدر. لذلك، نختار لكم بعناية فائقة أفضل محاصيل التمور والزيتون من مزارعنا، لنضمن لكم تجربة فريدة ومذاقًا لا يُنسى.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="rounded-lg overflow-hidden shadow-xl">
            <img src="https://i.ibb.co/Hfv8Bx5Q/UYSEISl-GB8-NUGN5y-MB38-TQsk-MLN5-PGVv-ZQac4-L67.webp" alt="تمور عالية الجودة" className="w-full h-full object-cover" />
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-3 text-brand-dark-text">تمورنا الفاخرة</h3>
            <p className="text-lg leading-relaxed text-brand-secondary">
              من حبات المجدول الغنية بالكراميل إلى السكري الرطب الذي يذوب في الفم، كل حبة تمر تروي حكاية من الأصالة والطعم الغني. نحصدها في أوج نضجها لنقدمها لكم طازجة ومليئة بالفوائد.
            </p>
          </div>
        </div>
        <div className="grid md:grid-cols-2 gap-8 items-center mt-12">
           <div className="order-2 md:order-1">
            <h3 className="text-2xl font-bold mb-3 text-brand-dark-text">زيت الزيتون البكر</h3>
            <p className="text-lg leading-relaxed text-brand-secondary">
              زيتنا هو خلاصة أجود ثمار الزيتون، معصور على البارد ليحتفظ بكل خصائصه الصحية ونكهته القوية. قطرات من الذهب السائل تضيف لمسة من الصحة والمذاق الرائع لأطباقكم.
            </p>
          </div>
          <div className="rounded-lg overflow-hidden shadow-xl order-1 md:order-2">
            <img src="https://i.ibb.co/hRXvWwtT/huile-olive.jpg" alt="زيت زيتون بكر" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Delivery Section */}
      <section className="bg-brand-primary/5 py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-primary mb-4">توصيل لجميع أنحاء مصر</h2>
          <p className="text-lg text-brand-secondary max-w-2xl mx-auto">
            نصلكم أينما كنتم داخل جمهورية مصر العربية. طلبكم يصلكم مغلفًا بعناية لضمان الحفاظ على جودته وطزاجته.
          </p>
        </div>
      </section>
      
      {/* Contact Info Section */}
       <section id="contact" className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-brand-primary">تواصل معنا</h2>
          <p className="text-brand-secondary mt-4 max-w-2xl mx-auto">
            نحن هنا للإجابة على جميع استفساراتكم وتلقي طلباتكم. لا تترددوا في التواصل.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-center bg-white p-8 rounded-lg shadow-lg">
          <div className="space-y-8">
            <ContactInfoCard 
              icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.894 11.892-1.99 0-3.903-.52-5.586-1.459l-6.323 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.886-.001 2.269.655 4.398 1.908 6.166l-.215 1.086 1.057.214z"/></svg>}
              title="واتساب و هاتف"
              description="للطلبات والاستفسارات السريعة"
              value={COMPANY_INFO.phone}
              href={`https://wa.me/${COMPANY_INFO.whatsapp}`}
            />
             <ContactInfoCard 
              icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>}
              value={COMPANY_INFO.address}
            />
          </div>
          <div className="rounded-lg overflow-hidden shadow-xl h-96">
            <img src="https://i.ibb.co/LXSsYWP7/d224174d-e014-4a7f-b0fd-dd1c7a63ea5f.png" alt="تواصل معنا" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;