/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import { 
  Menu, X, Book, Laptop, Radio, Download, 
  Mail, Settings, ChevronRight, ArrowLeft, 
  Github, Twitter, Linkedin, MessageSquare,
  Home as HomeIcon, Info, Briefcase, Shield, Search,
  Heart, Share2, Send, Plus, Minus, HelpCircle
} from "lucide-react";

// --- Types ---
type Page = "home" | "about" | "services" | "contact" | "privacy" | "articles" | "article-detail";

interface Article {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  category: "paper" | "digital" | "hybrid";
  date: string;
  image: string;
  author: string;
  likes: number;
}

// --- Mock Data ---
const ARTICLES: Article[] = [
  {
    id: 1,
    title: "سحر الورق في عصر السرعة",
    excerpt: "لماذا لا تزال الكتب الورقية تحتفظ بجاذبيتها؟ استكشاف للتجربة الحسية للقراءة.",
    content: "هنا يكمن سحر الورق، في رائحة الحبر، وملمس الصفحات بين أصابعك. في هذا المقال نغوص في أسرار التعلق بالكتب المادية وكيف تعزز التركيز والذاكرة في عالم مليء بالمشتتات الرقمية. القراءة الورقية ليست مجرد هواية، بل هي طقس تأملي يقطع صلتنا بالضجيج الخارجي ويعيدنا إلى ذواتنا. تخيل نفسك في صباح هادئ، مع كتاب سميك وفنجان قهوة؛ هذا الشعور هو ما تحاول التقنيات الحديثة محاكاته ولكنها لم تصل بعد إلى عمق التجربة الحسية التي تفعلها ذرات الورق الملموسة.",
    category: "paper",
    date: "2024-05-12",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=800",
    author: "سلمان الورقي",
    likes: 124
  },
  {
    id: 2,
    title: "مستقبل القراءة الرقمية",
    excerpt: "تقنيات الحبر الإلكتروني والذكاء الاصطناعي في خدمة القارئ الحديث.",
    content: "من أجهزة الكيندل إلى تطبيقات الهواتف، تطورت القراءة الرقمية لتصبح تجربة غنية. نناقش هنا كيف يغير الذكاء الاصطناعي طريقة تلخيصنا للكتب، وكيف توفر التقنية وصولاً غير مسبوق للمعرفة في أي وقت ومكان. التحول الرقمي ليس عدواً للثقافة، بل هو المسرع الذي تحتاجه المعرفة لتصل للجميع. أجهزة الحبر الإلكتروني الحديثة أصبحت توفر راحة تامة للعين تضاهي الورق، مع ميزات إضافية مثل إمكانية البحث الفوري عن معاني الكلمات ومشاركة المقتبسات بضغطة زر واحدة.",
    category: "digital",
    date: "2024-05-10",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=800",
    author: "رغد الرقمي",
    likes: 89
  },
  {
    id: 3,
    title: "النهج الهجين: أفضل ما في العالمين",
    excerpt: "كيف توازن بين مكتبتك الورقية وتطبيقات القراءة الإلكترونية بذكاء.",
    content: "لماذا نختار طرفاً واحداً بينما يمكننا الحصول على الاثنين؟ القارئ الهجين هو الذي يقرأ الروايات الطويلة ورقياً للاستمتاع، ويستخدم الكتب الصوتية أثناء التنقل، والمراجع الرقمية للبحث السريع. في هذا المقال، نقدم دليلاً عملياً لبناء نظام قراءة هجين يرفع من إنتاجيتك واستيعابك. التوازن هو مفتاح الثقافة المعاصرة، فلكل وسيط مكانه وزمانه الخاص.",
    category: "hybrid",
    date: "2024-05-08",
    image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&q=80&w=800",
    author: "عمر الهجين",
    likes: 210
  },
  {
    id: 4,
    title: "أفضل 5 أجهزة قراءة إلكترونية في 2024",
    excerpt: "مراجعة شاملة لأحدث أجهزة الحبر الإلكتروني في السوق.",
    content: "نسلط الضوء على الأداء، البطارية، ودعم اللغة العربية في أحدث إصدارات كيندل، كوبو، وأونيكس بوكس. هل تستحق الترقية هذا العام؟ إن المنافسة أصبحت شرسة، حيث نرى شاشات ملونة في بعض الأجهزة ودعماً كاملاً للقراءة الليلية الدافئة.",
    category: "digital",
    date: "2024-04-25",
    image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=800",
    author: "رغد الرقمي",
    likes: 56
  },
  {
    id: 5,
    title: "كيف تنظم مكتبتك المنزلية بطريقة فنية؟",
    excerpt: "نصائح ديكور وتنظيم تجعل من ركن القراءة مكاناً ملهماً.",
    content: "المكتبة ليست مجرد رفوف للكتب، بل هي مرآة لروح القارئ. نتعلم كيف نصنف الكتب لونياً أو موضوعياً وكيف نضيف لمسات إضاءة تريح العين. ركن القراءة يجب أن يكون ملاذك الآمن من ضغوط الحياة اليومية.",
    category: "paper",
    date: "2024-04-20",
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=800",
    author: "سلمان الورقي",
    likes: 342
  },
  {
    id: 6,
    title: "ثورة الكتب التفاعلية",
    excerpt: "كيف يغير الوسائط المتعددة طريقة استهلاكنا للمعرفة.",
    content: "الكتاب الرقمي ليس مجرد نصوص، بل هو تجربة غامرة. المراجعات التفاعلية والرسوم المتحركة تجعل التعلم أسهل وأكثر متعة. في هذا المقال نناقش كيف تساهم الكتب التفاعلية في زيادة استيعاب المعلومات لدى القراء الصغار والكبار على حد سواء، وكيف تقدم دوراً حيوياً في تبسيط المفاهيم العلمية المعقدة من خلال الرسوم التوضيحية الحية والمقاطع الصوتية المدمجة.",
    category: "digital",
    date: "2024-04-15",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=800",
    author: "رغد الرقمي",
    likes: 187
  },
  {
    id: 7,
    title: "طقوس القراءة الصباحية",
    excerpt: "لماذا تعتبر قراءة صفحات قليلة صباحاً أفضل بداية ليومك؟",
    content: "هناك سحر خاص في قراءة كتاب ورقي مع بزوغ الفجر. إنها الساعة التي يكون فيها الذهن في أقصى درجات صفائه. نكتشف سوياً كيف يمكن لهدوء الصباح أن يعمق فهمك للنصوص، وكيف يساهم هذا الطقس في تقليل القلق المرتبط ببداية يوم العمل. القراءة في الصباح الباكر هي تمرين ذهني يمنحك هدوءاً داخلياً يمتد لأهم ساعات يومك.",
    category: "paper",
    date: "2024-04-10",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=800",
    author: "سلمان الورقي",
    likes: 224
  }
];

