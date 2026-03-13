import React from 'react';
import api from '../api/api';
import { useNavigate } from 'react-router-dom';





const DeleteButton = ({ boardId }) => {

    const navigate = useNavigate();

    const handleDelete = async () => {
        if (window.confirm("本当に削除しますか？")) {
            try {
                // boardId를 사용합니다.
                await api.delete(`/api/board/${boardId}`);
                alert("掲示物が削除されました。");
                navigate('/dashboard1/board/list');

            } catch (e) {
                console.error(e);
                alert("削除中にエラーが発生しました。");
            }
        }
    }

    return (
        <button onClick={handleDelete} className="text-red-500 hover:text-red-700 hover:underline cursor-pointer">
            <span>削除</span>
        </button>
    )
}

export default DeleteButton;