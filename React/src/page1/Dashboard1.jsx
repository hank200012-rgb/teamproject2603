import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../ui/NavBar';
import Sidebar from '../ui/Sidebar';
import { useAuth } from '../context/Auth';

const DashBoard1 = () => {
    const { user } = useAuth();
    const isAdmin = user?.role === 'ADMIN';

    return (
        <div className="flex min-h-screen bg-slate-50 font-sans">
            <Sidebar isAdmin={isAdmin} />
            <div className="flex-1 ml-64 flex flex-col min-w-0">
                <Navbar />

                
                <main className="p-8 overflow-y-auto">
                    <div className="max-w-7xl mx-auto">
                       
                        <Outlet /> 
                    </div>
                </main>
            </div>
        </div>
    );
};

export default DashBoard1;