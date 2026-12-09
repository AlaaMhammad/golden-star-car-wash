import { ServiceType } from '../App';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
}

export function ServiceSelection({ onSelectService }: ServiceSelectionProps) {
  const services = [
    {
      id: 'car' as ServiceType,
      name: 'غسيل سيارة',
      icon: '🚗',
      description: 'غسيل داخلي وخارجي مع تلميع',
      price: 'من 50 ريال',
      color: 'from-purple-900 to-purple-950',
      features: ['غسيل خارجي', 'غسيل داخلي', 'تلميع', 'تنظيف الجنوط']
    },
    {
      id: 'clothes' as ServiceType,
      name: 'غسيل ملابس',
      icon: '👔',
      description: 'غسيل وكي للملابس الرسمية والعادية',
      price: 'من 30 ريال',
      color: 'from-amber-500 to-amber-600',
      features: ['غسيل جاف', 'كي احترافي', 'توصيل سريع', 'عناية خاصة']
    },
    {
      id: 'home' as ServiceType,
      name: 'تنظيف منزل',
      icon: '🏠',
      description: 'تنظيف شامل للمنزل بفريق محترف',
      price: 'من 100 ريال',
      color: 'from-purple-700 to-purple-800',
      features: ['تنظيف الأرضيات', 'تنظيف النوافذ', 'تنظيف المطبخ', 'تنظيف الحمامات']
    }
  ];

  return (
    <div className="p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2">
        <h2 className="text-gray-800 mb-1">اختر الخدمة</h2>
        <p className="text-gray-600">اختر نوع الخدمة التي تحتاجها</p>
      </div>

      <div className="space-y-4">
        {services.map(service => (
          <div
            key={service.id}
            onClick={() => onSelectService(service.id)}
            className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer active:scale-98 border border-gray-100"
          >
            <div className={`bg-gradient-to-r ${service.color} p-6 text-amber-400`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{service.icon}</span>
                  <div>
                    <h3 className="text-amber-400 mb-1">{service.name}</h3>
                    <p className="text-sm text-amber-300">{service.description}</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-amber-300">{service.price}</p>
                <button className="bg-amber-500/20 hover:bg-amber-500/30 px-4 py-2 rounded-lg text-sm transition-colors text-amber-400">
                  اطلب الآن ←
                </button>
              </div>
            </div>
            
            <div className="p-4">
              <p className="text-sm text-gray-600 mb-3">المميزات:</p>
              <div className="grid grid-cols-2 gap-2">
                {service.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm text-gray-700">
                    <span className="text-amber-500">✓</span>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 bg-amber-50 rounded-xl p-4 border border-amber-100">
        <div className="flex items-start gap-3">
          <span className="text-2xl">💡</span>
          <div>
            <p className="text-sm text-gray-700 mb-1">نصيحة</p>
            <p className="text-xs text-gray-600">
              يمكنك حجز أكثر من خدمة واحدة والحصول على خصم إضافي
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
