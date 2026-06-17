import { useState, useMemo } from "react";
import Card from "../../components/ui/Card";
import StatCard from "../../components/ui/StatCard";
import DataTable from "../../components/ui/DataTable";
import { useGetAllUsersQuery } from "../../features/users/usersapislice";

const fmt = (iso) =>
  iso
    ? new Date(iso).toLocaleDateString("en-IN", {
      day: "2-digit", month: "short", year: "numeric",
    })
    : "—";

const Badge = ({ isVerified }) => (
  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${isVerified ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
    {isVerified ? "Active" : "Inactive"}
  </span>
);

// ── User Detail Modal ─────────────────────────────────────────────────────────
const UserDetailModal = ({ user, onClose }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
    <div className="bg-black rounded-2xl shadow-2xl w-full max-w-md p-6 space-y-5">

      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">User Details</h3>
        <button onClick={onClose} className="text-white/70 hover:text-white transition">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Avatar + name */}
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-white/20 text-white flex items-center justify-center text-xl font-bold uppercase border border-white/30">
          {user.name?.[0] || "?"}
        </div>
        <div>
          <p className="font-semibold text-white text-base">{user.name}</p>
          <p className="text-sm text-white/70">@{user.username}</p>
        </div>
      </div>

      {/* Details grid */}
      <div className="grid grid-cols-2 gap-4">
        {[
          { label: "Email", value: user.email },
          { label: "Phone", value: user.phone || "—" },
          { label: "Gender", value: user.gender || "—" },
          { label: "Date of Birth", value: fmt(user.dateOfBirth) },
          { label: "Role", value: user.role === 0 ? "Admin" : "User" },
          { label: "Joined", value: fmt(user.createdAt) },
          // { label: "Status", value: user.isVerified ? "Active" : "Inactive" },
          { label: "Verified", value: user.isVerified ? "Yes" : "No" },
        ].map(({ label, value }) => (
          <div key={label}>
            <p className="text-xs text-white/60 mb-0.5">{label}</p>
            <p className="text-sm font-medium text-white break-all">{value}</p>
          </div>
        ))}
      </div>

      <button
        onClick={onClose}
        className="w-full py-2 rounded-lg text-sm font-medium bg-white/20 text-white border border-white/30 hover:bg-white/30 transition"
      >
        Close
      </button>
    </div>
  </div>
);

// ── Mobile / Tablet User Card ─────────────────────────────────────────────────
const UserCard = ({ user, index, onView }) => (
  <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 space-y-3">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <span className="text-xs text-gray-400 font-medium w-5">{index}</span>
        <div className="w-9 h-9 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-sm font-bold uppercase shrink-0">
          {user.name?.[0] || "?"}
        </div>
        <div>
          <p className="font-semibold text-sm text-gray-800 leading-none">{user.name}</p>
          <p className="text-xs text-gray-400 mt-0.5">@{user.username}</p>
        </div>
      </div>
      <Badge isActive={user.isVerified} />
    </div>

    <div className="grid grid-cols-2 gap-2 text-sm pl-8">
      <div>
        <p className="text-xs text-gray-400">Email</p>
        <p className="text-gray-700 truncate">{user.email}</p>
      </div>
      <div>
        <p className="text-xs text-gray-400">Phone</p>
        <p className="text-gray-700">{user.phone || "—"}</p>
      </div>
      <div>
        <p className="text-xs text-gray-400">Joined</p>
        <p className="text-gray-700">{fmt(user.createdAt)}</p>
      </div>
      <div>
        <p className="text-xs text-gray-400">Verified</p>
        <p className="text-gray-700">{user.isVerified ? "Yes" : "No"}</p>
      </div>
    </div>

    <div className="pl-8">
      <button
        onClick={() => onView(user)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-blue-50 text-blue-600 hover:bg-blue-100 transition"
      >
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
        View Details
      </button>
    </div>
  </div>
);

// ── Main Page ─────────────────────────────────────────────────────────────────
const Users = () => {
  const [search, setSearch] = useState("");
  const [viewUser, setViewUser] = useState(null);

  const { data, isLoading, isError } = useGetAllUsersQuery();
  const users = data?.users || [];

  const stats = useMemo(() => ({
    total: users.length,
    active: users.filter((u) => u.isActive).length,
    inactive: users.filter((u) => !u.isActive).length,
    verified: users.filter((u) => u.isVerified).length,
  }), [users]);

  const filtered = useMemo(() => {
    if (!search.trim()) return users;
    const q = search.toLowerCase();
    return users.filter(
      (u) =>
        u.name?.toLowerCase().includes(q) ||
        u.email?.toLowerCase().includes(q) ||
        u.username?.toLowerCase().includes(q)
    );
  }, [users, search]);

  const columns = ["#", "User", "Email", "Phone", "Joined", "Action"];

  const tableData = filtered.map((u, index) => [

    <span key="sr" className="text-sm text-gray-500 font-medium">{index + 1}</span>,

    <div key="name" className="flex items-center gap-2">
      <div className="w-8 h-8 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center text-xs font-bold uppercase shrink-0">
        {u.name?.[0] || "?"}
      </div>
      <div>
        <p className="font-medium text-sm text-gray-800 leading-none">{u.name}</p>
        <p className="text-xs text-gray-400 mt-0.5">@{u.username}</p>
      </div>
    </div>,

    <span key="email" className="text-sm text-gray-600">{u.email}</span>,
    <span key="phone" className="text-sm text-gray-600">{u.phone || "—"}</span>,
    // <Badge key="status" isActive={u.isVerified} />,
    <span key="joined" className="text-sm text-gray-500">{fmt(u.createdAt)}</span>,

    <button
      key="action"
      onClick={() => setViewUser(u)}
      title="View Details"
      className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-500 transition"
    >
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    </button>,
  ]);

  return (
    <div className="space-y-6">

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Users" value={stats.total} />
        <StatCard label="Active Users" value={stats.active} />
        <StatCard label="Inactive Users" value={stats.inactive} />
        <StatCard label="Verified Users" value={stats.verified} />
      </div>

      {/* Search */}
      <Card>
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
          <h2 className="font-semibold text-[var(--color-primary)]">Users List</h2>
          <input
            className="input w-full sm:w-60"
            placeholder="Search by name, email or username…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </Card>

      {/* Loading / Error */}
      {isLoading && (
        <p className="text-center text-sm text-gray-400 py-8">Loading users…</p>
      )}
      {isError && (
        <p className="text-center text-sm text-red-400 py-8">Failed to load users.</p>
      )}
      {!isLoading && !isError && filtered.length === 0 && (
        <p className="text-center text-sm text-gray-400 py-8">No users found.</p>
      )}

      {/* Mobile / Tablet — Cards */}
      {!isLoading && !isError && filtered.length > 0 && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:hidden">
            {filtered.map((u, i) => (
              <UserCard key={u._id} user={u} index={i + 1} onView={setViewUser} />
            ))}
          </div>

          {/* Desktop — Table */}
          <Card className="hidden lg:block">
            <DataTable columns={columns} data={tableData} />
          </Card>
        </>
      )}

      {/* Detail Modal */}
      {viewUser && (
        <UserDetailModal user={viewUser} onClose={() => setViewUser(null)} />
      )}

    </div>
  );
};

export default Users;