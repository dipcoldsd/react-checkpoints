import { useState, useEffect } from 'react';
import axios from 'axios';

const UserList = () => {
    const [listOfUser, setListOfUser] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await axios.get('https://jsonplaceholder.typicode.com/users');
                setListOfUser(response.data);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching users:", err);
                setError('Failed to fetch users');
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    if (loading) return (
        <div className="flex justify-center items-center min-h-screen">
            <div className="text-xl font-semibold text-gray-600 animate-pulse">Loading users...</div>
        </div>
    );

    if (error) return (
        <div className="flex justify-center items-center min-h-screen">
            <div className="text-xl font-semibold text-red-500">{error}</div>
        </div>
    );

    return (
        <div className="container mx-auto p-4 min-h-screen">
            <h1 className="text-4xl font-bold mb-8 text-center text-indigo-600 drop-shadow-sm">
                User Directory
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {listOfUser.map(user => (
                    <div
                        key={user.id}
                        className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 flex flex-col justify-between"
                    >
                        <div>
                            <div className="flex items-center space-x-4 mb-4">
                                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold text-xl">
                                    {user.name.charAt(0)}
                                </div>
                                <div>
                                    <h2 className="text-lg font-bold text-gray-800 leading-tight">{user.name}</h2>
                                    <p className="text-sm text-indigo-500 font-medium">@{user.username}</p>
                                </div>
                            </div>

                            <div className="space-y-2 text-sm text-gray-600">
                                <p className="flex items-center">
                                    <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                                    {user.email}
                                </p>
                                <p className="flex items-center">
                                    <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                                    {user.phone}
                                </p>
                                <p className="flex items-center">
                                    <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path></svg>
                                    <a href={`http://${user.website}`} className="text-blue-500 hover:underline" target="_blank" rel="noopener noreferrer">{user.website}</a>
                                </p>
                            </div>
                        </div>

                        <div className="mt-4 pt-4 border-t border-gray-100">
                            <p className="text-xs text-center text-gray-400 uppercase tracking-widest font-semibold">
                                {user.company.name}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default UserList;
