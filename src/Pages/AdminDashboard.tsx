import React, { useState, useEffect } from 'react';
import UserProfile from './UserProfile';
import logo from '../Images/logo.png';
import { 
  ChevronRightIcon, UsersIcon, MagnifyingGlassIcon, 
  EllipsisVerticalIcon, EyeIcon, NoSymbolIcon, 
  ChevronLeftIcon, Bars3Icon, XMarkIcon 
} from '@heroicons/react/24/outline';
import { Squares2X2Icon } from '@heroicons/react/24/outline';

export interface User {
  id: string;
  name: string;
  email: string;
  phno: string;
  status: "Active" | "Inactive";
  address?: string;
  dob?: string;
  joinedDate?: string;
}
const initialUsers: User[] = [
  { id: "RM001", name: "Anagha Shooja", email: "anagha@example.com", phno: "9876543210", status: "Active" },
  { id: "RM002", name: "John Doe", email: "john@relaxmart.com", phno: "8887776665", status: "Inactive" },
  { id: "RM003", name: "Rahul V", email: "rahul@mail.com", phno: "7776665554", status: "Active" },
  { id: "RM004", name: "Sara Khan", email: "sara@test.com", phno: "9998887776", status: "Active" },
  { id: "RM005", name: "Mike Ross", email: "mike@suits.com", phno: "6665554443", status: "Inactive" },
  { id: "RM006", name: "Harvey Specter", email: "harvey@pearson.com", phno: "1112223334", status: "Active" },
  { id: "RM007", name: "Rachel Zane", email: "rachel@mail.com", phno: "4443332221", status: "Active" },
];

// HELPER COMPONENT: ActionMenu with Smart Positioning Logic
const ActionMenu = ({ user, openMenuId, setOpenMenuId, isLastRow, onViewProfile}: any) => (
  <div className="relative inline-block text-left">
    <button 
      onClick={() => setOpenMenuId(openMenuId === user.id ? null : user.id)}
      className={`p-2 rounded-2xl transition-all ${openMenuId === user.id ? 'bg-blue-600 text-white shadow-md' : 'text-gray-400 hover:bg-gray-100'}`}
    >
      <EllipsisVerticalIcon className="size-5" />
    </button>
    {openMenuId === user.id && (
      <>
        <div className="fixed inset-0 z-[80]" onClick={() => setOpenMenuId(null)}></div>
        <div className={`
          absolute right-0 w-44 bg-white rounded-xl shadow-2xl border border-gray-100 z-[90] py-1.5 animate-in fade-in zoom-in duration-100
          ${isLastRow ? 'bottom-full mb-2 origin-bottom-right' : 'top-full mt-2 origin-top-right'}
        `}>
          <button onClick={() => onViewProfile(user)} className="w-full flex items-center px-4 py-2.5 text-xs font-bold text-gray-600 hover:bg-blue-50 transition-colors">
            <EyeIcon className="size-4 mr-3" /> View Profile
          </button>
          <button className="w-full flex items-center px-4 py-2.5 text-xs font-bold text-red-500 hover:bg-red-50 transition-colors">
            <NoSymbolIcon className="size-4 mr-3" /> Suspend User
          </button>
        </div>
      </>
    )}
  </div>
);

