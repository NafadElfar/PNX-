import React from 'react';
import { COMPANY_INFO } from '../constants';

const SocialIcon: React.FC<{ href: string, children: React.ReactNode }> = ({ href, children }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="text-brand-secondary hover:text-brand-gold transition-colors">
        {children}
    </a>
);

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-primary text-white mt-16">
      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-right">
          <div>
             <h3 className="text-xl font-bold mb-4">
               <span className="text-brand-gold font-black">PNX</span> للتمور
            </h3>
            <p className="text-brand-secondary">جودة الطبيعة بين يديك. نقدم لكم أجود أنواع التمور وزيت الزيتون المصري الأصيل.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4 text-white">تواصل معنا</h3>
            <ul className="space-y-2 text-brand-secondary">
              <li><a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-brand-gold">{COMPANY_INFO.phone}</a></li>
              <li>{COMPANY_INFO.address}</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4 text-white">تابعنا</h3>
            <div className="flex justify-center md:justify-start space-x-6 space-x-reverse mt-2">
                <SocialIcon href={COMPANY_INFO.socials.facebook}>
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
                </SocialIcon>
                <SocialIcon href={COMPANY_INFO.socials.instagram}>
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.024.06 1.378.06 3.808s-.012 2.784-.06 3.808c-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.024.048-1.378.06-3.808.06s-2.784-.013-3.808-.06c-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.048-1.024-.06-1.378-.06-3.808s.012-2.784.06-3.808c.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 016.345 2.525c.636-.247 1.363-.416 2.427-.465C9.795 2.013 10.149 2 12.315 2zm0 1.623c-2.387 0-2.71.01-3.66.052-1.004.046-1.59.206-2.028.375a3.272 3.272 0 00-1.18 1.18c-.169.438-.329 1.024-.375 2.028-.042.95-.052 1.273-.052 3.66s.01 2.71.052 3.66c.046 1.004.206 1.59.375 2.028a3.272 3.272 0 001.18 1.18c.438.169 1.024.329 2.028.375.95.042 1.273.052 3.66.052s2.71-.01 3.66-.052c1.004-.046 1.59-.206 2.028-.375a3.272 3.272 0 001.18-1.18c.169-.438.329-1.024-.375-2.028.042-.95.052-1.273.052-3.66s-.01-2.71-.052-3.66c-.046-1.004-.206-1.59-.375-2.028a3.272 3.272 0 00-1.18-1.18c-.438-.169-1.024-.329-2.028-.375C15.026 3.633 14.7 3.623 12.315 3.623zM12 8.118a3.882 3.882 0 110 7.764 3.882 3.882 0 010-7.764zm0 1.623a2.259 2.259 0 100 4.518 2.259 2.259 0 000-4.518zm4.492-3.232a.862.862 0 111.724 0 .862.862 0 01-1.724 0z" clipRule="evenodd" /></svg>
                </SocialIcon>
                <SocialIcon href={COMPANY_INFO.socials.twitter}>
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" /></svg>
                </SocialIcon>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-brand-secondary/50 pt-6 text-center text-brand-secondary">
          <p>&copy; {new Date().getFullYear()} PNX للتمور. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;