import React, { useEffect, useState } from 'react';
import axios from 'axios';


const Api = () => {

    const [data, setData] = useState([]);


    const fetchData = async () => {
        try {
            const response = await axios.get('https://koreanjson.com/users');
            setData(response.data);
        } catch (error) {
            console.error('Error fetching data:', error);

        }
    };

    useEffect(() => {
        fetchData();
    }, []);



    return (
        <div style={{textAlign: 'center'}}>
            <p>---- ユーザー情報 ----</p>
            {data.map((user) => (
                <ul key={user.id}>

                    <>
                        
                        <li>名前: {user.name}</li>
                        <li>メール: {user.email}</li>
                        <li>電話番号: {user.phone}</li>
                        <li>ウェブサイト: {user.website}</li>
                        <li>地域: {user.province}</li>

                    </>

                </ul>
            ))}
        </div>
    )

}

export default Api;