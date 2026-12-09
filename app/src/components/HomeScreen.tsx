import { Order } from '../App';

interface HomeScreenProps {
  onSelectService: () => void;
  onViewHistory: () => void;
  onViewProfile: () => void;
  orders: Order[];
}

export function HomeScreen({ onSelectService, onViewHistory, orders }: HomeScreenProps) {
  const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'in-progress');

  return (
    <div className="p-4 pb-24" dir="rtl">
      {/* Header */}
      <div className="mb-6 mt-2">
        <h1 className="text-gray-800 mb-1">مرحباً بك 👋</h1>
        <p className="text-gray-600">كيف يمكننا خدمتك اليوم؟</p>
      </div>

      {/* Active Orders */}
      {pendingOrders.length > 0 && (
        <div className="mb-6">
          <h3 className="text-gray-800 mb-3">الطلبات الحالية</h3>
          <div className="space-y-3">
            {pendingOrders.map(order => (
              <div key={order.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">
                      {order.serviceType === 'car' ? '🚗' : order.serviceType === 'clothes' ? '👔' : '🏠'}
                    </span>
                    <div>
                      <p className="text-gray-800">
                        {order.serviceType === 'car' ? 'غسيل سيارة' : order.serviceType === 'clothes' ? 'غسيل ملابس' : 'تنظيف منزل'}
                      </p>
                      <p className="text-sm text-gray-600">{order.date} - {order.time}</p>
                    </div>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full ${
                    order.status === 'in-progress' ? 'bg-amber-100 text-amber-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {order.status === 'in-progress' ? 'جاري التنفيذ' : 'قيد الانتظار'}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2">{order.address}</p>
                <div className="flex items-center justify-between">
                  <p className="text-amber-600">{order.price} ريال</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Services Grid */}
      <div className="mb-6">
        <h3 className="text-gray-800 mb-3">خدماتنا</h3>
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={onSelectService}
            className="bg-gradient-to-br from-purple-900 to-purple-950 text-amber-400 rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            <span className="text-3xl block mb-2">🚗</span>
            <span className="text-sm">غسيل سيارة</span>
          </button>
          
          <button
            onClick={onSelectService}
            className="bg-gradient-to-br from-amber-500 to-amber-600 text-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            <span className="text-3xl block mb-2">👔</span>
            <span className="text-sm">غسيل ملابس</span>
          </button>
          
          <button
            onClick={onSelectService}
            className="bg-gradient-to-br from-purple-700 to-purple-800 text-amber-400 rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            <span className="text-3xl block mb-2">🏠</span>
            <span className="text-sm">تنظيف منزل</span>
          </button>
        </div>
      </div>

      {/* Special Offers */}
      <div className="mb-6">
      </div>

      {/* Quick Stats */}
      <div className="mb-6">
        <h3 className="text-gray-800 mb-3">إحصائياتك</h3>
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
            <p className="text-2xl text-purple-900 mb-1">{orders.length}</p>
            <p className="text-xs text-gray-600">إجمالي الطلبات</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
            <p className="text-2xl text-green-600 mb-1">{orders.filter(o => o.status === 'completed').length}</p>
            <p className="text-xs text-gray-600">طلبات مكتملة</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
            <p className="text-2xl text-amber-600 mb-1">
              {orders.filter(o => o.status === 'completed').reduce((sum, o) => sum + o.price, 0)}
            </p>
            <p className="text-xs text-gray-600">ريال تم إنفاقه</p>
          </div>
        </div>
      </div>
    </div>
  );
}
