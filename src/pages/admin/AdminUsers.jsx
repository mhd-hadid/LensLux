import React, { useState, useEffect } from 'react';
import { ShieldAlert, ShieldCheck, ToggleLeft, ToggleRight, Loader2 } from 'lucide-react';
import { db } from '../../services/db';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toggleLoading, setToggleLoading] = useState(null); // stores active ID being modified

  const loadUsers = async () => {
    setLoading(true);
    try {
      const data = await db.profiles.list();
      setUsers(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleToggleActive = async (id) => {
    setToggleLoading(id);
    try {
      await db.profiles.toggleActive(id);
      await loadUsers();
    } catch (e) {
      alert("Failed to modify user status.");
    } finally {
      setToggleLoading(null);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in text-white/90">
      
      {/* Header */}
      <div>
        <h1 className="font-serif text-3xl font-bold tracking-tight text-white">System User Directory</h1>
        <p className="text-xs text-white/40 font-light mt-0.5 font-sans">Audit active user signups, assign operator roles, or deactivate memberships.</p>
      </div>

      {loading ? (
        <div className="py-12 text-center text-xs font-light text-white/40">
          <div className="premium-spinner border-t-accent mx-auto mb-3"></div>
          <p>Scanning security databases...</p>
        </div>
      ) : (
        <div className="bg-[#1A1A1A] rounded-custom border border-white/5 overflow-hidden shadow-premium">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left text-white/70">
              <thead className="bg-white/5 text-white/95 uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="p-4">Avatar Profile</th>
                  <th className="p-4">Full Name</th>
                  <th className="p-4">Contact Phone</th>
                  <th className="p-4">Role Privileges</th>
                  <th className="p-4 text-center">Status Access</th>
                  <th className="p-4 text-right">Actions Toggle</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-light">
                {users.map((u) => {
                  const isActive = u.is_active !== false; // defaults true
                  const isAdmin = u.role === 'admin';
                  return (
                    <tr key={u.id} className="hover:bg-white/5 transition-colors">
                      <td className="p-4">
                        <img 
                          src={u.avatar_url || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=150&auto=format&fit=crop"} 
                          alt="" 
                          className="w-8 h-8 rounded-full object-cover border border-white/10" 
                        />
                      </td>
                      <td className="p-4">
                        <p className="font-semibold text-white">{u.full_name}</p>
                        <p className="text-[10px] text-white/30 font-mono mt-0.5">{u.email}</p>
                      </td>
                      <td className="p-4 font-mono">{u.phone || 'N/A'}</td>
                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded text-[9px] uppercase font-bold tracking-wider ${
                          isAdmin 
                            ? 'bg-accent/20 text-accent border border-accent/20' 
                            : 'bg-white/5 text-white/60'
                        }`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        <span className={`inline-block w-2.5 h-2.5 rounded-full ${
                          isActive ? 'bg-green-500 animate-pulse' : 'bg-red-600'
                        }`} title={isActive ? 'Active Member' : 'Deactivated'} />
                      </td>
                      <td className="p-4 text-right">
                        {isAdmin ? (
                          <span className="text-[10px] text-white/30 font-semibold italic">System Protected</span>
                        ) : (
                          <button
                            onClick={() => handleToggleActive(u.id)}
                            disabled={toggleLoading === u.id}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded transition-all text-[10px] font-bold uppercase tracking-wider ${
                              isActive 
                                ? 'text-red-400 hover:bg-red-950/20' 
                                : 'text-green-400 hover:bg-green-950/20'
                            }`}
                          >
                            {toggleLoading === u.id ? (
                              <Loader2 size={12} className="animate-spin" />
                            ) : (
                              <span>{isActive ? "Deactivate User" : "Activate User"}</span>
                            )}
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};

export default AdminUsers;