// --- Components ---

const ReadingProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1.5 bg-hybrid-accent z-[60] origin-right"
      style={{ scaleX }}
    />
  );
};

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setTimeout(() => {
      setStatus("success");
      setEmail("");
      setTimeout(() => setStatus("idle"), 3000);
    }, 1500);
  };

  return (
    <section className="py-24 bg-brand-brown relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-5 bg-[url('https://www.transparenttextures.com/patterns/notebook.png')]" />
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <div className="w-16 h-16 bg-brand-gold rounded-2xl flex items-center justify-center mx-auto mb-8 rotate-3 shadow-lg">
          <Send className="text-white" size={32} />
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-display">انضم إلى قبيلة القراء</h2>
        <p className="text-white/60 mb-12 text-lg font-sans">احصل على أفضل المراجعات والبودكاست أسبوعياً مباشرة في بريدك الإلكتروني.</p>
        
        <form onSubmit={handleSubscribe} className="flex flex-col md:flex-row gap-4 max-w-lg mx-auto">
          <input 
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="بريدك الإلكتروني..." 
            className="flex-1 bg-white/10 border border-white/20 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-brand-turquoise transition-colors"
            required
          />
          <button 
            type="submit"
            disabled={status !== "idle"}
            className="bg-brand-gold text-white px-10 py-4 rounded-2xl font-bold hover:bg-[#b8913d] hover:scale-105 transition-all shadow-xl disabled:opacity-50"
          >
            {status === "loading" ? "جاري الارسال..." : status === "success" ? "تم الاشتراك!" : "اشترك الآن"}
          </button>
        </form>
      </div>
    </section>
  );
};

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faqs = [
    { q: "هل المنصة تبيع الكتب الورقية؟", a: "حالياً نحن نعتبر منصة معرفية للمراجعات والإرشاد الثقافي والتحميل الرقمي المسموح، ولسنا دار نشر أو مكتبة بيع." },
    { q: "كيف يمكنني المشاركة بمراجعة كتاب؟", a: "نرحب دوماً بالقراء! يمكنك التواصل معنا عبر نموذج التواصل واقتراح مقالك، وسيقوم فريقنا بمراجعته ونشره." },
    { q: "ما هو أفضل جهاز قراءة تنصحون به؟", a: "يعتمد ذلك على ميزانيتك، ولكن 'كيندل بيبر وايت' يعتبر الخيار الأكثر توازناً لمعظم القراء حالياً." },
    { q: "هل الكتب المتاحة للتحميل قانونية؟", a: "نعم تماماً، نحن نجمع فقط الروابط للكتب التي تندرج تحت الملكية العامة أو المصرح بنشرها رقمياً من مؤلفيها." }
  ];

  return (
    <div className="mt-20 text-right">
      <h3 className="text-3xl font-bold text-paper-ink mb-10 flex items-center gap-3">
        <HelpCircle className="text-hybrid-accent" /> أسئلة شائعة
      </h3>
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="border border-gray-100 rounded-2xl overflow-hidden bg-white shadow-sm">
            <button 
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex justify-between items-center p-6 text-lg font-bold text-paper-ink hover:bg-gray-50 transition-colors"
            >
              <span>{faq.q}</span>
              {openIndex === i ? <Minus size={20} className="text-hybrid-accent" /> : <Plus size={20} className="text-hybrid-accent" />}
            </button>
            <AnimatePresence>
              {openIndex === i && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-6 pb-6 text-gray-500 leading-relaxed"
                >
                  {faq.a}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Components ---

const Navbar = ({ activePage, setPage }: { activePage: Page, setPage: (p: Page) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks: { label: string; value: Page; icon: any }[] = [
    { label: "الرئيسية", value: "home", icon: HomeIcon },
    { label: "المقالات", value: "articles", icon: Book },
    { label: "من نحن", value: "about", icon: Info },
    { label: "الخدمات", value: "services", icon: Briefcase },
    { label: "تواصل معنا", value: "contact", icon: Mail },
    { label: "الخصوصية", value: "privacy", icon: Shield },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? "bg-brand-metallic text-white py-3 shadow-2xl" : "bg-transparent py-6 text-brand-brown"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div 
          className="flex items-center gap-3 cursor-pointer group"
          onClick={() => setPage("home")}
        >
          <div className="w-12 h-12 bg-brand-gold rounded-xl flex items-center justify-center text-white rotate-3 group-hover:rotate-0 transition-all shadow-lg">
            <span className="font-bold text-2xl">W</span>
          </div>
          <span className={`text-2xl font-bold tracking-tighter transition-colors ${scrolled ? "text-white" : "text-brand-brown"}`}>
            ورقي <span className="text-brand-gold">x</span> رقمي
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 font-display font-bold">
          {navLinks.map((link) => (
            <button
              key={link.value}
              onClick={() => setPage(link.value)}
              className={`text-sm uppercase tracking-wider transition-all relative pb-2 group/btn ${
                activePage === link.value ? (scrolled ? "text-brand-gold" : "text-brand-gold") : (scrolled ? "text-white/70 hover:text-white" : "text-brand-brown/70 hover:text-brand-brown")
              }`}
            >
              {link.label}
              <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-brand-gold transition-all duration-300 ${activePage === link.value ? "w-full" : "w-0 group-hover/btn:w-full"}`} />
            </button>
          ))}
          <button 
            onClick={() => setPage("contact")}
            className="bg-brand-gold text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-lg hover:bg-[#b8913d] hover:scale-105 transition-all"
          >
            ابدأ الآن
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className={`md:hidden ${scrolled ? "text-white" : "text-brand-brown"}`} onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="absolute top-full left-0 w-full bg-brand-metallic md:hidden flex flex-col p-8 gap-6 border-t border-white/10"
          >
            {navLinks.map((link) => (
              <button
                key={link.value}
                onClick={() => { setPage(link.value); setIsOpen(false); }}
                className={`flex items-center gap-5 text-xl font-bold ${
                  activePage === link.value ? "text-brand-gold" : "text-white/70"
                }`}
              >
                <link.icon size={24} />
                {link.label}
              </button>
            ))}
            <button 
              onClick={() => { setPage("contact"); setIsOpen(false); }}
              className="mt-4 bg-brand-gold text-white p-4 rounded-xl text-center font-bold"
            >
              ابدأ الآن
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const SectionHero = ({ setPage }: { setPage: (p: Page) => void }) => (
  <section className="relative min-h-[90vh] flex items-center justify-center pt-24 overflow-hidden text-center bg-brand-metallic">
    {/* Cover Block Style */}
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&q=80&w=1920" 
        alt="Hero Background" 
        className="w-full h-full object-cover opacity-20 transition-opacity duration-1000"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-brand-metallic/95 via-transparent to-brand-metallic/95" />
    </div>
    
    <div className="max-w-4xl mx-auto px-6 z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <span className="inline-block bg-brand-gold/20 text-brand-gold px-6 py-2 rounded-full text-xs font-bold tracking-[0.2em] mb-8 uppercase border border-brand-gold/30">
          منصة ورقي x رقمي
        </span>
        <h1 className="text-5xl md:text-7xl font-display font-bold text-white leading-tight mb-8">
          كنوز <span className="text-brand-gold">ورقية</span> <br className="hidden md:block" /> و <span className="text-brand-turquoise">رقمية</span>
        </h1>
        <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto leading-relaxed font-sans">
          نحن نوفر لك الجسر الذي تحتاجه بين عمق الماضي وذكاء المستقبل. اكتشف عالمك المعرفي المتكامل الآن.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <button 
            onClick={() => setPage("articles")}
            className="bg-brand-gold text-white px-10 py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-[#b8913d] hover:-translate-y-1 transition-all shadow-2xl text-lg group"
          >
            استكشف المقالات <ArrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
          </button>
          <button 
            onClick={() => setPage("services")}
            className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-10 py-5 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-white/20 transition-all text-lg"
          >
            استكشف خدماتنا
          </button>
        </div>
      </motion.div>
    </div>

    {/* Scroll Indicator */}
    <motion.div 
      animate={{ y: [0, 10, 0] }}
      transition={{ repeat: Infinity, duration: 2 }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
    >
      <div className="w-1 h-12 rounded-full bg-gradient-to-b from-white/30 to-transparent" />
    </motion.div>
  </section>
);

const CategoryCards = ({ setPage }: { setPage: (p: Page) => void }) => {
  const categories = [
    { title: "كنوز ورقية", icon: Book, color: "bg-white", text: "text-brand-brown", desc: "عبق الورق وتجربة القراءة الكلاسيكية الملموسة.", btn: "bg-brand-gold", btnText: "استكشف الكنوز الورقية" },
    { title: "كنوز رقمية", icon: Laptop, color: "bg-brand-metallic", text: "text-white", desc: "أناقة التقنية وحرية الوصول لآلاف الكتب المتاحة.", btn: "bg-brand-turquoise", btnText: "استكشف العالم الرقمي" },
    { title: "كنوز هجينة", icon: Settings, color: "bg-white", text: "text-brand-brown", desc: "التكامل الأمثل بين ذكاء التكنولوجيا والقيمة المادية.", btn: "bg-brand-gold", btnText: "استكشف النهج الهجين" },
  ];

  return (
    <section className="py-32 bg-paper-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold text-brand-brown mb-6 font-display">📚 أقسام مكتبتنا</h2>
          <div className="w-24 h-1.5 bg-brand-gold mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className={`${cat.color} ${cat.text} p-12 rounded-[2.5rem] shadow-2xl flex flex-col items-center text-center border border-gray-100 hover:scale-[1.02] transition-transform duration-500`}
            >
              <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-8 bg-paper-bg shadow-inner`}>
                <cat.icon size={40} className="text-brand-gold" />
              </div>
              <h3 className="text-3xl font-bold mb-6 font-display">{cat.title}</h3>
              <p className="opacity-70 leading-relaxed mb-10 text-lg">
                {cat.desc}
              </p>
              <button 
                onClick={() => setPage("articles")}
                className={`w-full ${cat.btn} text-white py-4 rounded-xl font-bold text-sm shadow-lg hover:brightness-110 transition-all`}
              >
                {cat.btnText}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const LatestArticles = ({ setPage, setSelectedArticle }: { setPage: (p: Page) => void, setSelectedArticle: (a: Article) => void }) => (
  <section className="py-32 bg-white">
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-center mb-20 gap-8">
        <div className="text-center md:text-right">
          <h2 className="text-5xl font-bold text-brand-brown mb-4 font-display">📰 أحدث المقالات</h2>
          <p className="text-gray-500 text-lg">مواضيع منوعة حول القراءة والتقنية والمجتمع مختارة بعناية.</p>
        </div>
        <button 
          onClick={() => setPage("articles")}
          className="bg-brand-metallic text-white px-8 py-4 rounded-2xl font-bold hover:bg-brand-brown transition-all shadow-xl"
        >
          تصفح جميع المقالات
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {ARTICLES.slice(0, 3).map((article) => (
          <motion.article 
            key={article.id}
            whileHover={{ y: -10 }}
            onClick={() => { setSelectedArticle(article); setPage("article-detail"); }}
            className="bg-paper-bg rounded-[3rem] overflow-hidden shadow-sm border border-brand-gold/10 hover:shadow-2xl transition-all group cursor-pointer"
          >
            <div className="aspect-[4/3] overflow-hidden relative">
              <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute top-6 right-6 bg-brand-gold text-white px-5 py-1.5 rounded-full text-xs font-bold shadow-lg">
                {article.category === 'paper' ? 'ثقافة ورقية' : article.category === 'digital' ? 'نظم رقمية' : 'تكامل هجين'}
              </div>
            </div>
            <div className="p-10">
              <div className="flex items-center gap-3 mb-4 text-xs font-bold text-brand-gold uppercase tracking-widest">
                <span>{article.date}</span>
                <span className="w-1.5 h-1.5 bg-brand-gold rounded-full" />
                <span>{article.author}</span>
              </div>
              <h3 className="text-2xl font-bold text-brand-brown mb-6 leading-tight group-hover:text-brand-gold transition-colors font-display">
                {article.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-8 line-clamp-3">
                {article.excerpt}
              </p>
              <button className="text-brand-metallic font-bold text-sm flex items-center gap-2 group/btn border-b-2 border-brand-gold pb-1 self-start">
                اقرأ المزيد <ArrowLeft size={18} className="group-hover/btn:-translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

const ArticlesPage = ({ setSelectedArticle, setPage }: { setSelectedArticle: (a: Article) => void, setPage: (p: Page) => void }) => {
  const [filter, setFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"newest" | "oldest">("newest");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredArticles = ARTICLES
    .filter(a => {
      const matchesFilter = filter === "all" || a.category === filter;
      const matchesSearch = a.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           a.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === "newest") return new Date(b.date).getTime() - new Date(a.date).getTime();
      return new Date(a.date).getTime() - new Date(b.date).getTime();
    });

  return (
    <div className="pt-40 pb-24 max-w-7xl mx-auto px-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-12 mb-16">
        <div>
          <h2 className="text-5xl font-bold text-brand-brown font-display mb-4">المقالات والبحوث</h2>
          <p className="text-gray-500 text-lg">تحليلات عميقة ونظرات ثاقبة في عالم المعرفة.</p>
        </div>
        
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-6">
          <div className="relative flex-1 md:min-w-[350px]">
            <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text"
              placeholder="ابحث عن مقال..."
              className="w-full bg-white border border-gray-100 shadow-sm rounded-[1.25rem] pr-14 pl-6 py-4 text-brand-brown focus:ring-2 focus:ring-brand-gold/20 focus:border-brand-gold transition-all outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex bg-gray-100 p-1.5 rounded-2xl">
              {["all", "paper", "digital", "hybrid"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
                    filter === cat ? "bg-white text-brand-brown shadow-md" : "text-gray-500 hover:text-brand-brown"
                  }`}
                >
                  {cat === 'all' ? 'الكل' : cat === 'paper' ? 'ورقي' : cat === 'digital' ? 'رقمي' : 'هجين'}
                </button>
              ))}
            </div>

            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-white border border-gray-100 shadow-sm rounded-2xl px-6 py-2.5 text-sm font-bold text-brand-brown outline-none cursor-pointer hover:bg-gray-50 transition-all font-sans"
            >
              <option value="newest">الأحدث أولاً</option>
              <option value="oldest">الأقدم أولاً</option>
            </select>
          </div>
        </div>
      </div>

      {filteredArticles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredArticles.map((article) => (
            <motion.article 
              layout
              key={article.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => { setSelectedArticle(article); setPage("article-detail"); }}
              className="bg-white rounded-[2.5rem] overflow-hidden border border-gray-100 hover:shadow-2xl transition-all group cursor-pointer"
            >
              <div className="aspect-[16/10] overflow-hidden relative">
                <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-6 right-6 bg-brand-gold/90 backdrop-blur-md px-5 py-1.5 rounded-full text-xs font-bold text-white shadow-lg">
                  {article.category === 'paper' ? 'ورقي' : article.category === 'digital' ? 'رقمي' : 'هجين'}
                </div>
              </div>
              <div className="p-10">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-brand-gold/10 flex items-center justify-center text-brand-gold font-bold text-sm">
                    {article.author[0]}
                  </div>
                  <div>
                    <span className="block text-sm font-bold text-brand-brown">{article.author}</span>
                    <span className="block text-xs text-gray-400">{article.date}</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-brand-brown mb-6 group-hover:text-brand-gold transition-colors leading-tight font-display">
                  {article.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-8 line-clamp-2">
                  {article.excerpt}
                </p>
                <div className="flex items-center gap-2 text-brand-gold font-bold text-sm group-hover:gap-4 transition-all">
                  اقرأ المقال <ArrowLeft size={18} />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      ) : (
        <div className="py-32 text-center bg-white rounded-[3rem] border-2 border-dashed border-gray-100">
          <div className="w-24 h-24 bg-gray-50 rounded-3xl flex items-center justify-center mx-auto mb-8">
            <Search size={48} className="text-gray-200" />
          </div>
          <h3 className="text-3xl font-bold text-brand-brown mb-4 font-display">لا توجد نتائج تطابق بحثك</h3>
          <p className="text-gray-500 max-w-md mx-auto">نعتذر، لم نجد أي مقالات تطابق معايير البحث الحالية. جرب استخدام كلمات مفتاحية أخرى.</p>
        </div>
      )}
    </div>
  );
};

const ArticleDetail = ({ article, setPage }: { article: Article, setPage: (p: Page) => void }) => {
  const [liked, setLiked] = useState(false);
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState<{name: string, text: string}[]>([]);

  const handleLike = () => setLiked(!liked);
  const handleComment = (e: FormEvent) => {
    e.preventDefault();
    if (comment.trim()) {
      setComments([{ name: "أنت", text: comment }, ...comments]);
      setComment("");
    }
  };

  return (
    <div className="pt-32 pb-24">
      <ReadingProgressBar />
      <div className="max-w-4xl mx-auto px-6">
        <button 
          onClick={() => setPage("articles")}
          className="flex items-center gap-2 text-gray-400 hover:text-paper-ink font-bold mb-12 transition-colors"
        >
          <ChevronRight size={20} /> العودة للمقالات
        </button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="text-hybrid-accent font-bold text-sm mb-4 block uppercase tracking-widest">
            {article.category === 'paper' ? 'مقالات ورقية' : article.category === 'digital' ? 'ثقافة رقمية' : 'تكامل هجين'}
          </span>
          <h1 className="text-4xl md:text-6xl font-bold text-paper-ink mb-8 leading-tight">
            {article.title}
          </h1>
          
          <div className="flex flex-wrap items-center justify-between gap-6 pb-12 border-b mb-12">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-paper-ink text-white flex items-center justify-center font-bold">
                {article.author[0]}
              </div>
              <div>
                <div className="font-bold text-paper-ink">{article.author}</div>
                <div className="text-sm text-gray-400">كاتب ومحرر ثقافي</div>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
               <button 
                onClick={handleLike}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full border transition-all ${liked ? 'bg-red-50 border-red-200 text-red-500' : 'hover:bg-gray-50 border-gray-100 text-gray-400'}`}
               >
                 <Heart size={20} fill={liked ? 'currentColor' : 'none'} />
                 <span className="font-bold">{article.likes + (liked ? 1 : 0)}</span>
               </button>
               <button className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-gray-100 text-gray-400 hover:bg-gray-50 transition-all">
                 <Share2 size={20} />
                 <span className="font-bold font-sans">مشاركة</span>
               </button>
            </div>
          </div>

          <img src={article.image} alt={article.title} className="w-full h-[500px] object-cover rounded-[3rem] mb-12 shadow-2xl" />

          <div className="prose prose-xl max-w-none text-gray-700 leading-[2.2] text-right rtl space-y-8">
            <p className="text-2xl font-serif italic text-paper-ink border-r-4 border-hybrid-accent pr-8 py-4 bg-gray-50 rounded-l-2xl">
              "{article.excerpt}"
            </p>
            <div className="text-xl">
              {article.content}
            </div>
            
            {/* Interaction Block */}
            <div className="mt-20 border-t pt-20">
              <h3 className="text-3xl font-bold text-paper-ink mb-10">التعليقات والمناقشة</h3>
              <form onSubmit={handleComment} className="mb-12">
                <textarea 
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="أضف تعليقك هنا..." 
                  className="w-full bg-gray-50 border border-gray-100 rounded-3xl p-6 text-lg focus:outline-none focus:ring-2 focus:ring-hybrid-accent transition-all resize-none mb-4"
                  rows={3}
                />
                <button 
                  type="submit"
                  className="bg-paper-ink text-white px-8 py-3 rounded-full font-bold hover:bg-gray-800 transition-colors flex items-center gap-2"
                >
                  نشر التعليق <Send size={18} />
                </button>
              </form>

              <div className="space-y-6">
                {comments.map((c, i) => (
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    key={i} 
                    className="flex gap-4 p-6 bg-white border border-gray-100 rounded-2xl shadow-sm"
                  >
                    <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-500 uppercase">
                      {c.name[0]}
                    </div>
                    <div>
                      <div className="font-bold text-paper-ink mb-1">{c.name}</div>
                      <p className="text-gray-600">{c.text}</p>
                    </div>
                  </motion.div>
                ))}
                <div className="flex gap-4 p-6 bg-white border border-gray-100 rounded-2xl shadow-sm">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-500">M</div>
                  <div>
                    <div className="font-bold text-paper-ink mb-1">محمد</div>
                    <p className="text-gray-600">هذا المقال فعلاً يمس الواقع، التوزان هو ما نحتاجه في حياتنا المعاصرة.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

const About = () => (
  <section className="py-32 bg-white overflow-hidden">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-right"
        >
          <span className="text-brand-gold font-bold text-sm mb-6 block tracking-widest uppercase">قصة المشروع</span>
          <h2 className="text-5xl lg:text-7xl font-bold text-brand-brown mb-10 font-display leading-[1.1]">الرؤية التي بنينا عليها <br /> <span className="text-brand-gold italic">ورقي x رقمي</span></h2>
          <div className="space-y-6 text-xl text-gray-600 leading-relaxed font-sans">
            <p>
              بدأ مشروع "ورقي x رقمي" كفكرة بسيطة في ذهن مجموعة من القراء الشغوفين الذين شعروا بالحيرة بين حبهم لملمس الكتب الورقية وانبهارهم بكفاءة القراءة الرقمية.
            </p>
            <p>
              رؤيتنا تتجاوز مجرد القراءة؛ نحن نبني نظاماً بيئياً ثقافياً حيث تلتقي الأصالة مع الابتكار. نؤمن أن التطور لا يجب أن يعني التخلي عن الجذور، بل يجب أن يقويها.
            </p>
            <p>
              هدفنا هو أن نكون المنصة الأولى في الوطن العربي التي تجمع كل الأدوات التي يحتاجها المثقف المعاصر في مكان واحد.
            </p>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="aspect-square bg-brand-gold/10 rounded-[4rem] rotate-6 absolute inset-0 -z-10" />
          <img 
            src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=800" 
            className="w-full aspect-square object-cover rounded-[3.5rem] shadow-2xl" 
            alt="About Image"
          />
        </motion.div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-24">
        {[
          { icon: Shield, label: "المصداقية الثقافية", val: "100%", desc: "جميع مراجعاتنا مستقلة وموضوعية تماماً." },
          { icon: Book, label: "كتب تمت مراجعتها", val: "550+", desc: "تغطية واسعة من الأدب الكلاسيكي إلى التقنية." },
          { icon: Radio, label: "حلقات بودكاست", val: "150+", desc: "أكثر من 200 ساعة من المحتوى الصوتي الممتع." },
        ].map((item, i) => (
          <motion.div 
            key={i} 
            whileHover={{ y: -10 }}
            className="p-12 bg-white rounded-[3rem] border border-gray-100 shadow-xl text-center flex flex-col items-center"
          >
            <div className="w-16 h-16 bg-brand-gold/10 rounded-2xl flex items-center justify-center mb-8">
              <item.icon className="text-brand-gold" size={32} />
            </div>
            <div className="text-4xl font-bold text-brand-brown mb-3 font-display">{item.val}</div>
            <div className="text-lg font-bold text-brand-gold mb-4 leading-relaxed">{item.label}</div>
            <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-32">
         <h3 className="text-4xl font-bold text-center text-brand-brown mb-20 font-display">الفريق المؤسس</h3>
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {[
              { name: "أحمد كمال", role: "مؤسس القناة الورقية", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200" },
              { name: "ليلى محمود", role: "مديرة المحتوى الرقمي", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200" },
              { name: "سعيد نور", role: "مهندس المنصة الهجينة", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200" },
              { name: "فاطمة علي", role: "منتجة البودكاست", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200" },
            ].map((member, i) => (
              <div key={i} className="text-center group">
                <div className="relative mb-6 inline-block">
                   <div className="absolute inset-0 bg-brand-gold rounded-full scale-0 group-hover:scale-105 transition-transform duration-500 opacity-20" />
                   <img src={member.img} className="w-32 h-32 rounded-full object-cover shadow-xl relative z-10 border-4 border-white" alt={member.name} />
                </div>
                <div className="font-bold text-xl text-brand-brown mb-1 font-display">{member.name}</div>
                <div className="text-brand-gold font-bold text-xs uppercase tracking-widest">{member.role}</div>
              </div>
            ))}
         </div>
      </div>

      <FAQSection />
    </div>
  </section>
);

const Services = () => {
  const items = [
    { title: "مراجعات كتب", icon: Book, desc: "نقد موضوعي وعميق لأحدث الإصدارات الورقية والرقمية، مع ترشيحات مخصصة لكل ذوق.", color: "text-brand-gold" },
    { title: "بودكاست القراء", icon: Radio, desc: "حوارات صوتية ممتعة مع مؤلفين وقراء ملهمين حول عادات القراءة ومستقبل المعرفة.", color: "text-brand-turquoise" },
    { title: "المكتبة الرقمية", icon: Download, desc: "مكتبة رقمية مختارة بعناية لأعمال قانونية ومجانية تثري وعيك دون عناء.", color: "text-brand-gold" },
  ];

  return (
    <section className="py-32 bg-paper-bg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold text-brand-brown mb-6 font-display">🎖️ خدماتنا الثقافية</h2>
          <div className="w-24 h-1.5 bg-brand-gold mx-auto rounded-full" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
              className="p-12 rounded-[3rem] bg-white flex flex-col items-center text-center shadow-xl border border-gray-100 hover:border-brand-gold/30 transition-all"
            >
              <div className={`w-24 h-24 rounded-3xl bg-brand-metallic mb-8 flex items-center justify-center shadow-2xl rotate-3 group-hover:rotate-0 transition-transform`}>
                <item.icon className={item.color} size={48} />
              </div>
              <h3 className="text-3xl font-bold mb-6 font-display text-brand-brown">{item.title}</h3>
              <p className="text-gray-500 leading-relaxed text-lg font-sans">
                {item.desc}
              </p>
              <button className="mt-8 text-brand-gold font-bold flex items-center gap-2 hover:underline">
                معرفة المزيد <ArrowLeft size={20} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section className="py-32 bg-brand-metallic relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-gold opacity-5 blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-turquoise opacity-5 blur-[120px]" />
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-start z-10 relative">
        <div className="text-white">
          <span className="text-brand-gold font-bold text-sm mb-6 block tracking-widest uppercase">تواصل معنا</span>
          <h2 className="text-5xl lg:text-7xl font-bold mb-10 font-display leading-tight">دعنا نتحدث عن <br /> <span className="text-brand-gold">المعرفة</span></h2>
          <p className="text-white/60 text-xl mb-16 max-w-md leading-relaxed font-sans">
            لديك فكرة؟ اقتراح لمراجعة كتاب؟ أو تعاون ثقافي؟ لا تتردد في مراسلتنا، نحن نقرأ كل حرف بعناية فائقة.
          </p>
          
          <div className="space-y-10">
            <div className="flex items-center gap-6 group">
              <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 group-hover:bg-brand-gold/10 group-hover:border-brand-gold transition-all">
                <Mail className="text-brand-gold" size={32} />
              </div>
              <div>
                <div className="text-xs font-bold text-white/40 mb-1 uppercase tracking-widest">بريدنا الإلكتروني</div>
                <div className="text-xl font-bold">hello@wardigital.com</div>
              </div>
            </div>
            <div className="flex items-center gap-6 group">
              <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 group-hover:bg-brand-turquoise/10 group-hover:border-brand-turquoise transition-all">
                <MessageSquare className="text-brand-turquoise" size={32} />
              </div>
              <div>
                <div className="text-xs font-bold text-white/40 mb-1 uppercase tracking-widest">المجتمع الثقافي</div>
                <div className="text-xl font-bold">انضم لغرفة النقاش الحية</div>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="mt-16 p-2 bg-white/5 rounded-3xl border border-white/10 overflow-hidden">
             <div className="h-64 bg-white/10 rounded-2xl flex items-center justify-center relative grayscale group hover:grayscale-0 transition-all cursor-pointer overflow-hidden">
                <img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=800" className="absolute inset-0 w-full h-full object-cover opacity-50" alt="Map" />
                <span className="relative z-10 font-bold text-white bg-brand-metallic/80 px-4 py-2 rounded-lg backdrop-blur-sm">خريطة المقر (الرياض، السعودية)</span>
             </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="bg-white/5 backdrop-blur-3xl p-12 rounded-[3.5rem] border border-white/10 shadow-2xl w-full"
        >
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-sm font-bold text-white/60 mr-2 uppercase tracking-widest">الاسم الكامل</label>
                <input 
                  type="text" 
                  placeholder="مثال: أحمد خالد"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white focus:outline-none focus:border-brand-gold transition-all"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  required
                />
              </div>
              <div className="space-y-3">
                <label className="text-sm font-bold text-white/60 mr-2 uppercase tracking-widest">البريد الإلكتروني</label>
                <input 
                  type="email" 
                  placeholder="email@example.com"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white focus:outline-none focus:border-brand-turquoise transition-all"
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  required
                />
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-sm font-bold text-white/60 mr-2 uppercase tracking-widest">رسالتك</label>
              <textarea 
                placeholder="كيف يمكننا مساعدتك؟"
                className="w-full bg-white/5 border border-white/10 rounded-[2rem] px-6 py-6 text-white focus:outline-none focus:border-brand-gold transition-all min-h-[180px]"
                value={formData.message}
                onChange={e => setFormData({...formData, message: e.target.value})}
                required
              />
            </div>
            <button 
              type="submit" 
              className="w-full bg-brand-gold text-white py-6 rounded-2xl font-bold text-lg hover:bg-[#b8913d] hover:scale-[1.02] transition-all shadow-xl flex items-center justify-center gap-3"
            >
              {submitted ? "تم الإرسال بنجاح!" : "إرسال الرسالة"}
              <Send size={24} />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

const PrivacyPolicy = () => (
  <section className="py-32 bg-paper-bg">
    <div className="max-w-4xl mx-auto px-6">
      <div className="text-center mb-20">
        <h2 className="text-5xl font-bold text-brand-brown font-display mb-6">سياسة الخصوصية</h2>
        <div className="w-24 h-1.5 bg-brand-gold mx-auto rounded-full" />
      </div>
      
      <div className="bg-white p-12 rounded-[3.5rem] shadow-xl border border-gray-100 prose prose-lg text-gray-600 space-y-12 rtl max-w-none">
        <p className="font-bold text-brand-gold inline-block bg-brand-gold/5 px-4 py-1 rounded-full">آخر تحديث: 30 أبريل 2024</p>
        <p className="text-xl leading-relaxed text-brand-brown/80 font-sans">
          نحن في منصة "ورقي x رقمي" نضع حماية خصوصيتك في مقدمة أولوياتنا. تهدف هذه السياسة إلى توضيح كيفية تعاملنا مع البيانات التي قد تنشأ عن تفاعلك مع خدماتنا:
        </p>
        
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-brand-brown font-display border-r-4 border-brand-gold pr-4">1. البيانات التي نجمعها</h3>
          <p className="font-sans leading-relaxed">نقتصر في جمع البيانات على ما تزودنا به طواعية عبر نماذج التواصل (مثل الاسم والبريد الإلكتروني)، وذلك لغرض وحيد وهو الرد على استفساراتك وتقديم الدعم الفني اللازم.</p>
        </div>
        
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-brand-brown font-display border-r-4 border-brand-turquoise pr-4">2. ملفات الارتباط (Cookies)</h3>
          <p className="font-sans leading-relaxed">نستخدم ملفات ارتباط تقنية أساسية فقط لضمان عمل الموقع بكفاءة وسرعة، ولا نقوم باستخدامها لأي أغراض تتبع إعلاني خارج النطاق الفني للمنصة.</p>
        </div>
        
        <div className="space-y-6">
          <h3 className="text-2xl font-bold text-brand-brown font-display border-r-4 border-brand-gold pr-4">3. التزاماتنا تجاهك</h3>
          <p className="font-sans leading-relaxed">نلتزم بعدم بيع أو مشاركة بياناتك مع أي طرف ثالث لأغراض تجارية. أمن معلوماتك هو ركيزة أساسية في بناء جسور الثقة بيننا وبين قراء "ورقي x رقمي".</p>
        </div>

        <div className="mt-12 p-8 bg-brand-metallic rounded-3xl text-white">
           <p className="font-bold mb-4">هل لديك استفسار حول خصوصيتك؟</p>
           <p className="text-white/60 mb-6 font-sans">بإمكانك دائماً مراسلتنا للحصول على مزيد من التوضيحات.</p>
           <button className="text-brand-gold font-bold hover:underline font-display">privacy@wardigital.com</button>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-brand-metallic text-white py-24 border-t border-white/5">
    <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-gold rounded-xl flex items-center justify-center text-white">
            <span className="font-bold text-lg">W</span>
          </div>
          <span className="text-2xl font-bold font-display">ورقي <span className="text-brand-gold">x</span> رقمي</span>
        </div>
        <p className="text-white/50 leading-relaxed font-sans">
          أكبر منصة عربية تجمع بين عراقة القراءة الورقية وحداثة العالم الرقمي. نحن نبني مستقبلاً أفضل للمعرفة.
        </p>
        <div className="flex gap-4 mt-4">
          {[Twitter, Github, Linkedin].map((Icon, i) => (
            <div key={i} className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-white/50 hover:text-brand-gold hover:bg-white/10 cursor-pointer transition-all border border-white/5">
               <Icon size={20} />
            </div>
          ))}
        </div>
      </div>
      
      <div>
        <h4 className="text-xl font-bold mb-8 font-display">روابط سريعة</h4>
        <ul className="flex flex-col gap-4 text-white/60 font-sans">
           <li><a href="#" className="hover:text-brand-gold transition-colors">الرئيسية</a></li>
           <li><a href="#" className="hover:text-brand-gold transition-colors">عن المشروع</a></li>
           <li><a href="#" className="hover:text-brand-gold transition-colors">خدماتنا الثقافية</a></li>
           <li><a href="#" className="hover:text-brand-gold transition-colors">أحدث المقالات</a></li>
        </ul>
      </div>

      <div>
        <h4 className="text-xl font-bold mb-8 font-display">الأقسام</h4>
        <ul className="flex flex-col gap-4 text-white/60 font-sans">
           <li><a href="#" className="hover:text-brand-gold transition-colors">مراجعات الكتب</a></li>
           <li><a href="#" className="hover:text-brand-gold transition-colors">بودكاست القراء</a></li>
           <li><a href="#" className="hover:text-brand-gold transition-colors">المكتبة الرقمية</a></li>
           <li><a href="#" className="hover:text-brand-gold transition-colors">أدوات التقنية</a></li>
        </ul>
      </div>

      <div>
        <h4 className="text-xl font-bold mb-8 font-display">تواصل معنا</h4>
        <p className="text-white/60 mb-6 font-sans">هل لديك استفسار؟ راسلنا في أي وقت، نحن هنا للإجابة.</p>
        <div className="flex items-center gap-3 text-brand-gold font-bold">
           <Mail size={20} />
           <span>hello@wardig.com</span>
        </div>
      </div>
    </div>
    
    <div className="max-w-7xl mx-auto px-6 mt-24 pt-12 border-t border-white/5 text-center text-sm text-white/30 font-sans">
      جميع الحقوق محفوظة © {new Date().getFullYear()} مشروع ورقي x رقمي - صُنع بكل شغف للقراء العرب.
    </div>
  </footer>
);

// --- Main App ---

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [selectedArticle, setSelectedArticle] = useState<Article>(ARTICLES[0]);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch(currentPage) {
      case "home":
        return (
          <>
            <SectionHero setPage={setCurrentPage} />
            <CategoryCards setPage={setCurrentPage} />
            <LatestArticles setPage={setCurrentPage} setSelectedArticle={setSelectedArticle} />
            <Newsletter />
          </>
        );
      case "about": return <About />;
      case "services": return <Services />;
      case "contact": return <Contact />;
      case "privacy": return <PrivacyPolicy />;
      case "articles": return <ArticlesPage setSelectedArticle={setSelectedArticle} setPage={setCurrentPage} />;
      case "article-detail": return <ArticleDetail article={selectedArticle} setPage={setCurrentPage} />;
      default: return <SectionHero setPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar activePage={currentPage} setPage={setCurrentPage} />
      
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Quick Access Sidebar (Global) */}
      <div className="fixed bottom-10 right-10 z-40 hidden lg:block">
        <div className="flex flex-col gap-3">
          <button 
            onClick={() => setCurrentPage("contact")}
            className="w-14 h-14 bg-hybrid-accent text-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
          >
            <MessageSquare size={24} />
          </button>
        </div>
      </div>

      <Footer />
    </div>
  );
}
