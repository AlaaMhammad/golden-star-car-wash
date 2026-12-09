import { useState } from 'react';
import { ServiceType, Order } from '../App';

interface OrderFormProps {
  serviceType: ServiceType;
  onSubmit: (order: Omit<Order, 'id' | 'status'>) => void;
  onCancel: () => void;
}

export function OrderForm({ serviceType, onSubmit, onCancel }: OrderFormProps) {
  const [selectedCarType, setSelectedCarType] = useState<'basic' | 'premium' | 'deluxe'>('premium');
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    address: '',
    details: '',
    price: serviceType === 'car' ? 80 : serviceType === 'clothes' ? 45 : 150
  });

  const serviceName = 
    serviceType === 'car' ? 'غسيل سيارة' : 
    serviceType === 'clothes' ? 'غسيل ملابس' : 
    'تنظيف منزل';

  const serviceIcon = 
    serviceType === 'car' ? '🚗' : 
    serviceType === 'clothes' ? '👔' : 
    '🏠';

  const handleCarTypeChange = (type: 'basic' | 'premium' | 'deluxe') => {
    setSelectedCarType(type);
    const prices = { basic: 50, premium: 80, deluxe: 120 };
    setFormData({ ...formData, price: prices[type] });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      serviceType,
      ...formData
    });
  };

  return (
    <div className="p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-3xl">{serviceIcon}</span>
          <h2 className="text-gray-800">{serviceName}</h2>
        </div>
        <p className="text-gray-600">املأ البيانات لإتمام الطلب</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Date */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">تاريخ الخدمة</label>
          <input
            type="date"
            required
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className="w-full bg-gray-50 rounded-lg px-4 py-3 border border-gray-200 focus:border-amber-500 focus:outline-none"
          />
        </div>

        {/* Time */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">الوقت المفضل</label>
          <select
            required
            value={formData.time}
            onChange={(e) => setFormData({ ...formData, time: e.target.value })}
            className="w-full bg-gray-50 rounded-lg px-4 py-3 border border-gray-200 focus:border-amber-500 focus:outline-none"
          >
            <option value="">اختر الوقت</option>
            <option value="08:00">8:00 صباحاً</option>
            <option value="10:00">10:00 صباحاً</option>
            <option value="12:00">12:00 ظهراً</option>
            <option value="14:00">2:00 مساءً</option>
            <option value="16:00">4:00 مساءً</option>
            <option value="18:00">6:00 مساءً</option>
          </select>
        </div>

        {/* Address */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">العنوان</label>
          <input
            type="text"
            required
            placeholder="أدخل عنوانك بالتفصيل"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            className="w-full bg-gray-50 rounded-lg px-4 py-3 border border-gray-200 focus:border-amber-500 focus:outline-none"
          />
          <button
            type="button"
            className="mt-2 text-sm text-amber-600 hover:text-amber-700 flex items-center gap-1 hidden"
          >
            <span>📍</span>
            استخدام موقعي الحالي
          </button>
        </div>

        {/* Details */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">تفاصيل إضافية (اختياري)</label>
          <textarea
            rows={3}
            placeholder="أي تفاصيل أو ملاحظات خاصة..."
            value={formData.details}
            onChange={(e) => setFormData({ ...formData, details: e.target.value })}
            className="w-full bg-gray-50 rounded-lg px-4 py-3 border border-gray-200 focus:border-amber-500 focus:outline-none resize-none"
          />
        </div>

        {/* Service Options */}
        {serviceType === 'car' && (
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <label className="block text-sm text-gray-700 mb-3">نوع الخدمة</label>
            <div className="space-y-2">
              <label className="flex items-center justify-between p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100">
                <div className="flex items-center gap-2">
                  <input 
                    type="radio" 
                    name="carType" 
                    checked={selectedCarType === 'basic'}
                    onChange={() => handleCarTypeChange('basic')}
                    className="text-amber-600" 
                  />
                  <span className="text-sm">غسيل عادي</span>
                </div>
                <span className="text-sm text-gray-600">50 ريال</span>
              </label>
              <label className="flex items-center justify-between p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100">
                <div className="flex items-center gap-2">
                  <input 
                    type="radio" 
                    name="carType" 
                    checked={selectedCarType === 'premium'}
                    onChange={() => handleCarTypeChange('premium')}
                    className="text-amber-600" 
                  />
                  <span className="text-sm">غسيل شامل مع تلميع</span>
                </div>
                <span className="text-sm text-gray-600">80 ريال</span>
              </label>
              <label className="flex items-center justify-between p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100">
                <div className="flex items-center gap-2">
                  <input 
                    type="radio" 
                    name="carType" 
                    checked={selectedCarType === 'deluxe'}
                    onChange={() => handleCarTypeChange('deluxe')}
                    className="text-amber-600" 
                  />
                  <span className="text-sm">غسيل كامل + تلميع + تعطير</span>
                </div>
                <span className="text-sm text-gray-600">120 ريال</span>
              </label>
            </div>
          </div>
        )}

        {/* Price Summary */}
        <div className="bg-gradient-to-r from-amber-50 to-purple-50 rounded-xl p-4 border border-amber-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-700">السعر الأساسي</span>
            <span className="text-gray-800">{formData.price} ريال</span>
          </div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-700">ضريبة القيمة المضافة</span>
            <span className="text-gray-800">{(formData.price * 0.15).toFixed(2)} ريال</span>
          </div>
          <div className="border-t border-gray-300 pt-2 mt-2">
            <div className="flex items-center justify-between">
              <span className="text-gray-800">المجموع</span>
              <span className="text-amber-600">{(formData.price * 1.15).toFixed(2)} ريال</span>
            </div>
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-3">طريقة الدفع</label>
          <div className="space-y-2">
            <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg cursor-pointer">
              <input type="radio" name="payment" defaultChecked className="text-amber-600" />
              <span className="text-sm">نقداً عند الاستلام</span>
              <span className="mr-auto">💵</span>
            </label>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-xl py-4 transition-colors"
          >
            إلغاء
          </button>
          <button
            type="submit"
            className="flex-1 bg-gradient-to-r from-purple-900 to-purple-950 hover:from-purple-950 hover:to-purple-900 text-amber-400 rounded-xl py-4 shadow-lg hover:shadow-xl transition-all"
          >
            تأكيد الطلب
          </button>
        </div>
      </form>
    </div>
  );
}
