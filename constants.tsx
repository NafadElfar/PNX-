import React from 'react';
import { Product, Benefit, Recipe } from './types';

// Icons
const HeartIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-12 w-12 text-brand-gold"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
);
const ZapIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-12 w-12 text-brand-gold"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
);
const ShieldIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-12 w-12 text-brand-gold"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
);
const LeafIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-12 w-12 text-brand-gold"><path d="M11 20A7 7 0 0 1 4 13V8a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v5a7 7 0 0 1-7 7Zm0 0v-5"/></svg>
);
const GutIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-12 w-12 text-brand-gold"><path d="M12 22c-5 0-9-3.5-9-8s4-8 9-8 9 3.5 9 8-4 8-9 8Z"/><path d="M12 14v2"/><path d="M12 10v2"/><path d="M12 6v2"/><path d="M16 12h2"/><path d="M14 12h-2"/><path d="M10 12H8"/></svg>
);
const BoneIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-12 w-12 text-brand-gold"><path d="M17.5 4.5c-2.5-1-5.5-1-8 0s-5.5 5-8 8 5.5 5 8 8 5.5-1 8 0-2.5-5-2.5-8-2.5-8 2.5-8Z"/></svg>
);
const BrainIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-12 w-12 text-brand-gold"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.98-1.58 2.5 2.5 0 0 1-2-3.42A2.5 2.5 0 0 1 4.5 12V8a2.5 2.5 0 0 1 5-2.5Z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.98-1.58 2.5 2.5 0 0 0 2-3.42A2.5 2.5 0 0 0 19.5 12V8a2.5 2.5 0 0 0-5-2.5Z"/></svg>
);
const SparkleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-12 w-12 text-brand-gold"><path d="M12 2L9 9l-7 2.5L9 14l3 7 3-7 7-2.5L15 9z"/><path d="M18 6l-1.5 3L14 10l2.5 1 1.5 3 1.5-3L22 10l-2.5-1z"/></svg>
);
const BabyIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-12 w-12 text-brand-gold"><path d="M9 12.5c0-1 1.5-3 1.5-3s1.5 2 1.5 3c0 .5-.5 1-1.5 1s-1.5-.5-1.5-1z"/><path d="M12 18.5c-3 0-5-1.5-5-3.5 0-2 2-3.5 5-3.5s5 1.5 5 3.5c0 2-2 3.5-5 3.5z"/><path d="M12 2a2.5 2.5 0 0 1 2.5 2.5c0 3.5-2.5 6-2.5 6s-2.5-2.5-2.5-6C9.5 3.1 10.6 2 12 2z"/><path d="M17 14.5c0 .5.5 1 1.5 1s1.5-.5 1.5-1c0-1-1.5-3-1.5-3s-1.5 2-1.5 3z"/><path d="M5 14.5c0 .5.5 1 1.5 1s1.5-.5 1.5-1c0-1-1.5-3-1.5-3s-1.5 2-1.5 3z"/></svg>
);
const DnaIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-12 w-12 text-brand-gold"><path d="M4 14.5A4.5 4.5 0 0 0 8.5 10a4.5 4.5 0 0 0-4-4.5M20 9.5A4.5 4.5 0 0 0 15.5 14a4.5 4.5 0 0 0 4 4.5"/><path d="m8.5 10-1-1"/><path d="m15.5 14-1-1"/><path d="M4 4.5 8.5 9l4-4"/><path d="m12 14 3.5 4.5 4-4.5"/><path d="M8.5 5s4 4 4 4"/><path d="M11.5 19s-4-4-4-4"/></svg>
);
const GlucoseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-12 w-12 text-brand-gold"><path d="M10.2 2.5c-.2-.3-.5-.5-.8-.5s-.7.2-.9.4l-6 8.3c-.3.4-.4.9-.4 1.4 0 1.5 1.2 2.8 2.8 2.8H7v5.5c0 .8.7 1.5 1.5 1.5s1.5-.7 1.5-1.5V16h1v5.5c0 .8.7 1.5 1.5 1.5s1.5-.7 1.5-1.5V16h1v5.5c0 .8.7 1.5 1.5 1.5s1.5-.7 1.5-1.5V16h.2c1.5 0 2.8-1.2 2.8-2.8 0-.5-.1-1-.4-1.4l-6-8.3c-.2-.2-.5-.4-.9-.4s-.6.2-.8.5z"/></svg>
);


