import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/api';

import { HiUserAdd, HiOutlineIdentification, HiOutlineUser, HiOutlineOfficeBuilding, HiOutlineMail, HiOutlinePhone, HiOutlineCalendar } from 'react-icons/hi';

function Register() {
  const navigate = useNavigate();

  const [inputs, setInputs] = useState({
    employeeNo: '',
    name: '',
    password: '1111',
    departNo: '',
    position: '',
    email: '',
    phone: '',
    joinDate: ''
  });

  const handleChange = (e) => {
    setInputs({
      ...inputs,
      [e.target.name]: e.target.value
    });
  };

  const handleRegister = async () => {
    if (!inputs.employeeNo || !inputs.name || !inputs.joinDate) {
      alert("社番、名前、入社日は必須です！");
      return;
    }

    try {
      await api.post('/api/admin/register', inputs);
      alert(`[${inputs.name}] 社員登録が完了しました！`);
      window.location.reload();
    } catch (err) {
      console.error(err);
      alert("登録失敗: " + (err.response?.data || "エラー発生"));
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex flex-col items-center py-12 px-4">
      <div className="w-full max-w-3xl">
        <div className="mb-10">
          <h1 className="text-4xl font-black text-gray-900 tracking-tight mb-3 flex items-center">
            <HiUserAdd className="mr-4 text-blue-600" /> 社員登録
          </h1>
          <p className="text-gray-500 font-medium">システムに新しいメンバーを追加します。すべての情報は人事記録として管理されます。</p>
        </div>

        {/* 등록 폼 카드 */}
        <div className="bg-white border border-gray-100 rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.04)] overflow-hidden">
          {/* 내부 패딩 섹션 */}
          <div className="p-10 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
              
              {/* 社番 */}
              <InputGroup
                label="社員番号 *"
                name="employeeNo"
                value={inputs.employeeNo}
                onChange={handleChange}
                placeholder="8桁の数字を入力"
                icon={<HiOutlineIdentification />}
              />

              {/* 名前 */}
              <InputGroup
                label="氏名 *"
                name="name"
                value={inputs.name}
                onChange={handleChange}
                placeholder="本名を入力"
                icon={<HiOutlineUser />}
              />

              {/* 部署 */}
              <InputGroup
                label="部署コード"
                name="departNo"
                value={inputs.departNo}
                onChange={handleChange}
                placeholder="例) 1"
                icon={<HiOutlineOfficeBuilding />}
              />

              {/* 役職 */}
              <InputGroup
                label="役職"
                name="position"
                value={inputs.position}
                onChange={handleChange}
                placeholder="例) 社員、代理"
                icon={<HiOutlineUser />}
              />

              {/* メール */}
              <InputGroup
                label="メール"
                name="email"
                type="email"
                value={inputs.email}
                onChange={handleChange}
                placeholder="company@mail.com"
                icon={<HiOutlineMail />}
              />

              {/* 連絡先 */}
              <InputGroup
                label="連絡先"
                name="phone"
                value={inputs.phone}
                onChange={handleChange}
                placeholder="090-0000-0000"
                icon={<HiOutlinePhone />}
              />

              {/* 入社日 (Full Width) */}
              <div className="md:col-span-2">
                <InputGroup
                  label="入社日 *"
                  name="joinDate"
                  type="date"
                  value={inputs.joinDate}
                  onChange={handleChange}
                  icon={<HiOutlineCalendar />}
                />
              </div>
            </div>

            {/* 案内テキスト */}
            <div className="mt-10 p-4 bg-blue-50 rounded-2xl border border-blue-100 flex items-center">
              <span className="text-blue-600 mr-3">💡</span>
              <p className="text-sm text-blue-700 font-medium">
                初期パスワードは <span className="font-bold underline">1111</span> に自動設定されます。ログイン後の変更をお勧めします。
              </p>
            </div>

            {/* 登録ボタン */}
            <button
              onClick={handleRegister}
              className="w-full mt-10 bg-black hover:bg-gray-800 text-white rounded-2xl h-16 flex items-center justify-center transition-all active:scale-[0.98] shadow-xl shadow-black/10 group"
            >
              <span className="text-lg font-black mr-2">社員登録完了</span>
              <HiUserAdd className="text-xl group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* 하단 푸터 */}
        <div className="text-center mt-12 mb-20 text-gray-300 font-bold text-xs uppercase tracking-[0.3em]">
          Human Resources Management System
        </div>
      </div>
    </div>
  );
}

/**
 * 모던한 디자인의 입력 그룹 컴포넌트
 */
function InputGroup({ label, name, value, onChange, placeholder, type = "text", icon }) {
  return (
    <div className="flex flex-col">
      <label className="text-[13px] font-black text-gray-400 uppercase tracking-wider mb-3 ml-1">
        {label}
      </label>
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-300 group-focus-within:text-black transition-colors">
          {icon}
        </div>
        <input
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full pl-11 pr-4 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-black focus:ring-4 focus:ring-black/5 outline-none transition-all font-bold text-gray-800 placeholder:text-gray-300 text-sm"
        />
      </div>
    </div>
  );
}

export default Register;