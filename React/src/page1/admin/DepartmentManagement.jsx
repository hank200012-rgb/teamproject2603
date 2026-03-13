"use client"

import React, { useState, useEffect } from "react"
import { Building2, Plus, Edit, Trash2, Phone, Mail, MapPin, X } from "lucide-react"
import api from '../../api/api';

export default function DepartmentManagement() {
    const [departments, setDepartments] = useState([])
    const [loading, setLoading] = useState(true)
    const [isDialogOpen, setIsDialogOpen] = useState(false)
    const [editingDept, setEditingDept] = useState(null)

    
    const [formData, setFormData] = useState({
        departName: "",
        departTel: "",
        departMail: "",
        departLocation: ""
    })

    useEffect(() => {
        loadDepartments()
    }, [])

    
    async function loadDepartments() {
        try {
            setLoading(true)
            
            const response = await api.get('/api/departments/list')
            setDepartments(response.data)
            console.log("불러온 부서 데이터:", response.data)
        } catch (error) {
            console.error("部署一覧ロード失敗:", error)
            alert("部署一覧の取得に失敗しました.")
        } finally {
            setLoading(false)
        }
    }

   
    const adminCreateDepartment = async (data) => {
        
        const response = await api.post('/api/departments/add', data)
        return response.data
    }

   
    const adminDeleteDepartment = async (id) => {
        const response = await api.delete(`/api/departments/${id}`)
        return response.data 
    }

    const resetForm = () => {
        setFormData({
            departName: "",
            departTel: "",
            departMail: "",
            departLocation: ""
        })
        setEditingDept(null)
    }

    const handleOpenCreate = () => {
        resetForm()
        setIsDialogOpen(true)
    }

    // 4. 등록 폼 제출 핸들러
    const handleSubmit = async (e) => {
        e.preventDefault()
        console.log("백엔드로 전송하는 데이터:", formData)

        try {
            if (editingDept) {
                alert("修正機能はまだバックエンドAPIが接続されていません.")
            } else {
                await adminCreateDepartment(formData)
            }
            setIsDialogOpen(false)
            loadDepartments() 
        } catch (error) {
            
            const errorMsg = error.response?.data?.message || error.message || "処理に失敗しました."
            alert(errorMsg)
        }
    }

    
    const handleDelete = async (id) => {
        if (!window.confirm("この部署を削除してもよろしいですか？関連社員情報に影響を与える可能性があります.")) return

        try {
            const message = await adminDeleteDepartment(id)
            console.log("削除応答:", message)
            loadDepartments()
        } catch (error) {
            const errorMsg = error.response?.data || error.message || "削除失敗"
            alert(errorMsg)
        }
    }

    return (
        <div className="flex flex-col gap-6 p-6 bg-slate-50 min-h-screen">
            <div className="flex items-center justify-between text-slate-900">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">部署管理</h1>
                    <p className="text-sm text-slate-500 font-medium">Workhub組織の部署を追加し、情報を管理します。</p>
                </div>
                <button
                    onClick={handleOpenCreate}
                    className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-sm transition-all active:scale-95"
                >
                    <Plus className="h-4 w-4" />
                    部署作成
                </button>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-slate-100">
                    <h2 className="text-lg font-bold text-slate-900">部署一覧</h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                        <thead>
                            <tr className="bg-slate-50/50 border-b border-slate-100 text-slate-600">
                                <th className="px-6 py-4 font-bold uppercase tracking-wider">部署名</th>
                                <th className="px-6 py-4 font-bold uppercase tracking-wider">連絡先</th>
                                <th className="px-6 py-4 font-bold uppercase tracking-wider">イメール</th>
                                <th className="px-6 py-4 font-bold uppercase tracking-wider">所在地</th>
                                <th className="px-6 py-4 font-bold uppercase tracking-wider text-right">管理</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {loading ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center text-slate-400">データを読み込み中...</td>
                                </tr>
                            ) : departments.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="px-6 py-12 text-center text-slate-400">登録された部署がありません。</td>
                                </tr>
                            ) : (
                                departments.map((dept, index) => (
                                    <tr key={dept.departNo || dept.DepartNo || index} className="hover:bg-slate-50/50 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2 font-bold text-slate-900">
                                                <Building2 className="h-4 w-4 text-blue-500" />
                                                {dept.departName}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-slate-600">{dept.departTel}</td>
                                        <td className="px-6 py-4 text-slate-600">{dept.departMail}</td>
                                        <td className="px-6 py-4 text-slate-600">{dept.departLocation}</td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex justify-end gap-2">
                                                <button className="p-2 text-slate-400 hover:text-blue-600 transition-all"><Edit className="h-4 w-4" /></button>
                                               
                                                <button 
                                                    onClick={() => handleDelete(dept.departNo || dept.DepartNo)} 
                                                    className="p-2 text-slate-400 hover:text-red-600 transition-all"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {isDialogOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
                    <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">
                        <form onSubmit={handleSubmit}>
                            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                                <h3 className="text-lg font-bold">部署登録</h3>
                                <button type="button" onClick={() => setIsDialogOpen(false)}><X className="h-5 w-5 text-slate-400" /></button>
                            </div>
                            
                            <div className="p-6 space-y-4">
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-700">部署名</label>
                                    <input
                                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:border-slate-900 outline-none"
                                        value={formData.departName}
                                        onChange={e => setFormData({...formData, departName: e.target.value})}
                                        required
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-700">連絡先</label>
                                    <input
                                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:border-slate-900 outline-none"
                                        value={formData.departTel}
                                        onChange={e => setFormData({...formData, departTel: e.target.value})}
                                        required
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-700">イメール</label>
                                    <input
                                        type="email"
                                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:border-slate-900 outline-none"
                                        value={formData.departMail}
                                        onChange={e => setFormData({...formData, departMail: e.target.value})}
                                        required
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-slate-700">所在地</label>
                                    <input
                                        className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:border-slate-900 outline-none"
                                        value={formData.departLocation}
                                        onChange={e => setFormData({...formData, departLocation: e.target.value})}
                                        required
                                    />
                                </div>
                            </div>
                            
                            <div className="p-6 bg-slate-50 flex gap-3">
                                <button type="button" onClick={() => setIsDialogOpen(false)} className="flex-1 py-2.5 bg-white border rounded-xl font-bold">キャンセル</button>
                                <button type="submit" className="flex-1 py-2.5 bg-slate-900 text-white rounded-xl font-bold">登録完了</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    )
}