export const PRODUCTS_DATA: Product[] = [
  // تمور (15)
  { id: 1, name: 'تمر سيْوي سيْوي (Siwi Dates)', description: 'تمور من واحة سيوة — جلد رقيق، طعم غني وشهي.', price: 140, imageUrl: 'https://i.ibb.co/Z1b6bzNT/602594-main.jpg' },
  { id: 2, name: 'تمر فريحي (Frehi Dates)', description: 'أصناف فريحي من سيوة — أقل جفافاً، طعم مميز.', price: 120, imageUrl: 'https://i.ibb.co/HDFSpfMF/14-web-1-1024x709.png' },
  { id: 3, name: 'تمر عزّاعي (Azzawi Dates)', description: 'أصناف عزّاعي من سيوة — من الأصناف التقليدية.', price: 130, imageUrl: 'https://i.ibb.co/6RMYW888/507745-main.jpg' },
  { id: 4, name: 'تمر مجـدول الفاخـر الواحات', description: 'صنف مجدول من الواحات الغربية — حجم كبير، ذوق كرامل.', price: 220, imageUrl: 'https://i.ibb.co/TBFxWNf5/507771-main.jpg' },
  { id: 5, name: 'تمر سكري رطب الواحات', description: 'صنف سكري رطب من الواحات — مثالي مع القهوة أو هدية.', price: 160, imageUrl: 'https://i.ibb.co/2rT4NXF/656805-main.jpg' },
  { id: 6, name: 'تمر برني الواحات (Barni Dates)', description: 'صنف برني من الواحات — حلو وقوام مناسب للوجبة الخفيفة.', price: 150, imageUrl: 'https://i.ibb.co/fGyrPG78/Chat-GPT-Image-Jul-25-2025-09-00-31-PM-png.webp' },
  { id: 7, name: 'تمر صقعي الواحات (Segai Dates)', description: 'صنف صقعي من الواحات الغربية — نكهة مميزة.', price: 170, imageUrl: 'https://i.ibb.co/v64HksBp/download-2.jpg' },
  { id: 8, name: 'تمر أمّْزُو الواحات (Amnzou Dates)', description: 'صنف أمّزو من سيوة — نادر وجزء من تراث التمور.', price: 300, imageUrl: 'https://i.ibb.co/HDFSpfMF/14-web-1-1024x709.png' },
  { id: 9, name: 'تمر غزال الواحات (Ghazaal Dates)', description: 'صنف غزال من سيوة — وسط بين القوام الطري والجاف.', price: 280, imageUrl: 'https://i.ibb.co/6RMYW888/507745-main.jpg' },
  { id: 10, name: 'تمر تكدّت الواحات (Takdat Dates)', description: 'صنف تكدّت — طري جداً من الواحات.', price: 290, imageUrl: 'https://i.ibb.co/TBFxWNf5/507771-main.jpg' },
  { id: 11, name: 'تمر صفّوى الواحات (Safwa Dates)', description: 'صنف صفّوى من الواحات — حلو وقوام متميز.', price: 140, imageUrl: 'https://i.ibb.co/2rT4NXF/656805-main.jpg' },
  { id: 12, name: 'تمر رُطَب الواحات (Rutab Dates)', description: 'تمور رطب من الواحات — للذين يحبون الطعم الطري.', price: 180, imageUrl: 'https://i.ibb.co/fGyrPG78/Chat-GPT-Image-Jul-25-2025-09-00-31-PM-png.webp' },
  { id: 13, name: 'تمر عجوة الواحات (Ajwa-style Oasis Dates)', description: 'تمور طراز مُشابه للعجوة لكن من الواحات — طابع أصيل.', price: 200, imageUrl: 'https://i.ibb.co/v64HksBp/download-2.jpg' },
  { id: 14, name: 'تمر مشكّل الواحات (Mixed Oasis Dates)', description: 'خليط من أصناف التمور من الواحات وسيوة في علبة أنيقة.', price: 350, imageUrl: 'https://i.ibb.co/K4XqZ7j/h45za7o-LJYVVJb-Kh-X4-Q3a95bfx-Lo2-RJ1-Ua3-KVt-T3.webp' },
  { id: 15, name: 'تمر سكّري جاف الواحات (Sukkari Dry Oasis Dates)', description: 'صنف سكّري لكن بشكل جاف من الواحات — للمحبين للتمور الجافة.', price: 150, imageUrl: 'https://i.ibb.co/CKkmw5cr/Medjool-osisgold-1170x650.jpg' },

  // زيت زيتون (5)
  { id: 16, name: 'زيت زيتون بكر ممتاز سيوة (Extra Virgin Siwa)', description: 'زيت زيتون بكر ممتاز من أشجار سيوة العتيقة.', price: 420, imageUrl: 'https://i.ibb.co/TMcwnDBX/61rq-Lr9v5y-L-AC-UL600-SR600-600.jpg' },
  { id: 17, name: 'زيت زيتون بكر الواحات (Extra Virgin Oasis)', description: 'زيت زيتون بكر من الواحات الغربية — جودة عالية.', price: 400, imageUrl: 'https://i.ibb.co/7NkzNd96/61zj-Rao2mn-L-AC-UL600-SR600-600.jpg' },
  { id: 18, name: 'زيت زيتون عضوي سيوة (Organic Siwa Olive Oil)', description: 'زيت زيتون عضوي منتج في سيوة — نكهة نقية وأصالة.', price: 450, imageUrl: 'https://i.ibb.co/DHCGwYwC/6175d-TIIYPL-AC-UL600-SR600-600.jpg' },
  { id: 19, name: 'زيت زيتون فلتر الواحات (Filtered Oasis Olive Oil)', description: 'زيت زيتون مفلتر من الواحات — مناسب للسلطات والاستخدام اليومي.', price: 330, imageUrl: 'https://i.ibb.co/dszszLWj/olive-oil-2.webp' },
  { id: 20, name: 'زيت زيتون هدية فاخر سيوة/واحات (Gift Premium Olive Oil)', description: 'علبة هدية من زيت زيتون فاخر من سيوة والواحات — مثالي للهدية.', price: 500, imageUrl: 'https://i.ibb.co/fRwbDwv/500-1.webp' },
];



