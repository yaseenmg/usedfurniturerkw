export default function UsedFurnitureKuwaitLandingPage() {
  const phone = "94941186";
  const whatsappLink = `https://wa.me/965${phone}?text=${encodeURIComponent("السلام عليكم، أريد بيع أثاث مستعمل")}`;
  const callLink = `tel:${phone}`;

  const categories = [
    "غرف نوم مستعملة",
    "غرف نوم أطفال",
    "جلسات وانتريهات مستعملة",
    "أنتيكات وتحف مستعملة",
    "مكيفات مستعملة",
    "غسالات وثلاجات مستعملة",
    "أجهزة كهربائية منزلية متنوعة",
    "أثاث منزلي ومكتبي وفندقي",
  ];

  const areas = {
    "محافظة حولي": ["حولي", "السالمية", "سلوى", "مشرف", "بيان", "الشعب البحري", "الرميثية"],
    "محافظة العاصمة": ["الشامية", "الشعب", "الدسمة", "الدعية", "القادسية", "بنيد القار", "كيفان", "قرطبة", "الروضة", "النزهة"],
    "محافظة الأحمدي": ["الأحمدي", "الفحيحيل", "العقيلة", "المنقف", "المهبولة", "هدية", "أبو حليفة", "الفنطاس", "صباح السالم"],
    "محافظة الفروانية": ["الفروانية", "صباح الناصر", "العمرية", "جليب الشيوخ", "الرحاب", "العارضية", "الفردوس", "خيطان"],
    "محافظة مبارك الكبير": ["صباح السرة", "القصور", "المسيلة", "القرين", "أبو فطيرة", "الفنيطيس"],
    "محافظة الجهراء": ["الجهراء", "الصليبية", "تيماء", "النسيم", "الواحة", "العيون"],
  };

  return (
    <div dir="rtl" className="min-h-screen bg-slate-50 text-slate-900">
      <header className="relative overflow-hidden bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-700 text-white">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_white,_transparent_35%)]" />
        <div className="max-w-7xl mx-auto px-6 py-8 flex items-center justify-between gap-4">
          <div>
            <div className="text-2xl md:text-3xl font-black">📞 شراء اثاث مستعمل بالكويت 94941186</div>
            <div className="text-white/80 mt-1 text-sm md:text-base">نشتري بأعلى الأسعار في جميع مناطق الكويت</div>
          </div>
          <div className="hidden md:flex gap-3">
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="bg-white text-emerald-900 px-5 py-3 rounded-2xl font-bold shadow-lg hover:scale-105 transition">واتساب مباشر</a>
            <a href={callLink} target="_self" className="bg-emerald-500 px-5 py-3 rounded-2xl font-bold shadow-lg hover:scale-105 transition">اتصال مباشر</a>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 pb-16 pt-6 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="inline-flex bg-white/15 border border-white/20 rounded-full px-4 py-2 text-sm mb-5">
              خدمة سريعة • تقييم عادل • دفع فوري
            </span>
            <h1 className="text-4xl md:text-6xl font-black leading-tight">
              نشتري الأثاث المستعمل <span className="text-emerald-200">بأعلى سعر</span> في الكويت
            </h1>
            <p className="mt-6 text-lg md:text-xl text-white/85 leading-8">
              شراء كافة الأغراض المنزلية المستعملة من غرف النوم والجلسات وغرف نوم الأطفال والانتريهات والأنتيكات والمكيفات
              والأجهزة الكهربائية المستعملة مثل الغسالات والثلاجات وكافة الأجهزة الأخرى.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="bg-white text-emerald-900 px-6 py-4 rounded-2xl font-extrabold text-center shadow-xl hover:scale-[1.02] transition">
                تواصل واتساب 94941186
              </a>
              <a href={callLink} target="_self" className="bg-emerald-500 text-white px-6 py-4 rounded-2xl font-extrabold text-center shadow-xl hover:scale-[1.02] transition">
                اتصال مباشر 94941186
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              "شراء غرف النوم",
              "شراء المكيفات",
              "شراء الأجهزة الكهربائية",
              "شراء الانتريهات والأنتيكات",
            ].map((item) => (
              <div key={item} className="bg-white/10 backdrop-blur-md border border-white/15 rounded-3xl p-6 shadow-2xl">
                <div className="text-xl font-extrabold">{item}</div>
                <div className="mt-3 text-white/75 text-sm leading-7">خدمة سريعة في جميع مناطق الكويت مع تقييم فوري وسعر مناسب.</div>
              </div>
            ))}
          </div>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-3 gap-6">
          {[
            { title: "أفضل الأسعار", desc: "نقيّم الأثاث والأجهزة المستعملة بشكل عادل ونقدم أعلى سعر ممكن." },
            { title: "خدمة في كل الكويت", desc: "نصل إلى جميع المحافظات والمناطق بسرعة وسهولة دون تعقيد." },
            { title: "دفع فوري", desc: "نضمن سرعة التنفيذ والدفع نقدًا أو عبر التحويل بعد الاتفاق مباشرة." },
          ].map((feature) => (
            <div key={feature.title} className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200">
              <h2 className="text-2xl font-black text-emerald-900">{feature.title}</h2>
              <p className="mt-4 text-slate-600 leading-8">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900">من نحن</h2>
            <p className="mt-6 text-slate-700 leading-9 text-lg">
              لدينا محلات شراء اثاث مستعمل بالكويت 94941186، ونقوم من خلالها ببيع وشراء الأثاث المستعمل بخبرة طويلة تمتد لسنوات
              في السوق الكويتي. قدمنا خدماتنا لعدد كبير من العملاء ونسعى دائمًا لتقديم خدمة مميزة تجعلنا الخيار الأول عند الرغبة في بيع أو شراء الأثاث المستعمل.
            </p>
            <p className="mt-5 text-slate-700 leading-9 text-lg">
              ندرك أن بيع الأثاث المستعمل يحتاج إلى سرعة في التنفيذ وشفافية في التقييم، لذلك نقدم تجربة سهلة وسريعة
              تضمن لك الحصول على أفضل قيمة ممكنة مقابل أثاثك أو أجهزتك المستعملة.
            </p>
          </div>

          <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200 shadow-sm">
            <h3 className="text-2xl font-black text-emerald-900">ماذا نشتري؟</h3>
            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              {categories.map((item) => (
                <div key={item} className="rounded-2xl bg-white border border-slate-200 px-4 py-4 font-semibold text-slate-700">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <h2 className="text-3xl md:text-4xl font-black">خدمتنا تشمل جميع مناطق الكويت</h2>
            <p className="mt-3 text-slate-600 text-lg">نغطي جميع المحافظات والمدن لتقديم خدمة شراء اثاث مستعمل بالكويت 94941186 بسهولة وسرعة.</p>
          </div>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="bg-emerald-700 text-white px-6 py-4 rounded-2xl font-bold shadow-lg">اطلب التقييم الآن</a>
        </div>

        <div className="mt-10 grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {Object.entries(areas).map(([governorate, cities]) => (
            <div key={governorate} className="bg-white rounded-3xl p-7 shadow-sm border border-slate-200">
              <h3 className="text-2xl font-black text-emerald-900">{governorate}</h3>
              <div className="mt-5 flex flex-wrap gap-3">
                {cities.map((city) => (
                  <span key={city} className="bg-emerald-50 text-emerald-900 border border-emerald-100 rounded-full px-4 py-2 font-medium text-sm">
                    {city}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-900 text-white py-16">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-black leading-tight">نشتري الأثاث المستعمل بأعلى سعر في الكويت</h2>
          <p className="mt-5 text-white/75 text-lg leading-8">
            تواصل الآن للحصول على تقييم سريع وخدمة موثوقة في أي منطقة داخل الكويت.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="bg-emerald-500 px-7 py-4 rounded-2xl font-extrabold text-lg shadow-xl hover:scale-[1.02] transition">
              واتساب 94941186
            </a>
            <a href={callLink} target="_self" className="bg-white text-slate-900 px-7 py-4 rounded-2xl font-extrabold text-lg shadow-xl hover:scale-[1.02] transition">
              اتصال مباشر 94941186
            </a>
          </div>
        </div>
      </section>

      <footer className="bg-black text-white/75 py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="font-bold">شراء اثاث مستعمل بالكويت 94941186</div>
          <div className="text-sm">جميع الحقوق محفوظة • رقم التواصل: 94941186</div>
        </div>
      </footer>
    </div>
  );
}
