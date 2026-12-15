import { useEffect, useMemo, useState } from "react";
import { Navigate, Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Edit3,
  ExternalLink,
  LogOut,
  Search,
  ShieldCheck,
  Trash2,
  Users,
  X,
} from "lucide-react";
import {
  deleteAccount,
  getCurrentUser,
  getUsers,
  signOut,
  updateAccount,
} from "../lib/localAuth";

const emptyAccount = {
  id: "",
  name: "",
  email: "",
  organizationName: "",
  organizationAddress: "",
  mobileNumber: "",
  role: "user",
};

export default function Admin() {
  const navigate = useNavigate();
  const [admin, setAdmin] = useState(null);
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadData = () => {
    try {
      setAdmin(getCurrentUser());
      setUsers(getUsers());
      setError("");
    } catch (loadError) {
      setError(loadError.message || "Unable to load saved accounts.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return users;
    return users.filter((user) =>
      [user.name, user.email, user.organizationName, user.role]
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [search, users]);

  const handleSave = (event) => {
    event.preventDefault();
    setError("");
    setNotice("");
    try {
      updateAccount(editing.id, editing);
      setNotice("Account updated.");
      setEditing(null);
      loadData();
    } catch (saveError) {
      setError(saveError.message || "Unable to update this account.");
    }
  };

  const handleDelete = (user) => {
    if (user.id === admin.id) {
      setError("You cannot delete the account you are currently using.");
      return;
    }
    if (!window.confirm(`Delete the account for ${user.name}? This cannot be undone.`)) {
      return;
    }

    setError("");
    setNotice("");
    try {
      deleteAccount(user.id);
      setNotice("Account deleted.");
      loadData();
    } catch (deleteError) {
      setError(deleteError.message || "Unable to delete this account.");
    }
  };

  const handleSignOut = () => {
    signOut();
    navigate("/login", { replace: true });
  };

  if (isLoading) {
    return <div className="min-h-screen bg-slate-950 p-10 text-slate-300">Loading admin area...</div>;
  }

  if (!admin || admin.role !== "admin") {
    return <Navigate to="/login" replace />;
  }

  const adminCount = users.filter((user) => user.role === "admin").length;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-white/10 bg-slate-900/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
              <ShieldCheck size={23} />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">Optiora</p>
              <h1 className="text-lg font-semibold">Admin console</h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-slate-400 sm:inline">{admin.name}</span>
            <a
              href="https://optiora-puce.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-3 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              <ExternalLink size={16} />
              Open dashboard
            </a>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
            >
              <LogOut size={16} />
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <Link to="/" className="mb-7 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-cyan-300">
          <ArrowLeft size={16} />
          Back to website
        </Link>

        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-sm text-cyan-300">Administration</p>
            <h2 className="text-3xl font-bold tracking-tight">Account management</h2>
            <p className="mt-2 text-sm text-slate-400">View, update, and remove accounts registered in this browser.</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Stat label="Total accounts" value={users.length} icon={<Users size={18} />} />
            <Stat label="Admins" value={adminCount} icon={<ShieldCheck size={18} />} />
          </div>
        </div>

        <div className="mb-5 rounded-xl border border-amber-400/20 bg-amber-400/5 px-4 py-3 text-sm leading-6 text-amber-100/80">
          Temporary demo authentication: accounts are stored only in this browser. This is not secure access control and does not include server or business data.
        </div>

        {error && <p role="alert" className="mb-4 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">{error}</p>}
        {notice && <p role="status" className="mb-4 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">{notice}</p>}

        <section className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/70 shadow-xl shadow-black/20">
          <div className="flex flex-col gap-4 border-b border-white/10 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div>
              <h3 className="font-semibold">Registered accounts</h3>
              <p className="mt-1 text-xs text-slate-500">Manage the configured admin account and regular accounts registered in this browser.</p>
            </div>
            <label className="relative block w-full sm:max-w-xs">
              <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search accounts..."
                className="w-full rounded-lg border border-white/10 bg-slate-950 py-2.5 pl-10 pr-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/50"
              />
            </label>
          </div>

          {filteredUsers.length === 0 ? (
            <div className="px-5 py-14 text-center text-sm text-slate-400">
              {users.length ? "No accounts match your search." : "No accounts have been registered in this browser."}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="bg-white/[0.03] text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-3 font-medium">Name / email</th>
                    <th className="px-5 py-3 font-medium">Organization</th>
                    <th className="px-5 py-3 font-medium">Role</th>
                    <th className="px-5 py-3 font-medium">Registered</th>
                    <th className="px-5 py-3 text-right font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.07]">
                  {filteredUsers.map((user) => (
                    <tr key={user.id} className="transition hover:bg-white/[0.025]">
                      <td className="px-5 py-4">
                        <p className="font-medium text-slate-100">{user.name}</p>
                        <p className="mt-1 text-xs text-slate-500">{user.email}</p>
                      </td>
                      <td className="px-5 py-4 text-slate-300">{user.organizationName || "—"}</td>
                      <td className="px-5 py-4">
                        <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${user.role === "admin" ? "bg-cyan-400/10 text-cyan-200" : "bg-slate-700/70 text-slate-300"}`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-slate-400">{formatDate(user.createdAt)}</td>
                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => { setError(""); setEditing({ ...emptyAccount, ...user }); }}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-200"
                          >
                            <Edit3 size={14} />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(user)}
                            disabled={user.id === admin.id}
                            aria-label={`Delete ${user.name}`}
                            className="inline-flex items-center justify-center rounded-lg border border-white/10 p-2 text-slate-400 transition hover:border-red-400/40 hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-30"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>

      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setEditing(null);
        }}>
          <section role="dialog" aria-modal="true" aria-labelledby="edit-account-title" className="my-auto w-full max-w-2xl rounded-2xl border border-white/10 bg-slate-900 p-5 shadow-2xl sm:p-7">
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-300">Account details</p>
                <h3 id="edit-account-title" className="mt-1 text-xl font-semibold">Edit account</h3>
              </div>
              <button type="button" aria-label="Close edit form" onClick={() => setEditing(null)} className="rounded-lg p-2 text-slate-400 hover:bg-white/5 hover:text-white"><X size={19} /></button>
            </div>
            <form onSubmit={handleSave} className="grid gap-4 sm:grid-cols-2">
              <Field label="Full name" value={editing.name} onChange={(value) => setEditing({ ...editing, name: value })} required />
              <Field label="Email" type="email" value={editing.email} onChange={(value) => setEditing({ ...editing, email: value })} required />
              <Field label="Organization" value={editing.organizationName} onChange={(value) => setEditing({ ...editing, organizationName: value })} />
              <Field label="Mobile number" value={editing.mobileNumber} onChange={(value) => setEditing({ ...editing, mobileNumber: value })} />
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-sm text-slate-300">Organization address</label>
                <textarea
                  rows="3"
                  value={editing.organizationAddress}
                  onChange={(event) => setEditing({ ...editing, organizationAddress: event.target.value })}
                  className="w-full resize-y rounded-lg border border-white/10 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none focus:border-cyan-400/50"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm text-slate-300">Role</label>
                <select
                  value={editing.role}
                  onChange={(event) => setEditing({ ...editing, role: event.target.value })}
                  className="w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none focus:border-cyan-400/50"
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div className="flex items-end justify-end gap-3 sm:col-span-2">
                <button type="button" onClick={() => setEditing(null)} className="rounded-lg border border-white/10 px-4 py-2.5 text-sm text-slate-300 hover:bg-white/5">Cancel</button>
                <button type="submit" className="rounded-lg bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300">Save changes</button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}

function Stat({ label, value, icon }) {
  return (
    <div className="min-w-[130px] rounded-xl border border-white/10 bg-slate-900/70 px-4 py-3">
      <div className="flex items-center justify-between text-slate-400">
        <span className="text-xs">{label}</span>
        {icon}
      </div>
      <p className="mt-1 text-2xl font-semibold text-white">{value}</p>
    </div>
  );
}

function Field({ label, value, onChange, type = "text", required = false }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm text-slate-300">{label}</label>
      <input
        type={type}
        value={value || ""}
        onChange={(event) => onChange(event.target.value)}
        required={required}
        className="w-full rounded-lg border border-white/10 bg-slate-950 px-3 py-2.5 text-sm text-white outline-none focus:border-cyan-400/50"
      />
    </div>
  );
}

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleDateString();
}
