import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/api';
import { HiOutlineDocumentText, HiOutlineTag, HiOutlineClipboardList, HiOutlinePencilAlt } from 'react-icons/hi';

const BoardUpdate = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [boardData, setBoardData] = useState({ title: '', content: '', importance: 'NORMAL' });

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const response = await api.get(`/api/board/${id}`);
        setBoardData(response.data);
      } catch (e) { console.error(e); }
    };
    if (id) fetchDetail();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBoardData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/api/board/${id}`, boardData);
      alert("修正されました。");
      navigate(-1);
    } catch (e) { console.error(e); }
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex flex-col items-center py-12 px-4">
      <div className="w-full max-w-3xl">
        <div className="mb-10">
          <h1 className="text-4xl font-black text-gray-900 tracking-tight mb-3 flex items-center">
            <HiOutlinePencilAlt className="mr-4 text-blue-600" /> 掲示物修正
          </h1>
          <p className="text-gray-500 font-medium">お知らせや掲示物の内容を修正します。変更内容は即時反映されます。</p>
        </div>

        <div className="bg-white border border-gray-100 rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.04)] overflow-hidden">
          <div className="p-10 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-8">
              
              <div className="group">
                <label className="flex items-center text-[13px] font-bold text-gray-700 mb-3 ml-1">
                  <HiOutlineDocumentText className="mr-2 text-lg text-gray-400" /> タイトル *
                </label>
                <input
                  type="text"
                  name="title"
                  value={boardData.title || ''}
                  onChange={handleChange}
                  placeholder="タイトルを入力してください"
                  className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:bg-white focus:ring-2 focus:ring-black/5 focus:border-black outline-none transition-all duration-200 text-gray-800 font-medium"
                />
              </div>

              <div className="group">
                <label className="flex items-center text-[13px] font-bold text-gray-700 mb-3 ml-1">
                  <HiOutlineTag className="mr-2 text-lg text-gray-400" /> 重要度設定 *
                </label>
                <select
                  name="importance"
                  value={boardData.importance}
                  onChange={handleChange}
                  className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:bg-white focus:ring-2 focus:ring-black/5 focus:border-black outline-none transition-all duration-200 text-gray-800 font-bold appearance-none cursor-pointer"
                >
                  <option value="NORMAL">一般お知らせ (Normal)</option>
                  <option value="HIGH">緊急お知らせ (High Priority)</option>
                </select>
              </div>

              <div className="group">
                <label className="flex items-center text-[13px] font-bold text-gray-700 mb-3 ml-1">
                  <HiOutlineClipboardList className="mr-2 text-lg text-gray-400" /> 詳細内容 *
                </label>
                <textarea
                  name="content"
                  value={boardData.content || ''}
                  onChange={handleChange}
                  rows="10"
                  placeholder="修正する内容を入力してください..."
                  className="w-full px-6 py-5 bg-gray-50 border border-gray-200 rounded-[24px] focus:bg-white focus:ring-2 focus:ring-black/5 focus:border-black outline-none transition-all duration-200 text-gray-800 font-medium resize-none leading-relaxed"
                />
              </div>

              <div className="flex flex-col md:flex-row gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-2xl h-16 flex items-center justify-center transition-all font-bold active:scale-[0.98]"
                >
                  キャンセルして戻る
                </button>
                <button
                  type="submit"
                  className="flex-[2] bg-black hover:bg-gray-800 text-white rounded-2xl h-16 flex items-center justify-center transition-all active:scale-[0.98] shadow-xl shadow-black/10 group"
                >
                  <span className="text-lg font-black mr-2">掲示物修正完了</span>
                  <HiOutlinePencilAlt className="text-xl group-hover:rotate-12 transition-transform" />
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="text-center mt-12 mb-20 text-gray-300 font-bold text-xs uppercase tracking-[0.3em]">
          Notice Management System
        </div>
      </div>
    </div>
  );
};

export default BoardUpdate;