export const BENEFITS_DATA: Benefit[] = [
  {
    title: 'صحة القلب',
    description: 'زيت الزيتون البكر الممتاز غني بالدهون الأحادية غير المشبعة ومضادات الأكسدة التي تحمي القلب وتقلل من الكوليسترول الضار.',
    icon: <HeartIcon />,
  },
  {
    title: 'مصدر طبيعي للطاقة',
    description: 'التمور غنية بالسكريات الطبيعية مثل الجلوكوز والفركتوز، مما يجعلها وجبة خفيفة مثالية لتعزيز الطاقة بشكل فوري.',
    icon: <ZapIcon />,
  },
  {
    title: 'تقوية المناعة',
    description: 'يحتوي كل من التمر وزيت الزيتون على مضادات أكسدة قوية وفيتامينات تساعد على تعزيز جهاز المناعة وحماية الجسم من الأمراض.',
    icon: <ShieldIcon />,
  },
  {
    title: 'مضاد للالتهابات',
    description: 'يحتوي زيت الزيتون على مركب "الأوليوكانثال" الذي له تأثيرات مضادة للالتهابات تشبه تأثير الإيبوبروفين.',
    icon: <LeafIcon />,
  },
  {
    title: 'صحة الجهاز الهضمي',
    description: 'التمور غنية بالألياف الطبيعية التي تساعد على تحسين عملية الهضم والوقاية من الإمساك، مما يعزز صحة الأمعاء.',
    icon: <GutIcon />,
  },
  {
    title: 'عظام قوية',
    description: 'تحتوي التمور على معادن هامة مثل الكالسيوم والفوسفور والمغنيسيوم، وهي ضرورية للحفاظ على صحة العظام وقوتها.',
    icon: <BoneIcon />,
  },
  {
    title: 'صحة الدماغ',
    description: 'زيت الزيتون غني بالبوليفينول الذي يحمي خلايا الدماغ من الإجهاد التأكسدي ويساعد في تحسين الذاكرة والوظائف الإدراكية.',
    icon: <BrainIcon />,
  },
  {
    title: 'نضارة البشرة والشعر',
    description: 'فيتامين E ومضادات الأكسدة في زيت الزيتون والتمور تساعد على ترطيب البشرة، محاربة علامات الشيخوخة، وتقوية بصيلات الشعر.',
    icon: <SparkleIcon />,
  },
  {
    title: 'مفيد لصحة الحامل',
    description: 'تناول التمر في الأشهر الأخيرة من الحمل قد يساعد في تسهيل عملية الولادة وتقليل الحاجة للطلق الصناعي، كما أنه يمد الجسم بالطاقة.',
    icon: <BabyIcon />,
  },
  {
    title: 'محاربة الجذور الحرة',
    description: 'كلاهما مصدر غني بمضادات الأكسدة التي تحارب الجذور الحرة في الجسم، مما يقلل من خطر الإصابة بالأمراض المزمنة.',
    icon: <ZapIcon />,
  },
  {
    title: 'تنظيم سكر الدم',
    description: 'على الرغم من حلاوتها، تتميز التمور بمؤشر جلايسيمي منخفض، مما يعني أنها لا تسبب ارتفاعًا حادًا في سكر الدم عند تناولها باعتدال.',
    icon: <GlucoseIcon />,
  },
  {
    title: 'خصائص مضادة للسرطان',
    description: 'تشير بعض الدراسات إلى أن المركبات الموجودة في زيت الزيتون والتمر قد تساهم في تثبيط نمو الخلايا السرطانية.',
    icon: <DnaIcon />,
  },
];

