import { useState } from 'react';
import { Order } from '../App';

interface OrderHistoryProps {
  orders: Order[];
  onReorder: (order: Order) => void;
}

export function OrderHistory({ orders, onReorder }: OrderHistoryProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'in-progress' | 'completed'>('all');

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700';
      case 'in-progress':
        return 'bg-amber-100 text-amber-700';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'cancelled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusText = (status: Order['status']) => {
    switch (status) {
      case 'completed':
        return 'مكتمل';
      case 'in-progress':
        return 'جاري التنفيذ';
      case 'pending':
        return 'قيد الانتظار';
      case 'cancelled':
        return 'ملغي';
      default:
        return status;
    }
  };

  const getServiceName = (type: Order['serviceType']) => {
    switch (type) {
      case 'car':
        return 'غسيل سيارة';
      case 'clothes':
        return 'غسيل ملابس';
      case 'home':
        return 'تنظيف منزل';
    }
  };

  const getServiceIcon = (type: Order['serviceType']) => {
    switch (type) {
      case 'car':
        return '🚗';
      case 'clothes':
        return '👔';
      case 'home':
        return '🏠';
    }
  };

  const sortedOrders = [...orders].sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  // Filter orders based on active filter
  const filteredOrders = sortedOrders.filter(order => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'in-progress') return order.status === 'in-progress' || order.status === 'pending';
    if (activeFilter === 'completed') return order.status === 'completed';
    return true;
  });

  return (
    <div className="p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2">
        <h2 className="text-gray-800 mb-1">طلباتي</h2>
        <p className="text-gray-600">تاريخ جميع طلباتك</p>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        <button 
          onClick={() => setActiveFilter('all')}
          className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-all ${
            activeFilter === 'all' 
              ? 'bg-purple-900 text-amber-400 shadow-sm' 
              : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          الكل ({orders.length})
        </button>
        <button 
          onClick={() => setActiveFilter('in-progress')}
          className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-all ${
            activeFilter === 'in-progress' 
              ? 'bg-purple-900 text-amber-400 shadow-sm' 
              : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          جاري التنفيذ ({orders.filter(o => o.status === 'in-progress' || o.status === 'pending').length})
        </button>
        <button 
          onClick={() => setActiveFilter('completed')}
          className={`px-4 py-2 rounded-lg text-sm whitespace-nowrap transition-all ${
            activeFilter === 'completed' 
              ? 'bg-purple-900 text-amber-400 shadow-sm' 
              : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          مكتملة ({orders.filter(o => o.status === 'completed').length})
        </button>
      </div>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <div className="text-center py-12">
          <span className="text-6xl block mb-4">📦</span>
          <p className="text-gray-600 mb-2">لا توجد طلبات</p>
          <p className="text-sm text-gray-500">ابدأ بطلب خدمة جديدة</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map(order => (
            <div key={order.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{getServiceIcon(order.serviceType)}</span>
                  <div>
                    <p className="text-gray-800 mb-1">{getServiceName(order.serviceType)}</p>
                    <p className="text-sm text-gray-600">{order.date} - {order.time}</p>
                  </div>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full ${getStatusColor(order.status)}`}>
                  {getStatusText(order.status)}
                </span>
              </div>
              
              <div className="mb-3 pb-3 border-b border-gray-100">
                <p className="text-sm text-gray-600 mb-1">📍 {order.address}</p>
                {order.details && (
                  <p className="text-sm text-gray-500 mt-1">💬 {order.details}</p>
                )}
              </div>

              <div className="flex items-center justify-between">
                <p className="text-amber-600">{order.price} ريال</p>
                {order.status === 'completed' && (
                  <button 
                    onClick={() => onReorder(order)}
                    className="text-sm text-purple-900 hover:text-purple-950 px-3 py-1 rounded-lg hover:bg-purple-50 transition-colors"
                  >
                    إعادة الطلب
                  </button>
                )}
                {(order.status === 'pending' || order.status === 'in-progress') && (
                  <button className="text-sm text-gray-600 hover:text-gray-800 px-3 py-1 rounded-lg hover:bg-gray-50 transition-colors">
                    تتبع الطلب
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Summary Card */}
      {orders.length > 0 && (
        <div className="mt-6 bg-gradient-to-r from-purple-900 to-purple-950 rounded-xl p-4 text-amber-400">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm">إجمالي الطلبات</span>
            <span className="text-amber-400">{orders.length}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm">إجمالي الإنفاق</span>
            <span className="text-amber-400">
              {orders.filter(o => o.status === 'completed').reduce((sum, o) => sum + o.price, 0)} ريال
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
