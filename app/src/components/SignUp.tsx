import { useState } from 'react';
import { User } from '../App';
import logoImage from 'figma:asset/bb57f1b5655803252b9afccf6f2514645bc86345.png';

interface SignUpProps {
  onSignUp: (user: User) => void;
  onBack: () => void;
  onPrivacy?: () => void;
  onTerms?: () => void;
}

export function SignUp({ onSignUp, onBack, onPrivacy, onTerms }: SignUpProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!agreedToTerms) {
      alert('يجب الموافقة على شروط الاستخدام وسياسة الخصوصية للمتابعة');
      return;
    }
    
    if (formData.password !== formData.confirmPassword) {
      alert('كلمة المرور غير متطابقة');
      return;
    }

    if (formData.password.length < 6) {
      alert('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return;
    }

    const newUser: User = {
      name: formData.name,
      email: formData.email,
      photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
    };
    
    setTimeout(() => {
      onSignUp(newUser);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 to-purple-950 flex items-center justify-center p-4" dir="rtl">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8">
        <button
          onClick={onBack}
          className="mb-4 text-gray-600 hover:text-gray-800 flex items-center gap-2"
        >
          <span>→</span>
          رجوع
        </button>

        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <img src={logoImage} alt="Golden Star Logo" className="w-20 h-20 object-contain rounded-full bg-white p-3 shadow-lg" />
          </div>
          <h2 className="text-gray-800 mb-2">إنشاء حساب جديد</h2>
          <p className="text-gray-600">انضم إلينا واستمتع بخدماتنا</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-700 mb-2">الاسم الكامل</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="أحمد محمد"
              className="w-full bg-gray-50 rounded-xl py-4 px-6 border border-gray-300 focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-2">البريد الإلكتروني</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="example@email.com"
              className="w-full bg-gray-50 rounded-xl py-4 px-6 border border-gray-300 focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-2">كلمة المرور</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                minLength={6}
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="••••••••"
                className="w-full bg-gray-50 rounded-xl py-4 px-6 border border-gray-300 focus:border-amber-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-1">يجب أن تكون 6 أحرف على الأقل</p>
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-2">تأكيد كلمة المرور</label>
            <input
              type={showPassword ? "text" : "password"}
              required
              minLength={6}
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              placeholder="••••••••"
              className="w-full bg-gray-50 rounded-xl py-4 px-6 border border-gray-300 focus:border-amber-500 focus:outline-none"
            />
          </div>

          {/* Checkbox للموافقة على الشروط */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                required
                checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
                className="mt-1 w-5 h-5 text-amber-600 border-gray-300 rounded focus:ring-amber-500"
              />
              <span className="text-sm text-gray-700 flex-1">
                أوافق على{' '}
                <button 
                  type="button"
                  onClick={onTerms}
                  className="text-amber-600 hover:text-amber-700 underline"
                >
                  شروط الاستخدام
                </button>
                {' '}و{' '}
                <button 
                  type="button"
                  onClick={onPrivacy}
                  className="text-amber-600 hover:text-amber-700 underline"
                >
                  سياسة الخصوصية
                </button>
                {' '}الخاصة بـ Golden Star *
              </span>
            </label>
          </div>

          <button
            type="submit"
            disabled={!agreedToTerms}
            className={`w-full rounded-xl py-4 transition-all shadow-md ${
              agreedToTerms 
                ? 'bg-gradient-to-r from-purple-900 to-purple-950 hover:from-purple-950 hover:to-purple-900 text-amber-400 hover:shadow-lg' 
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            إنشاء الحساب
          </button>
        </form>

        <div className="mt-4 text-center">
          <p className="text-xs text-gray-500">
            بإنشاء حساب، أنت تقر بأن عمرك 18 عاماً أو أكثر
          </p>
        </div>
      </div>
    </div>
  );
}