export const RECIPES_DATA: Recipe[] = [
    {
        title: 'كرات الطاقة بالتمر والمكسرات',
        category: 'طاقة وحيوية',
        categoryColor: 'brand-gold',
        imageUrl: 'https://i.ibb.co/qL4FFnmd/754c83ae581ff16bd8f9341315c77fc2-w750-h500.jpg',
        description: 'وجبة خفيفة مثالية قبل التمرين أو كبديل صحي للحلويات. سهلة التحضير ومغذية.',
        ingredients: [
            '1 كوب تمر مجدول (منزوع النوى)',
            '1/2 كوب لوز نيء',
            '1/2 كوب جوز',
            '2 ملعقة كبيرة بذور شيا',
            '1 ملعقة كبيرة زيت جوز الهند (اختياري)',
            'رشة ملح',
            'جوز هند مبشور للتغطية'
        ],
        instructions: [
            'ضع جميع المكونات (ما عدا جوز الهند المبشور) في محضر الطعام.',
            'اخلط المكونات حتى تتكون عجينة لزجة ومتماسكة.',
            'شكّل العجينة إلى كرات صغيرة بحجم متساوٍ.',
            'دحرج الكرات في جوز الهند المبشور لتغطيتها بالكامل.',
            'ضع الكرات في الثلاجة لمدة 30 دقيقة على الأقل لتتماسك.',
            'تُحفظ في وعاء محكم الإغلاق في الثلاجة.'
        ]
    },
    {
        title: 'سلطة الكينوا بتتبيلة زيت الزيتون',
        category: 'تخسيس ورشاقة',
        categoryColor: 'green-500',
        imageUrl: 'https://i.ibb.co/Psc4JSky/photo.jpg',
        description: 'وجبة غداء خفيفة ومشبعة، غنية بالبروتين والألياف. تتبيلة زيت الزيتون تضيف نكهة وفوائد صحية.',
        ingredients: [
            '1 كوب كينوا مطبوخة',
            '1 خيار مقطع مكعبات',
            '1 طماطم مقطعة مكعبات',
            '1/4 كوب بقدونس مفروم',
            '1/4 كوب نعناع مفروم',
            'عصير ليمونة واحدة',
            '3 ملاعق كبيرة زيت زيتون بكر ممتاز',
            'ملح وفلفل حسب الرغبة'
        ],
        instructions: [
            'في وعاء كبير، اخلط الكينوا المطبوخة مع الخيار، الطماطم، البقدونس، والنعناع.',
            'في وعاء صغير، اخفق عصير الليمون مع زيت الزيتون والملح والفلفل لعمل التتبيلة.',
            'صب التتبيلة فوق السلطة وقلّب جيدًا حتى تتجانس المكونات.',
            'يمكن تقديمها فورًا أو تركها في الثلاجة لتبرد قليلاً.'
        ]
    },
    {
        title: 'مشروب الكركم والزنجبيل الذهبي',
        category: 'طب بديل',
        categoryColor: 'blue-500',
        imageUrl: 'https://i.ibb.co/gMdLzZ0q/tbl-articles-article-22157-914c8999a2e-e6ac-4c48-85e3-10494fc14211.jpg',
        description: 'مشروب دافئ يعزز المناعة ويحارب الالتهابات. إضافة زيت الزيتون تساعد على امتصاص الكركمين.',
        ingredients: [
            '1 كوب حليب (نباتي أو حيواني)',
            '1 ملعقة صغيرة كركم مطحون',
            '1/2 ملعقة صغيرة زنجبيل مطحون',
            'رشة قرفة',
            'رشة فلفل أسود (لزيادة الامتصاص)',
            '1 ملعقة صغيرة زيت زيتون بكر ممتاز',
            '1-2 تمرة للتحلية (اختياري)'
        ],
        instructions: [
            'ضع الحليب في قدر صغير على نار متوسطة.',
            'أضف الكركم، الزنجبيل، القرفة، والفلفل الأسود. اخفق جيدًا.',
            'إذا كنت تستخدم التمر للتحلية، أضفه الآن.',
            'سخّن المزيج حتى يصبح دافئًا ولكن لا تدعه يغلي.',
            'ارفع القدر عن النار، ثم أضف ملعقة زيت الزيتون واخفق مرة أخرى.',
            'صب المشروب في كوب واستمتع به دافئًا.'
        ]
    },
    {
        title: 'سموثي التمر وزبدة الفول السوداني',
        category: 'طاقة وحيوية',
        categoryColor: 'brand-gold',
        imageUrl: 'https://i.ibb.co/cSrbstP0/d757e0c7bc9268f16a80268e3c8f05f3-png.webp',
        description: 'مشروب كريمي ولذيذ يمنحك دفعة قوية من الطاقة والبروتين لبدء يومك أو بعد التمرين.',
        ingredients: [
            '1 موزة مجمدة',
            '2 تمرة مجدول كبيرة (منزوعة النوى)',
            '1 ملعقة كبيرة زبدة فول سوداني طبيعية',
            '1 كوب حليب من اختيارك',
            '1/2 ملعقة صغيرة قرفة (اختياري)',
            'مكعبات ثلج (اختياري)'
        ],
        instructions: [
            'ضع جميع المكونات في خلاط كهربائي.',
            'اخلط على سرعة عالية حتى يصبح المزيج ناعمًا وكريميًا.',
            'إذا كان المزيج سميكًا جدًا، أضف القليل من الحليب.',
            'صُب السموثي في كوب واستمتع به فورًا.'
        ]
    },
    {
        title: 'دجاج مشوي بتتبيلة زيت الزيتون والأعشاب',
        category: 'تخسيس ورشاقة',
        categoryColor: 'green-500',
        imageUrl: 'https://i.ibb.co/vCWF6LMs/image.jpg',
        description: 'وجبة عشاء صحية وغنية بالبروتين. تتبيلة زيت الزيتون تجعل الدجاج طريًا ومليئًا بالنكهة.',
        ingredients: [
            '2 صدر دجاج (بدون جلد وعظم)',
            '1/4 كوب زيت زيتون بكر ممتاز',
            '2 فص ثوم مهروس',
            '1 ملعقة كبيرة زعتر مجفف',
            '1 ملعقة صغيرة روزماري مجفف',
            'عصير نصف ليمونة',
            'ملح وفلفل أسود'
        ],
        instructions: [
            'في وعاء، اخلط زيت الزيتون، الثوم المهروس، الزعتر، الروزماري، عصير الليمون، الملح، والفلفل.',
            'ضع صدور الدجاج في التتبيلة وتأكد من تغطيتها بالكامل. اتركها لمدة 30 دقيقة على الأقل في الثلاجة.',
            'سخّن الشواية أو مقلاة الشوي على نار متوسطة إلى عالية.',
            'اشوِ الدجاج لمدة 6-8 دقائق على كل جانب أو حتى ينضج تمامًا.',
            'قدمه مع سلطة خضراء أو خضروات مشوية.'
        ]
    },
    {
        title: 'منقوع التمر والليمون لراحة الحلق',
        category: 'طب بديل',
        categoryColor: 'blue-500',
        imageUrl: 'https://i.ibb.co/fzz6tZkz/34-EB268-A-5-C6-E-49-C4-B4-EE-81-EEB0-BEAE6-F.jpgس',
        description: 'علاج طبيعي ومهدئ للسعال والتهاب الحلق، يجمع بين حلاوة التمر وخصائص الليمون المضادة للبكتيريا.',
        ingredients: [
            '3 حبات تمر (مقطعة إلى قطع صغيرة)',
            '1 كوب ماء مغلي',
            '1 شريحة ليمون طازجة',
            '1/2 ملعقة صغيرة زيت زيتون (اختياري لترطيب إضافي)'
        ],
        instructions: [
            'ضع قطع التمر في كوب.',
            'صب الماء المغلي فوق التمر.',
            'غطِّ الكوب واتركه لمدة 10-15 دقيقة حتى يلين التمر ويطلق حلاوته في الماء.',
            'أضف شريحة الليمون وزيت الزيتون (إذا استخدم).',
            'قلّب المزيج واشربه دافئًا.',
            'يمكنك أيضًا تناول قطع التمر الطرية.'
        ]
    }
];


export const COMPANY_INFO = {
    phone: '+201005113857',
    whatsapp: '+201005113857',
    address: 'Online Store',
    socials: {
        facebook: 'https://facebook.com',
        instagram: 'https://instagram.com',
        twitter: 'https://twitter.com'
    }
}