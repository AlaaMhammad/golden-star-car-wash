import { User } from '../App';
import { useState } from 'react';
import logoImage from 'figma:asset/bb57f1b5655803252b9afccf6f2514645bc86345.png';

interface LoginScreenProps {
  onLogin: (user: User) => void;
  onForgotPassword: () => void;
  onSignUp: () => void;
  onPrivacy?: () => void;
  onTerms?: () => void;
}

export function LoginScreen({ onLogin, onForgotPassword, onSignUp, onPrivacy, onTerms }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  // بيانات الحساب التجريبي
  const DEMO_EMAIL = 'demo@goldenstar.sbs';
  const DEMO_PASSWORD = '123456';

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // التحقق من الحساب التجريبي فقط
    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      const demoUser: User = {
        name: 'محمد أحمد',
        email: DEMO_EMAIL,
        photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
      };
      
      // محاكاة تأخير API
      setTimeout(() => {
        onLogin(demoUser);
      }, 500);
    } else {
      setError('بيانات الدخول غير صحيحة. الرجاء استخدام إنشاء حساب جديد.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 to-purple-950 flex items-center justify-center p-4" dir="rtl">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-8">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <img src={logoImage} alt="Golden Star Logo" className="w-24 h-24 object-contain rounded-full bg-white p-4 shadow-lg" />
          </div>
          <h2 className="text-gray-800 mb-2">جولدن ستار</h2>
          <p className="text-gray-600">خدمات الغسيل والتنظيف بكل سهولة</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          {/* Email */}
          <div>
            <label className="block text-sm text-gray-700 mb-2">البريد الإلكتروني</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@email.com"
              className="w-full bg-gray-50 rounded-xl py-4 px-6 border border-gray-300 focus:border-amber-500 focus:outline-none transition-colors"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm text-gray-700 mb-2">كلمة المرور</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-gray-50 rounded-xl py-4 px-6 border border-gray-300 focus:border-amber-500 focus:outline-none transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="rounded" />
              <span className="text-gray-600">تذكرني</span>
            </label>
            <button type="button" className="text-amber-600 hover:text-amber-700" onClick={onForgotPassword}>
              نسيت كلمة المرور؟
            </button>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-900 to-purple-950 hover:from-purple-950 hover:to-purple-900 text-amber-400 rounded-xl py-4 px-6 transition-all shadow-md hover:shadow-lg"
          >
            تسجيل الدخول
          </button>
        </form>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center">
            <span className="px-4 bg-white text-gray-500 text-sm">أو</span>
          </div>
        </div>

        {/* Sign Up Link */}
        <div className="text-center">
          <p className="text-gray-600 text-sm">
            ليس لديك حساب؟{' '}
            <button className="text-amber-600 hover:text-amber-700" onClick={onSignUp}>
              إنشاء حساب جديد
            </button>
          </p>
        </div>


      </div>
    </div>
  );
}
