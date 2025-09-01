import "./letter.css";

export default function Letter() {
  return (
    <section className="bg-white shadow-2xl rounded-3xl p-10 max-w-3xl mx-auto text-center space-y-6 relative overflow-hidden">
      {/* Yurakcha animatsiya */}
      <div className="heart-animation"></div>

      <h2 className="text-4xl font-extrabold text-pink-600 animate-pulse">
        💌 Nilufar, mening yuragimdagi eng go‘zal qo‘shiq 💌
      </h2>

      <p className="text-lg text-gray-700 leading-relaxed italic">
        Sen mening hayotimga kirgan kundan boshlab,  
        hamma narsa rangli, go‘zal va ma’noli bo‘lib qoldi.  
        Har kuni sen haqingda o‘ylaganimda, qalbimda gul ochiladi. 🌸  
      </p>

      <div className="bg-pink-50 border-l-4 border-pink-400 p-6 rounded-xl shadow-inner">
        <p className="text-xl text-gray-800 leading-relaxed font-serif">
          Nilufar — isming gul kabi, <br/>
          Ko‘nglimda ochilgan bahor kabi. <br/>
          Sen kulganingda, quyosh charog‘on, <br/>
          Sen jim turganingda ham yurakda armon. 💜  
          <br/><br/>
          Men seni kutaman har tong, har oqshom, <br/>
          Qalbim faqat senga atalgan, doim.  
        </p>
      </div>

      <p className="text-lg text-gray-700 leading-relaxed">
        Bu maktub — oddiy so‘zlar emas, balki mening yuragimning tovushi.  
        Agar sen bilsang, men seni qanchalar qadrlashimni,  
        hayotingdagi eng baxtli inson bo‘lar edim. 💖
      </p>

      <h3 className="text-2xl font-bold text-pink-500">
        Men seni bir umr sevaman... 💜
      </h3>
    </section>
  );
}
