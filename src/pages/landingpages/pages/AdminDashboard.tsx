import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    FiHome, FiLogOut, FiMail, FiUser, FiPhone, FiCalendar, FiTrash2,
    FiDownload, FiRefreshCw, FiSearch, FiEye, FiMenu, FiX
} from 'react-icons/fi';
import { FaSatellite, FaMoneyBillWave, FaServer } from 'react-icons/fa';
import { collection, getDocs, query, orderBy, deleteDoc, doc } from 'firebase/firestore';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { db, auth } from '../../../lib/firebase'; // IMPORTANT: Verify this path is correct

interface Message {
    id: string;
    name: string;
    email: string;
    phone: string;
    message?: string;
    company?: string;
    service?: string;
    timestamp: string;
    page: 'home' | 'fintech' | 'data-migration' | 'methane-mitigation';
}

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState<'home' | 'fintech' | 'data-migration' | 'methane-mitigation'>('home');
    const [messages, setMessages] = useState<Message[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [isAuthLoading, setIsAuthLoading] = useState(true);

    useEffect(() => {
        document.title = 'Admin Dashboard - Big Data Rhino';

        // Set up auth state listener to protect the route
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                // User is signed in, allow access and load data
                setIsAuthLoading(false);
                loadMessages();
            } else {
                // User is signed out, redirect to login page
                navigate('/landingpage/adminlogin');
            }
        });

        // Cleanup subscription on unmount
        return () => unsubscribe();
    }, [navigate]);

    const loadMessages = async () => {
        try {
            const messagesQuery = query(collection(db, 'contact-messages'), orderBy('createdAt', 'desc'));
            const querySnapshot = await getDocs(messagesQuery);
            const firestoreMessages: Message[] = querySnapshot.docs.map(docSnapshot => {
                const data = docSnapshot.data();
                return {
                    id: docSnapshot.id,
                    name: data.name || '',
                    email: data.email || '',
                    phone: data.phone || '',
                    message: data.message || '',
                    company: data.company || '',
                    service: data.service || '',
                    timestamp: data.createdAt ? data.createdAt.toDate().toISOString() : new Date().toISOString(),
                    page: data.page || 'home'
                };
            });
            setMessages(firestoreMessages);
        } catch (error) {
            console.error('Error loading messages from Firestore:', error);
            alert('Failed to load messages. Check console and Firestore rules.');
        }
    };

    const handleLogout = async () => {
        try {
            await signOut(auth);
            // The onAuthStateChanged listener will automatically redirect to the login page
        } catch (error) {
            console.error('Error signing out:', error);
        }
    };

    const deleteMessage = async (messageId: string) => {
        if (!window.confirm("Are you sure you want to delete this message?")) return;
        try {
            await deleteDoc(doc(db, 'contact-messages', messageId));
            setMessages(prevMessages => prevMessages.filter(msg => msg.id !== messageId));
        } catch (error) {
            console.error('Error deleting message from Firestore:', error);
            alert('Failed to delete message. Please try again.');
        }
    };

    const exportMessages = (page: string) => {
        const filteredMessages = messages.filter(msg => msg.page === page);
        if (filteredMessages.length === 0) {
            alert('No messages to export for this category.');
            return;
        }
        const csvContent = [
            ['Name', 'Email', 'Phone', 'Company', 'Service', 'Message', 'Date'],
            ...filteredMessages.map(msg => [
                msg.name, msg.email, msg.phone, msg.company || '', msg.service || '',
                (msg.message || '').replace(/"/g, '""'),
                new Date(msg.timestamp).toLocaleString()
            ])
        ].map(row => row.map(field => `"${field}"`).join(',')).join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${page}-messages-${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
        URL.revokeObjectURL(url);
    };

    const getFilteredMessages = () => {
        const pageFiltered = messages.filter(msg => msg.page === activeTab);
        if (!searchTerm) return pageFiltered;
        const lowercasedTerm = searchTerm.toLowerCase();
        return pageFiltered.filter(msg =>
            Object.values(msg).some(value =>
                String(value).toLowerCase().includes(lowercasedTerm)
            )
        );
    };

    const getStats = () => {
        const total = messages.length;
        const today = new Date().toDateString();
        const todayMessages = messages.filter(msg => new Date(msg.timestamp).toDateString() === today).length;
        const thisWeek = messages.filter(msg => {
            const msgDate = new Date(msg.timestamp);
            const weekAgo = new Date();
            weekAgo.setDate(weekAgo.getDate() - 7);
            return msgDate >= weekAgo;
        }).length;
        return { total, today: todayMessages, thisWeek };
    };

    const getPageIcon = (page: string) => {
        switch (page) {
            case 'home': return <FiHome className="w-5 h-5" />;
            case 'fintech': return <FaMoneyBillWave className="w-5 h-5" />;
            case 'data-migration': return <FaServer className="w-5 h-5" />;
            case 'methane-mitigation': return <FaSatellite className="w-5 h-5" />;
            default: return <FiMail className="w-5 h-5" />;
        }
    };

    const getPageTitle = (page: string) => {
        switch (page) {
            case 'home': return 'Homepage';
            case 'fintech': return 'Fintech';
            case 'data-migration': return 'Data Migration';
            case 'methane-mitigation': return 'Methane Mitigation';
            default: return page;
        }
    };

    const getMessageCount = (page: string) => messages.filter(msg => msg.page === page).length;

    const sidebarItems = [
        { id: 'home', label: 'Homepage', count: getMessageCount('home') },
        { id: 'fintech', label: 'Fintech', count: getMessageCount('fintech') },
        { id: 'data-migration', label: 'Data Migration', count: getMessageCount('data-migration') },
        { id: 'methane-mitigation', label: 'Methane Mitigation', count: getMessageCount('methane-mitigation') }
    ];

    const stats = getStats();

    if (isAuthLoading) {
        return (
            <div className="min-h-screen bg-gray-100 flex items-center justify-center">
                <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {sidebarOpen && <div className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

            {/* Sidebar */}
            <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-white shadow-lg flex flex-col border-r border-gray-200 transform transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="flex items-center justify-between p-4 border-b border-gray-200">
                     <img src="/BigDataRhinologo.png" alt="Big Data Rhino" className="h-9" />
                    <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-gray-500 hover:text-gray-800">
                        <FiX className="w-6 h-6" />
                    </button>
                </div>

                <div className="p-4 border-b border-gray-200">
                    <h3 className="font-semibold text-gray-700 mb-3">Overview</h3>
                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between items-center"><span className="text-gray-600">Total Messages</span><span className="font-semibold text-gray-800 bg-gray-100 px-2 py-1 rounded-md">{stats.total}</span></div>
                        <div className="flex justify-between items-center"><span className="text-gray-600">Today</span><span className="font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-md">{stats.today}</span></div>
                        <div className="flex justify-between items-center"><span className="text-gray-600">This Week</span><span className="font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded-md">{stats.thisWeek}</span></div>
                    </div>
                </div>

                <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                    {sidebarItems.map((item) => (
                        <button key={item.id} onClick={() => { setActiveTab(item.id as any); setSidebarOpen(false); }}
                            className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${activeTab === item.id ? 'bg-blue-100 text-blue-700 font-semibold' : 'text-gray-600 hover:bg-gray-100'}`}>
                            <div className="flex items-center space-x-3"><div className="flex-shrink-0">{getPageIcon(item.id)}</div><span>{item.label}</span></div>
                            {item.count > 0 && <span className={`px-2 py-0.5 text-xs rounded-full ${activeTab === item.id ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}>{item.count}</span>}
                        </button>
                    ))}
                </nav>

                <div className="p-4 border-t border-gray-200">
                    <button onClick={handleLogout} className="w-full flex items-center justify-center space-x-2 p-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-transparent hover:border-red-200">
                        <FiLogOut className="w-5 h-5" />
                        <span className="font-medium">Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col">
                <header className="bg-white shadow-sm border-b border-gray-200 p-4 sticky top-0 z-30">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 bg-gray-100 rounded-md text-gray-600"><FiMenu className="w-6 h-6" /></button>
                            <h2 className="text-2xl font-bold text-gray-800">{getPageTitle(activeTab)} Messages</h2>
                        </div>
                        <div className="flex items-center space-x-2">
                            <button onClick={() => loadMessages()} className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium"><FiRefreshCw className="w-4 h-4" /><span>Refresh</span></button>
                            <button onClick={() => exportMessages(activeTab)} className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all text-sm font-medium shadow-sm"><FiDownload className="w-4 h-4" /><span>Export CSV</span></button>
                        </div>
                    </div>
                    <div className="relative">
                        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input type="text" placeholder="Search by name, email, phone, or message..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50" />
                    </div>
                </header>

                <main className="flex-1 p-6 bg-gray-50 overflow-y-auto">
                    {getFilteredMessages().length === 0 ? (
                        <div className="text-center py-16 bg-white rounded-xl shadow-sm"><div className="flex items-center justify-center w-24 h-24 bg-gray-100 rounded-full mx-auto mb-6"><FiMail className="w-12 h-12 text-gray-400" /></div><h3 className="text-xl font-medium text-gray-500">{searchTerm ? 'No Matching Messages' : 'No Messages Yet'}</h3><p className="text-gray-400 mt-2">{searchTerm ? `Clear your search to see all messages for ${getPageTitle(activeTab)}` : `Messages from the ${getPageTitle(activeTab)} page will appear here.`}</p></div>
                    ) : (
                        <div className="space-y-4">
                            {getFilteredMessages().map((message) => (
                                <div key={message.id} className="bg-white rounded-xl shadow border border-gray-200 p-5 transition-shadow hover:shadow-md">
                                    <div className="flex justify-between items-start">
                                        <div className="flex-1">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 mb-4 text-sm">
                                                <div className="flex items-center space-x-2 text-gray-800"><FiUser className="w-4 h-4 text-gray-400 flex-shrink-0" /><span className="font-medium truncate">{message.name}</span></div>
                                                <div className="flex items-center space-x-2 text-gray-600"><FiMail className="w-4 h-4 text-gray-400 flex-shrink-0" /><span className="truncate">{message.email}</span></div>
                                                <div className="flex items-center space-x-2 text-gray-600"><FiPhone className="w-4 h-4 text-gray-400 flex-shrink-0" /><span>{message.phone}</span></div>
                                                <div className="flex items-center space-x-2 text-gray-500"><FiCalendar className="w-4 h-4 text-gray-400 flex-shrink-0" /><span>{new Date(message.timestamp).toLocaleString()}</span></div>
                                            </div>
                                            {message.company && <div className="text-sm mb-2"><span className="font-medium text-gray-500">Company: </span><span className="text-gray-700">{message.company}</span></div>}
                                            {message.service && <div className="text-sm mb-2"><span className="font-medium text-gray-500">Service: </span><span className="text-gray-700">{message.service}</span></div>}
                                            {message.message && <div className="mt-4"><p className="text-gray-700 bg-gray-50 p-3 rounded-md border text-sm">{message.message}</p></div>}
                                        </div>
                                        <div className="flex items-center space-x-1 ml-4 flex-shrink-0">
                                            <button onClick={() => setSelectedMessage(message)} className="p-2 text-blue-500 hover:bg-blue-50 rounded-full transition-colors" title="View details"><FiEye className="w-5 h-5" /></button>
                                            <button onClick={() => deleteMessage(message.id)} className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors" title="Delete message"><FiTrash2 className="w-5 h-5" /></button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </main>
            </div>

            {/* Enhanced Modal for viewing selected message */}
            {selectedMessage && (
                <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4" onClick={() => setSelectedMessage(null)}>
                    <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        {/* Header */}
                        <div className="flex items-center justify-between p-6 border-b border-gray-200">
                            <div className="flex items-center space-x-3">
                                <div className="p-2 bg-blue-100 rounded-lg">
                                    {getPageIcon(selectedMessage.page)}
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-800">Message Details</h3>
                                    <p className="text-sm text-gray-500">{getPageTitle(selectedMessage.page)} • {new Date(selectedMessage.timestamp).toLocaleDateString('en-US', { 
                                        year: 'numeric', 
                                        month: 'long', 
                                        day: 'numeric',
                                        hour: '2-digit',
                                        minute: '2-digit'
                                    })}</p>
                                </div>
                            </div>
                            <button 
                                onClick={() => setSelectedMessage(null)} 
                                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                            >
                                <FiX className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="p-6 space-y-6">
                            {/* Contact Information */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-4">
                                    <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                                        <div className="p-2 bg-blue-100 rounded-lg">
                                            <FiUser className="w-5 h-5 text-blue-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-gray-500">Name</p>
                                            <p className="text-lg font-semibold text-gray-800">{selectedMessage.name}</p>
                                        </div>
                                    </div>
                                    
                                    <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                                        <div className="p-2 bg-green-100 rounded-lg">
                                            <FiMail className="w-5 h-5 text-green-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-gray-500">Email</p>
                                            <p className="text-lg font-semibold text-gray-800">{selectedMessage.email}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                                        <div className="p-2 bg-purple-100 rounded-lg">
                                            <FiPhone className="w-5 h-5 text-purple-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-gray-500">Phone</p>
                                            <p className="text-lg font-semibold text-gray-800">{selectedMessage.phone}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                                        <div className="p-2 bg-orange-100 rounded-lg">
                                            <FiCalendar className="w-5 h-5 text-orange-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-gray-500">Submitted</p>
                                            <p className="text-lg font-semibold text-gray-800">
                                                {new Date(selectedMessage.timestamp).toLocaleDateString('en-US', { 
                                                    weekday: 'long',
                                                    year: 'numeric', 
                                                    month: 'long', 
                                                    day: 'numeric'
                                                })}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Additional Information */}
                            {(selectedMessage.company || selectedMessage.service) && (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {selectedMessage.company && (
                                        <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
                                            <div className="p-2 bg-blue-100 rounded-lg">
                                                <FiHome className="w-5 h-5 text-blue-600" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-gray-500">Company</p>
                                                <p className="text-lg font-semibold text-gray-800">{selectedMessage.company}</p>
                                            </div>
                                        </div>
                                    )}
                                    
                                    {selectedMessage.service && (
                                        <div className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg border border-green-200">
                                            <div className="p-2 bg-green-100 rounded-lg">
                                                <FaServer className="w-5 h-5 text-green-600" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-gray-500">Service</p>
                                                <p className="text-lg font-semibold text-gray-800">{selectedMessage.service}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Message Content */}
                            {selectedMessage.message && (
                                <div className="space-y-3">
                                    <div className="flex items-center space-x-2">
                                        <div className="p-2 bg-indigo-100 rounded-lg">
                                            <FiMail className="w-5 h-5 text-indigo-600" />
                                        </div>
                                        <h4 className="text-lg font-semibold text-gray-800">Message</h4>
                                    </div>
                                    <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                                        <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{selectedMessage.message}</p>
                                    </div>
                                </div>
                            )}

                            {/* Page Information */}
                            <div className="flex items-center space-x-3 p-4 bg-gray-50 rounded-lg">
                                <div className="p-2 bg-gray-100 rounded-lg">
                                    {getPageIcon(selectedMessage.page)}
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-500">Source Page</p>
                                    <p className="text-lg font-semibold text-gray-800">{getPageTitle(selectedMessage.page)}</p>
                                </div>
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="flex items-center justify-between p-6 border-t border-gray-200 bg-gray-50 rounded-b-2xl">
                            <div className="flex items-center space-x-2 text-sm text-gray-500">
                                <FiCalendar className="w-4 h-4" />
                                <span>Message ID: {selectedMessage.id}</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <button 
                                    onClick={() => deleteMessage(selectedMessage.id)}
                                    className="flex items-center space-x-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-transparent hover:border-red-200"
                                >
                                    <FiTrash2 className="w-4 h-4" />
                                    <span>Delete</span>
                                </button>
                                <button 
                                    onClick={() => setSelectedMessage(null)} 
                                    className="flex items-center space-x-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
                                >
                                    <span>Close</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;