import React, { useState, useRef, useEffect } from 'react';
import { 
  UserIcon, MapPinIcon, CalendarIcon, 
  PhoneIcon, EnvelopeIcon, PencilSquareIcon, CheckIcon, 
  XMarkIcon, EllipsisVerticalIcon 
} from '@heroicons/react/24/outline';
import {type User } from './AdminDashboard'; // Ensure this path is correct

interface UserProfileProps {
  user: User;
  onBack: () => void;
  onUpdateUser: (updatedUser: User) => void;
}

const UserProfile: React.FC<UserProfileProps> = ({ user, onBack, onUpdateUser }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [formData, setFormData] = useState<User>({ ...user });
  const moreMenuRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (moreMenuRef.current && !moreMenuRef.current.contains(event.target as Node)) {
        setIsMoreOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    onUpdateUser(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({ ...user });
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8 font-poppins">
      
      {/* 1. BREADCRUMBS */}
      <nav className="flex items-center text-[10px] font-black uppercase tracking-[0.2em] mb-8">
        <button 
          onClick={onBack} 
          className="text-gray-400 hover:text-blue-600 transition-colors"
        >
          User Management
        </button>
        <span className="mx-3 text-gray-300">/</span>
        <span className="text-gray-800">Profile</span>
      </nav>

      {/* 2. TOP SUMMARY BAR */}
      <div className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-100 flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8 relative">
        <div className="flex items-center gap-5">
          {/* Avatar Icon */}
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-2xl font-black text-white shadow-lg shadow-blue-100 shrink-0">
            {formData.name.charAt(0)}
          </div>
          
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-xl font-black text-gray-800">{formData.name}</h1>
              {/* 3. STATUS MOVED TO NAME SIDE */}
              <span className={`px-2.5 py-0.5 rounded-full text-[8px] font-black uppercase border ${
                formData.status === 'Active' 
                ? 'bg-green-50 text-green-600 border-green-100' 
                : 'bg-red-50 text-red-600 border-red-100'
              }`}>
                {formData.status}
              </span>
            </div>
            <p className="text-xs font-bold text-blue-500 uppercase tracking-widest">{formData.id}</p>
          </div>
        </div>

        {/* Info Stats Group */}
        <div className="flex flex-wrap items-center gap-8 border-t lg:border-t-0 lg:border-l border-gray-100 pt-6 lg:pt-0 lg:pl-8">
          <QuickStat label="Email" value={formData.email} />
          <QuickStat label="Phone" value={formData.phno} />
          <QuickStat label="Joined Date" value={formData.joinedDate || "N/A"} />
          
          {/* 4. MORE ICON & DROPDOWN */}
          <div className="relative" ref={moreMenuRef}>
            {!isEditing ? (
              <>
                <button 
                  onClick={() => setIsMoreOpen(!isMoreOpen)}
                  className="p-2 rounded-xl text-gray-400 hover:bg-gray-100 transition-all"
                >
                  <EllipsisVerticalIcon className="size-6" />
                </button>
                {isMoreOpen && (
                  <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-2xl shadow-xl border border-gray-100 z-50 py-2 animate-in fade-in zoom-in duration-100">
                    <button 
                      onClick={() => { setIsEditing(true); setIsMoreOpen(false); }}
                      className="w-full flex items-center px-4 py-2.5 text-xs font-bold text-gray-600 hover:bg-blue-50 transition-colors"
                    >
                      <PencilSquareIcon className="size-4 mr-3 text-blue-500" /> Edit Profile
                    </button>
                  </div>
                )}
              </>
            ) : (
              /* SAVE/CANCEL BUTTONS (Only show during edit) */
              <div className="flex gap-2">
                <button onClick={handleCancel} className="p-2 rounded-xl bg-gray-100 text-gray-500 hover:bg-gray-200">
                  <XMarkIcon className="size-5" />
                </button>
                <button onClick={handleSave} className="p-2 rounded-xl bg-green-600 text-white hover:bg-green-700 shadow-lg shadow-green-100">
                  <CheckIcon className="size-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 5. DETAILED INFO GRID */}
      <div className="bg-white rounded-[32px] p-8 shadow-sm border border-gray-100">
        <h2 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 mb-10 pb-4 border-b border-gray-50">Detailed Information</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-10 gap-x-12">
          <DetailItem 
            label="Full Name" name="name" value={formData.name} 
            isEditing={isEditing} onChange={handleChange} icon={<UserIcon className="size-4"/>} 
          />
          <DetailItem 
            label="Email ID" name="email" value={formData.email} 
            isEditing={isEditing} onChange={handleChange} icon={<EnvelopeIcon className="size-4"/>} 
          />
          <DetailItem 
            label="Phone Number" name="phno" value={formData.phno} 
            isEditing={isEditing} onChange={handleChange} icon={<PhoneIcon className="size-4"/>} 
          />
          <DetailItem 
            label="Address" name="address" value={formData.address} placeholder="Add address..."
            isEditing={isEditing} onChange={handleChange} icon={<MapPinIcon className="size-4"/>} 
          />
          <DetailItem 
            label="Date of Birth" name="dob" value={formData.dob} placeholder="DD/MM/YYYY"
            isEditing={isEditing} onChange={handleChange} icon={<CalendarIcon className="size-4"/>} 
          />
          <DetailItem label="Account Created" value={formData.joinedDate || "N/A"} />
          <div>
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Account Status</p>
            <p className="text-sm font-bold text-gray-800">{formData.status}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const QuickStat = ({ label, value }: any) => (
  <div>
    <p className="text-[10px] font-black text-gray-300 uppercase tracking-tighter mb-1">{label}</p>
    <p className="text-sm font-bold text-gray-700">{value}</p>
  </div>
);

const DetailItem = ({ label, name, value, isEditing, onChange, icon, placeholder }: any) => (
  <div className="space-y-2">
    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{label}</p>
    <div className="flex items-center gap-2">
      {icon && <span className="text-blue-500">{icon}</span>}
      {isEditing && name ? (
        <input 
          type="text" name={name} value={value || ""} onChange={onChange} placeholder={placeholder}
          className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-1.5 text-sm font-bold text-gray-800 outline-none focus:ring-2 focus:ring-blue-500 transition-all"
        />
      ) : (
        <p className={`text-sm font-bold ${!value ? 'text-gray-300 italic' : 'text-gray-800'}`}>
          {value || "Not provided"}
        </p>
      )}
    </div>
  </div>
);

export default UserProfile;