import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/api';
import { HiSpeakerphone } from 'react-icons/hi';


const BoardAdd = () => {
    const navigate = useNavigate();
    const [board, setBoard] = useState({
        title: '',
        content: '',
        importance: '',
    });


    const handleChange = (e) => {
        setBoard({
            ...board,
            [e.target.name]: e.target.value
        });
    };

    const handleAdd = async (e) => {
        e.preventDefault();

        if (!board.title || !board.content) {
            alert("タイトルと内容は必須です。");
            return;
        }
        try {
            await api.post("/api/board/add", board);
            alert("掲示物登録完了");
            navigate('/dashboard1/board/list');
        } catch (e) {
            console.error(e);
            alert("登録失敗: " + (e.response?.data || "エラーが発生しました"));
        }
    };

    return (
        <div className='min-h-screen bg-[#F9FAFB] flex flex-col items-center py-12 px-4'>
            <div className='w-full max-w-3xl'>
                <div className='mb-10'>
                    <h1 className="text-4xl font-black text-gray-900 tracking-tight mb-3 flex items-center">
                        <HiSpeakerphone className="mr-4 text-blue-600" /> お知らせ登録
                    </h1>
                    <p className="text-gray-500 font-medium">全社員に伝える新しいお知らせを作成します。</p>
                </div>

                <div className='bg-white border border-gray-100 rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.04)] overflow-hidden'>
                    <div className='p-10 md:p-12'>
                        <form onSubmit={handleAdd} className="space-y-8">

                            <div className="group">
                                <label className="block text-[13px] font-bold text-gray-700 mb-3 ml-1 transition-colors group-focus-within:text-blue-600">
                                    タイトル *
                                </label>
                                <input
                                    type="text"
                                    name="title"
                                    value={board.title}
                                    onChange={handleChange}
                                    placeholder="タイトルを入力してください"
                                    required
                                    className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:bg-white focus:ring-2 focus:ring-blue-500/10 focus:border-blue-600 outline-none transition-all duration-200 font-medium"
                                />
                            </div>

                            <div className="group">
                                <label className="block text-[13px] font-bold text-gray-700 mb-3 ml-1">
                                    重要度設定 *
                                </label>
                                <select
                                    name="importance"
                                    value={board.importance}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-6 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:bg-white focus:ring-2 focus:ring-blue-500/10 focus:border-blue-600 outline-none transition-all duration-200 font-bold text-gray-700 appearance-none cursor-pointer"
                                >
                                    <option value="">重要度を選択してください</option>
                                    <option value="HIGH">🚨 高い（緊急お知らせ）</option>
                                    <option value="NORMAL">📅 普通（一般お知らせ）</option>
                                    <option value="LOW">💬 低い（参考事項）</option>
                                </select>
                            </div>

                            <div className="group">
                                <label className="block text-[13px] font-bold text-gray-700 mb-3 ml-1 transition-colors group-focus-within:text-blue-600">
                                    詳細内容 *
                                </label>
                                <textarea
                                    name="content"
                                    value={board.content}
                                    onChange={handleChange}
                                    required
                                    rows={10}
                                    placeholder="お知らせの内容を詳しく記入してください..."
                                    className="w-full px-6 py-5 bg-gray-50 border border-gray-200 rounded-[24px] focus:bg-white focus:ring-2 focus:ring-blue-500/10 focus:border-blue-600 outline-none transition-all duration-200 font-medium leading-relaxed resize-none"
                                />
                            </div>

                            <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100 flex items-center">
                                <span className="text-blue-600 mr-3">📢</span>
                                <p className="text-sm text-blue-700 font-medium">
                                    お知らせ登録後、全社員のダッシュボードに即時表示されます。
                                </p>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-black hover:bg-gray-800 text-white rounded-2xl h-16 flex items-center justify-center transition-all active:scale-[0.98] shadow-xl shadow-black/10 group mt-10"
                            >
                                <span className="text-lg font-black mr-2">お知らせ登録完了</span>
                                <HiSpeakerphone className="text-xl group-hover:rotate-10 transition-transform" />
                            </button>
                        </form>
                    </div>
                </div>

                <div className="text-center mt-12 mb-20 text-gray-300 font-bold text-xs uppercase tracking-[0.3em]">
                    Internal Communication Management
                </div>
            </div>
        </div>
    );
};

export default BoardAdd;