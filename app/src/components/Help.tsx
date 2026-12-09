interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  return (
    <div className="p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800"
        >
          <span className="text-2xl">→</span>
        </button>
        <h2 className="text-gray-800">المساعدة والدعم</h2>
      </div>

      <div className="space-y-4">
        {/* Contact Options */}
        <div className="bg-gradient-to-r from-purple-900 to-purple-950 rounded-2xl p-5 text-amber-400 shadow-lg">
          <h3 className="text-amber-400 mb-3">هل تحتاج مساعدة؟</h3>
          <p className="text-sm text-amber-300 mb-4">نحن هنا لمساعدتك على مدار الساعة</p>
          <div className="grid grid-cols-2 gap-3">
            <a href="tel:+966555123456" className="bg-amber-500/20 hover:bg-amber-500/30 backdrop-blur-sm rounded-xl py-3 flex flex-col items-center gap-1 transition-all">
              <span className="text-2xl">📞</span>
              <span className="text-xs text-amber-400">اتصل بنا</span>
            </a>
            <a href="https://wa.me/966555123456" target="_blank" rel="noopener noreferrer" className="bg-amber-500/20 hover:bg-amber-500/30 backdrop-blur-sm rounded-xl py-3 flex flex-col items-center gap-1 transition-all">
              <span className="text-2xl">💬</span>
              <span className="text-xs text-amber-400">واتساب</span>
            </a>
          </div>
        </div>

        {/* FAQ */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-gray-800 mb-3">الأسئلة الشائعة</h3>
          <div className="space-y-3">
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                كيف أطلب خدمة؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                يمكنك طلب الخدمة من خلال الضغط على زر "طلب جديد" في الشريط السفلي، ثم اختيار نوع الخدمة وملء البيانات المطلوبة.
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                كم تستغرق الخدمة؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                تختلف المدة حسب نوع الخدمة. غسيل السيارة يستغرق 30-60 دقيقة، بينما تنظيف المنزل قد يستغرق 2-4 ساعات.
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                هل يمكنني إلغاء الطلب؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                نعم، يمكنك إلغاء الطلب قبل وصول مقدم الخدمة بساعة على الأقل دون أي رسوم.
              </p>
            </details>
            
            <details className="group">
              <summary className="cursor-pointer text-sm text-gray-700 p-3 bg-gray-50 rounded-lg hover:bg-gray-100">
                ما هي طرق الدفع المتاحة؟
              </summary>
              <p className="text-sm text-gray-600 p-3">
                حالياً نوفر الدفع النقدي عند الاستلام. قريباً سنضيف طرق دفع إلكترونية.
              </p>
            </details>
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-gray-800 mb-3">معلومات التواصل</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl">📧</span>
              <div>
                <p className="text-gray-600">البريد الإلكتروني</p>
                <p className="text-gray-800">support@goldenstar.sbs</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl">📱</span>
              <div>
                <p className="text-gray-600">رقم الجوال</p>
                <p className="text-gray-800">+966 555 123 456</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl">🌐</span>
              <div>
                <p className="text-gray-600">الموقع الإلكتروني</p>
                <p className="text-gray-800">https://goldenstar.sbs</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="text-xl">⏰</span>
              <div>
                <p className="text-gray-600">ساعات العمل</p>
                <p className="text-gray-800">24/7 على مدار الساعة</p>
              </div>
            </div>
          </div>
        </div>

        {/* Report Issue */}
        <button className="w-full bg-gradient-to-r from-purple-900 to-purple-950 hover:from-purple-950 hover:to-purple-900 text-amber-400 rounded-xl py-4 transition-all shadow-md">
          الإبلاغ عن مشكلة
        </button>
      </div>
    </div>
  );
}
