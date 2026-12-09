import { useState } from 'react';

interface SettingsProps {
  onBack: () => void;
  onLogout?: () => void;
}

export function Settings({ onBack, onLogout }: SettingsProps) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const handleDeleteAccount = () => {
    setShowDeleteConfirm(true);
  };

  const confirmDeleteAccount = () => {
    // حذف جميع البيانات من localStorage
    localStorage.removeItem('orders');
    localStorage.removeItem('user');
    
    // إظهار رسالة تأكيد
    alert('تم حذف حسابك وجميع بياناتك بنجاح. سيتم تسجيل خروجك الآن.');
    
    // تسجيل الخروج
    if (onLogout) {
      onLogout();
    }
    
    setShowDeleteConfirm(false);
  };

  const cancelDeleteAccount = () => {
    setShowDeleteConfirm(false);
  };

  return (
    <div className="p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800"
        >
          <span className="text-2xl">→</span>
        </button>
        <h2 className="text-gray-800">الإعدادات</h2>
      </div>

      <div className="space-y-4">
        {/* Notifications */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-gray-800 mb-3">الإشعارات</h3>
          <div className="space-y-3">
            <label className="flex items-center justify-between">
              <span className="text-sm text-gray-700">إشعارات الطلبات</span>
              <input type="checkbox" defaultChecked className="w-5 h-5 text-amber-600 rounded" />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-sm text-gray-700">إشعارات العروض</span>
              <input type="checkbox" defaultChecked className="w-5 h-5 text-amber-600 rounded" />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-sm text-gray-700">إشعارات البريد الإلكتروني</span>
              <input type="checkbox" className="w-5 h-5 text-amber-600 rounded" />
            </label>
          </div>
        </div>

        {/* Language */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-gray-800 mb-3">اللغة</h3>
          <select className="w-full bg-gray-50 rounded-lg py-3 px-4 border border-gray-200 focus:border-amber-500 focus:outline-none">
            <option value="ar">العربية</option>
            <option value="en">English</option>
          </select>
        </div>

        {/* Privacy */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-gray-800 mb-3">الخصوصية</h3>
          <div className="space-y-3">
            <label className="flex items-center justify-between">
              <span className="text-sm text-gray-700">مشاركة الموقع</span>
              <input type="checkbox" defaultChecked className="w-5 h-5 text-amber-600 rounded" />
            </label>
            <label className="flex items-center justify-between">
              <span className="text-sm text-gray-700">حفظ سجل الطلبات</span>
              <input type="checkbox" defaultChecked className="w-5 h-5 text-amber-600 rounded" />
            </label>
          </div>
        </div>

        {/* App Info */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-gray-800 mb-3">معلومات التطبيق</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">الإصدار</span>
              <span className="text-gray-800">1.0.0</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">آخر تحديث</span>
              <span className="text-gray-800">2024-11-29</span>
            </div>
          </div>
        </div>

        {/* Data Management */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-gray-800 mb-3">إدارة البيانات</h3>
          <div className="space-y-3">
            <button className="w-full bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-lg py-3 transition-all border border-gray-200 text-sm">
              تصدير بياناتي
            </button>
            <button className="w-full bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-lg py-3 transition-all border border-gray-200 text-sm">
              مسح ذاكرة التخزين المؤقت
            </button>
          </div>
        </div>

        {/* Delete Account - Highlighted */}
        <div className="bg-red-50 rounded-xl p-4 shadow-sm border border-red-200">
          <h3 className="text-red-800 mb-2">حذف الحساب</h3>
          <p className="text-xs text-red-600 mb-3 leading-relaxed">
            تحذير: حذف الحساب سيؤدي إلى إزالة جميع بياناتك نهائياً بما في ذلك سجل الطلبات والمعلومات الشخصية. هذا الإجراء لا يمكن التراجع عنه.
          </p>
          <button 
            onClick={handleDeleteAccount}
            className="w-full bg-red-600 hover:bg-red-700 text-white rounded-lg py-3 transition-all shadow-sm hover:shadow-md"
          >
            حذف حسابي نهائياً
          </button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" dir="rtl">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">⚠️</span>
              </div>
              <h3 className="text-gray-900 mb-2">تأكيد حذف الحساب</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                هل أنت متأكد أنك تريد حذف حسابك؟
              </p>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <p className="text-xs text-red-800 mb-2">
                <strong>سيتم حذف البيانات التالية نهائياً:</strong>
              </p>
              <ul className="text-xs text-red-700 space-y-1 mr-4">
                <li>• جميع المعلومات الشخصية</li>
                <li>• سجل الطلبات الكامل</li>
                <li>• الإعدادات والتفضيلات</li>
                <li>• جميع البيانات المحفوظة</li>
              </ul>
              <p className="text-xs text-red-900 mt-3">
                <strong>لا يمكن التراجع عن هذا الإجراء!</strong>
              </p>
            </div>

            <div className="space-y-3">
              <button
                onClick={confirmDeleteAccount}
                className="w-full bg-red-600 hover:bg-red-700 text-white rounded-xl py-3 transition-all"
              >
                نعم، احذف حسابي نهائياً
              </button>
              <button
                onClick={cancelDeleteAccount}
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl py-3 transition-all"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