const AdminDashboard = () => {
   const [users, setUsers] = useState<User[]>(initialUsers); 
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<"All" | "Active" | "Inactive">("All");
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [view, setView] = useState<"list" | "profile">("list");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const usersPerPage = 5;

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, statusFilter]);

  const filteredUsers = initialUsers.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "All" || user.status === statusFilter;
    return matchesSearch && matchesStatus;
  });
    const handleUpdateUser = (updatedUser: User) => {
    setUsers((prev) => 
      prev.map((u) => (u.id === updatedUser.id ? updatedUser : u))
    );
    setSelectedUser(updatedUser); // Keeps the profile view updated with new data
  };


  const handleViewProfile = (user: User) => {
    setSelectedUser(user);
    setView("profile");
  };

  if (view === "profile" && selectedUser) {
    return <UserProfile user={selectedUser} onBack={() => setView("list")}  onUpdateUser={handleUpdateUser}/>;
  }
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  return (
    <div className="flex min-h-screen bg-gray-50 font-poppins relative">
      
      {/* MOBILE OVERLAY */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-black/50 z-[60] lg:hidden" onClick={() => setIsMobileMenuOpen(false)} />
      )}

      {/* SIDEBAR */}
      <aside className={`fixed inset-y-0 left-0 z-[70] lg:relative lg:flex lg:shrink-0 bg-[#1D1D1E] border-r border-gray-800 transition-all duration-300 flex flex-col shadow-xl ${isSidebarOpen ? 'w-64' : 'w-20'} ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-4 flex items-center justify-between border-b border-gray-800 h-16 shrink-0">
          {(isSidebarOpen || isMobileMenuOpen) && <img src={logo} alt="Logo" className="h-7 w-auto" />}
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="hidden lg:block p-1.5 rounded-lg bg-gray-800 text-gray-400 hover:text-white transition-colors">
            <ChevronRightIcon className={`size-4 transition-transform ${!isSidebarOpen ? 'rotate-180' : ''}`} />
          </button>
          <button className="lg:hidden text-gray-400" onClick={() => setIsMobileMenuOpen(false)}><XMarkIcon className="size-6" /></button>
        </div>
        <nav className="flex-1 p-4 space-y-3">
          <div className="flex items-center p-3 text-gray-500 hover:bg-white/5 rounded-xl cursor-pointer group"><Squares2X2Icon className="size-6 shrink-0 group-hover:text-gray-300" />{isSidebarOpen && <span className="ml-3 font-medium">Dashboard</span>}</div>
          <div className="flex items-center p-3 text-blue-500 bg-blue-500/10 rounded-xl border border-blue-500/20"><UsersIcon className="size-6 shrink-0" />{isSidebarOpen && <span className="ml-3 font-bold">User Management</span>}</div>
        </nav>
      </aside>

      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-50">
          <div className="flex items-center gap-3">
            <button className="lg:hidden p-2 text-gray-600 bg-gray-100 rounded-lg" onClick={() => setIsMobileMenuOpen(true)}><Bars3Icon className="size-6" /></button>
            <h2 className="text-lg font-bold">User Management</h2>
          </div>
          <div className="flex items-center gap-4">
             <div className="w-8 h-8 bg-blue-600 rounded-full text-white flex items-center justify-center text-xs font-bold">A</div>
             <span className="hidden sm:block text-sm font-medium">Admin</span>
          </div>
        </header>

        <div className="p-4 sm:p-8 flex-1">
          {/* TOOLBAR */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div className="relative w-full max-w-md">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400"><MagnifyingGlassIcon className="size-5" /></span>
              <input type="text" placeholder="Search..." className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm" onChange={(e) => setSearchQuery(e.target.value)} />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">Filter:</span>
              <select className="bg-white border border-gray-200 px-4 py-2 rounded-2xl text-sm font-bold" onChange={(e) => setStatusFilter(e.target.value as any)}>
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-visible">
            {/* DESKTOP VIEW */}
            <div className="hidden md:block overflow-hidden rounded-t-2xl">
              <table className="w-full text-left border-collapse min-w-[800px]">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">User ID</th>
                    <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Name</th>
                    <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Email</th>
                    <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</th>
                    <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Ph no</th>
                    <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {currentUsers.map((user, index) => (
                    <tr key={user.id} className="hover:bg-gray-50/80 transition-colors">
                      <td className="px-6 py-4 text-xs font-bold text-blue-600">{user.id}</td>
                      <td className="px-6 py-4 text-sm font-bold text-gray-800 whitespace-nowrap">{user.name}</td>
                      <td className="px-6 py-4 text-sm text-gray-500  max-w-[200px] truncate ">{user.email}</td>
                      <td className="px-6 py-4"> <span className={`px-2 py-1 rounded-full text-[9px] font-black uppercase w-fit ${user.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{user.status}</span></td>
                        <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap">{user.phno}</td>
                      <td className="px-6 py-4 text-right">
                        <ActionMenu 
                          user={user} 
                          openMenuId={openMenuId} 
                          setOpenMenuId={setOpenMenuId} 
                          isLastRow={index >= currentUsers.length - 2}
                           onViewProfile={handleViewProfile} 
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* MOBILE VIEW */}
            <div className="md:hidden p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {currentUsers.map((user) => (
                <div key={user.id} className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex flex-col gap-4 relative">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-[10px] font-black text-blue-500 uppercase mb-1">{user.id}</p>
                      <h3 className="text-base font-bold text-gray-800">{user.name}</h3>
                    </div>
                    <ActionMenu user={user} openMenuId={openMenuId} setOpenMenuId={setOpenMenuId}  onViewProfile={handleViewProfile} />
                  </div>
                  <p className="text-xs text-gray-500 truncate">{user.email}</p>
                  <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase w-fit ${user.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{user.status}</span>
                </div>
              ))}
            </div>

            {/* PAGINATION */}
            <div className="px-6 py-4 bg-white border-t border-gray-50 flex items-center justify-between">
              <p className="text-[10px] font-black text-gray-300 uppercase">Showing {indexOfFirstUser + 1}-{Math.min(indexOfLastUser, filteredUsers.length)} of {filteredUsers.length}</p>
              <div className="flex items-center gap-1.5">
                <button onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} disabled={currentPage === 1} className="p-2 rounded-lg border border-gray-200 disabled:opacity-25 transition-all"><ChevronLeftIcon className="size-4" /></button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button key={page} onClick={() => setCurrentPage(page)} className={`w-8 h-8 rounded-xl text-xs font-bold transition-all ${currentPage === page ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-400 hover:bg-gray-100'}`}>{page}</button>
                ))}
                <button onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} disabled={currentPage === totalPages} className="p-2 rounded-lg border border-gray-200 disabled:opacity-25 transition-all"><ChevronRightIcon className="size-4" /></button>
              </div>
            </div>
          </div>


        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;