import { useState, useEffect, useCallback } from 'react';
import { Users, UserPlus, Edit2, Power, Crown, Shield, X, Check, Loader2, RefreshCw, Trash2, Search, Download, AlertTriangle, Phone, Mail, CheckCircle2, XCircle, AlertCircle, Copy } from 'lucide-react';
import { getUser, getToken } from '../utils/authUtils';
import API_URL from '../config/api';
const normalizeText = (value) => String(value || '')
  .toLowerCase()
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '');

const inferRoleKey = (rol) => {
  const normalized = String(rol || '').toLowerCase();
  if (normalized === 'vendedor') return 'vendedor';
  if (normalized === 'closer') return 'closer';
  return 'prospector';
};

const AVATAR_TONES = [
  'bg-(--theme-100) text-(--theme-700)',
  'bg-sky-100 text-sky-700',
  'bg-emerald-100 text-emerald-700',
  'bg-violet-100 text-violet-700',
  'bg-amber-100 text-amber-700',
  'bg-rose-100 text-rose-700',
];

const getMemberInitials = (name) => {
  const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return (parts[0]?.slice(0, 2) || '?').toUpperCase();
};

const getAvatarTone = (name) => {
  const text = String(name || '');
  let hash = 0;
  for (let i = 0; i < text.length; i++) hash = text.charCodeAt(i) + ((hash << 5) - hash);
  return AVATAR_TONES[Math.abs(hash) % AVATAR_TONES.length];
};

const initialForm = { usuario: '', contraseña: '', nombre: '', email: '', telefono: '' };
const initialEditForm = { nombre: '', email: '', telefono: '' };

export default function Equipo() {
  const userAuth = getUser();
  const token = getToken();

  const [equipo, setEquipo] = useState(null);
  const [miembros, setMiembros] = useState([]);
  const [resumen, setResumen] = useState({ total: 0, activos: 0, inactivos: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [filters, setFilters] = useState({ busqueda: '', estado: 'todos' });
  const [draftFilters, setDraftFilters] = useState({ busqueda: '', estado: 'todos' });

  const [showAddModal, setShowAddModal] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [formLoading, setFormLoading] = useState(false);
  const [formValidationErrors, setFormValidationErrors] = useState({});
  const [resultModal, setResultModal] = useState({
    isOpen: false,
    type: 'success', // 'success' | 'error'
    usuario: '',
    title: '',
    message: '',
  });

  const [memberToDelete, setMemberToDelete] = useState(null);
  const [deletingMember, setDeletingMember] = useState(false);

  const [editMember, setEditMember] = useState(null);
  const [editForm, setEditForm] = useState(initialEditForm);
  const [editLoading, setEditLoading] = useState(false);

  const [renameMode, setRenameMode] = useState(false);
  const [nuevoNombre, setNuevoNombre] = useState('');
  const [renameLoading, setRenameLoading] = useState(false);
  const [copiedField, setCopiedField] = useState(null);

  const handleCopyText = (key, value) => {
    if (!value) return;
    navigator.clipboard?.writeText(value);
    setCopiedField(key);
    setTimeout(() => {
      setCopiedField((prev) => (prev === key ? null : prev));
    }, 1400);
  };



  const headers = { 'Content-Type': 'application/json', 'x-auth-token': token };

  const fetchEquipo = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams();
      if (filters.busqueda.trim()) params.set('busqueda', filters.busqueda.trim());
      if (filters.estado && filters.estado !== 'todos') params.set('estado', filters.estado);

      const url = `${API_URL}/api/equipos/mi-equipo${params.toString() ? `?${params.toString()}` : ''}`;
      const res = await fetch(url, { headers });
      if (!res.ok) throw new Error((await res.json()).mensaje || 'Error al cargar equipo');
      const data = await res.json();
      setEquipo(data.equipo);
      setMiembros(data.miembros || []);
      setResumen(data.resumen || { total: 0, activos: 0, inactivos: 0 });
      setNuevoNombre(data.equipo?.nombre || '');
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [filters.busqueda, filters.estado]);

  const applyFilters = () => {
    setFilters({
      busqueda: draftFilters.busqueda,
      estado: draftFilters.estado,
    });
  };



  useEffect(() => { fetchEquipo(); }, [fetchEquipo]);

  const validateAddMemberForm = () => {
    const errors = {};
    const nombre = form.nombre?.trim() || '';
    const usuario = form.usuario?.trim() || '';
    const contraseña = form.contraseña || '';
    const email = form.email?.trim() || '';

    if (!nombre) {
      errors.nombre = 'El nombre completo es obligatorio';
    } else if (nombre.length < 2) {
      errors.nombre = 'Debe tener al menos 2 caracteres';
    }

    if (!usuario) {
      errors.usuario = 'El nombre de usuario es obligatorio';
    } else if (usuario.length < 3) {
      errors.usuario = 'Mínimo 3 caracteres';
    } else if (!/^[a-zA-Z0-9_.-]+$/.test(usuario)) {
      errors.usuario = 'Solo letras, números, puntos y guiones bajos (sin espacios)';
    }

    if (!contraseña) {
      errors.contraseña = 'La contraseña es obligatoria';
    } else if (contraseña.length < 6) {
      errors.contraseña = 'La contraseña debe tener al menos 6 caracteres';
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = 'Formato de correo electrónico no válido';
    }

    return errors;
  };

  const handleCloseAddModal = () => {
    setShowAddModal(false);
    setForm(initialForm);
    setFormValidationErrors({});
  };

  const handleAddMember = async (e) => {
    if (e) e.preventDefault();

    const errors = validateAddMemberForm();
    if (Object.keys(errors).length > 0) {
      setFormValidationErrors(errors);
      return;
    }

    setFormValidationErrors({});
    setFormLoading(true);

    try {
      // Breve espera para visibilidad de la animación de validando
      await new Promise(resolve => setTimeout(resolve, 400));

      const res = await fetch(`${API_URL}/api/equipos/agregar-miembro`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          nombre: form.nombre.trim(),
          usuario: form.usuario.trim(),
          contraseña: form.contraseña,
          email: form.email.trim(),
          telefono: form.telefono.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.mensaje || 'Error al agregar miembro');
      }

      // Éxito: cerramos modal de formulario y abrimos modal simple de éxito
      const nombreUsuario = data.usuario?.nombre || form.nombre.trim();
      setShowAddModal(false);
      setForm(initialForm);
      setFormValidationErrors({});
      fetchEquipo();

      setResultModal({
        isOpen: true,
        type: 'success',
        usuario: nombreUsuario,
        message: '',
      });
    } catch (err) {
      setResultModal({
        isOpen: true,
        type: 'error',
        usuario: '',
        message: err.message || 'Error al agregar miembro',
      });
    } finally {
      setFormLoading(false);
    }
  };

  const handleToggleMember = async (miembro) => {
    if (String(miembro.id) === String(userAuth?.id)) return;
    if (!window.confirm(`¿Desactivar a ${miembro.nombre}?`)) return;
    try {
      const res = await fetch(`${API_URL}/api/equipos/miembro/${miembro.id}`, {
        method: 'DELETE', headers
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.mensaje);
      fetchEquipo();
    } catch (e) {
      alert(e.message);
    }
  };

  const handleReactivateMember = async (miembro) => {
    if (!window.confirm(`¿Reactivar a ${miembro.nombre}?`)) return;
    try {
      const res = await fetch(`${API_URL}/api/equipos/miembro/${miembro.id}/reactivar`, {
        method: 'PATCH', headers
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.mensaje);
      fetchEquipo();
    } catch (e) {
      alert(e.message);
    }
  };

  const handleDeleteMember = (miembro) => {
    if (String(miembro.id) === String(userAuth?.id)) {
      setResultModal({
        isOpen: true,
        type: 'error',
        usuario: '',
        title: 'Acción no permitida',
        message: 'No puedes eliminarte a ti mismo del equipo.',
      });
      return;
    }
    if (String(miembro.id) === String(equipo.owner_id)) {
      setResultModal({
        isOpen: true,
        type: 'error',
        usuario: '',
        title: 'Acción no permitida',
        message: 'No puedes eliminar al propietario del equipo.',
      });
      return;
    }
    setMemberToDelete(miembro);
  };

  const confirmDeleteMember = async () => {
    if (!memberToDelete) return;
    setDeletingMember(true);
    try {
      const res = await fetch(`${API_URL}/api/equipos/miembro/${memberToDelete.id}/eliminar`, {
        method: 'DELETE',
        headers
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.mensaje || 'Error al eliminar miembro');
      
      const nombreEliminado = memberToDelete.nombre;
      setMemberToDelete(null);
      fetchEquipo();

      setResultModal({
        isOpen: true,
        type: 'success',
        usuario: nombreEliminado,
        title: `Usuario "${nombreEliminado}" eliminado`,
        message: ''
      });
    } catch (e) {
      setMemberToDelete(null);
      setResultModal({
        isOpen: true,
        type: 'error',
        usuario: '',
        title: 'Error al eliminar',
        message: e.message || 'No se pudo eliminar al miembro del equipo.',
      });
    } finally {
      setDeletingMember(false);
    }
  };

  const openEditModal = (miembro) => {
    setEditMember(miembro);
    setEditForm({
      nombre: miembro.nombre || '',
      email: miembro.email || '',
      telefono: miembro.telefono || '',
    });
  };

  const handleEditMember = async (e) => {
    e.preventDefault();
    if (!editMember) return;
    setEditLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/equipos/miembro/${editMember.id}`, {
        method: 'PUT',
        headers,
        body: JSON.stringify(editForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.mensaje || 'No se pudo actualizar el miembro');
      setEditMember(null);
      setEditForm(initialEditForm);
      fetchEquipo();
    } catch (e2) {
      alert(e2.message);
    } finally {
      setEditLoading(false);
    }
  };



  const handleExportCSV = async () => {
    try {
      const params = new URLSearchParams();
      if (filters.busqueda.trim()) params.set('busqueda', filters.busqueda.trim());
      if (filters.estado && filters.estado !== 'todos') params.set('estado', filters.estado);

      const res = await fetch(`${API_URL}/api/equipos/exportar-miembros.csv?${params.toString()}`, { headers });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.mensaje || 'No se pudo exportar el CSV');
      }

      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `equipo_${Date.now()}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (e) {
      alert(e.message);
    }
  };

  const handleRename = async () => {
    if (!nuevoNombre.trim()) return;
    setRenameLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/equipos/mi-equipo`, {
        method: 'PUT',
        headers,
        body: JSON.stringify({ nombre: nuevoNombre }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.mensaje);
      setEquipo(prev => ({ ...prev, nombre: nuevoNombre }));
      setRenameMode(false);
      fetchEquipo();
    } catch (e) {
      alert(e.message);
    } finally {
      setRenameLoading(false);
    }
  };

  const esOwner = equipo?.esOwner;
  const busquedaActiva = normalizeText(filters.busqueda.trim());
  const miembrosFiltrados = miembros.filter((m) => {
    if (filters.estado === 'activo' && !m.activo) return false;
    if (filters.estado === 'inactivo' && m.activo) return false;
    if (!busquedaActiva) return true;

    const nombre = normalizeText(m.nombre);
    const usuario = normalizeText(m.usuario);
    const email = normalizeText(m.email);
    return nombre.includes(busquedaActiva) || usuario.includes(busquedaActiva) || email.includes(busquedaActiva);
  }).sort((a, b) => {
    if (equipo && String(a.id) === String(equipo.owner_id)) return -1;
    if (equipo && String(b.id) === String(equipo.owner_id)) return 1;
    return 0;
  });

  return (
    <div className="md:bg-slate-50 md:p-6 bg-white -m-4 md:m-0 p-4 flex flex-col w-full min-h-screen pb-8 md:pb-6">
      <div className="max-w-[1600px] w-full mx-auto flex flex-col h-full">
        {!loading && !error && equipo && (
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6 shrink-0">
            {/* Title - Left Aligned */}
            <div className="min-w-0">
              <h1 className="text-xl md:text-2xl font-bold text-slate-900 leading-tight">
                {renameMode ? (
                  <div className="flex items-center gap-2 mt-1">
                    <input
                      className="bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-base font-semibold text-slate-900 outline-none focus:ring-2 focus:ring-(--theme-500) transition-all"
                      value={nuevoNombre}
                      onChange={e => setNuevoNombre(e.target.value)}
                      autoFocus
                    />
                    <button className="p-1.5 bg-(--theme-600) text-white rounded-lg hover:bg-(--theme-700) transition-all" onClick={handleRename} disabled={renameLoading}>
                      {renameLoading ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />}
                    </button>
                    <button className="p-1.5 bg-slate-100 text-slate-500 rounded-lg hover:bg-slate-200 transition-all" onClick={() => setRenameMode(false)}>
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2.5">
                    <span>{equipo.nombre}</span>
                    {esOwner && (
                      <button
                        className="p-1 text-slate-400 hover:text-(--theme-600) transition-colors rounded-md hover:bg-slate-100"
                        onClick={() => setRenameMode(true)}
                        title="Renombrar equipo"
                      >
                        <Edit2 size={15} />
                      </button>
                    )}
                  </div>
                )}
              </h1>
              <p className="text-xs md:text-sm text-slate-500 mt-0.5 leading-snug">
                {esOwner ? 'Propietario del Equipo' : 'Miembro del Equipo'}
              </p>
            </div>

            {/* Search & Actions - Right Aligned */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full md:w-auto">
              <div className="flex items-center bg-white border border-slate-200 rounded-xl h-10 shadow-sm w-full sm:w-[280px] relative focus-within:border-(--theme-400) focus-within:ring-2 focus-within:ring-(--theme-100) transition-all">
                <Search className="ml-3 w-4 h-4 text-slate-400 shrink-0" />
                <input
                  type="text"
                  placeholder="Buscar miembro o correo..."
                  value={filters.busqueda}
                  onChange={(e) => {
                    setDraftFilters(p => ({ ...p, busqueda: e.target.value }));
                    setFilters(p => ({ ...p, busqueda: e.target.value }));
                  }}
                  className="w-full h-full px-2.5 bg-transparent outline-none text-xs font-medium text-slate-700 placeholder:text-slate-400 border-0 focus:ring-0"
                />
                {filters.busqueda && (
                  <button
                    type="button"
                    onClick={() => {
                      setDraftFilters(p => ({ ...p, busqueda: '' }));
                      setFilters(p => ({ ...p, busqueda: '' }));
                    }}
                    className="mr-2 p-1 text-slate-400 hover:text-slate-600 rounded-md hover:bg-slate-100 transition-colors"
                    title="Limpiar búsqueda"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              {esOwner && (
                <button
                  onClick={() => setShowAddModal(true)}
                  className="flex justify-center items-center gap-2 px-4 h-10 bg-(--theme-600) text-white rounded-xl hover:bg-(--theme-700) transition-colors text-xs md:text-sm font-semibold shadow-sm shrink-0"
                >
                  <UserPlus className="w-4 h-4" />
                  Agregar Miembro
                </button>
              )}
            </div>
          </div>
        )}

        {loading && !equipo && (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 size={48} className="animate-spin text-(--theme-500) mb-4" />
            <p className="text-gray-500 font-semibold uppercase tracking-widest text-xs">Cargando datos del equipo...</p>
          </div>
        )}

        {error && (
          <div className="bg-rose-50 border border-rose-100 p-4 rounded-xl flex items-center gap-3 text-rose-600 font-semibold mb-6">
            <AlertTriangle size={20} />
            {error}
          </div>
        )}

        {/* Member List Section */}
        {!loading && equipo && (
          <div className="flex-1 flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex-1 flex flex-col">

              {miembrosFiltrados.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center py-20 bg-gray-50 rounded-xl border border-dashed border-gray-300">
                  <Users size={48} className="text-gray-300 mb-4" />
                  <p className="text-gray-500 font-semibold">No se encontraron miembros</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                  {miembrosFiltrados.map((m) => {
                    const isMemberOwner = String(m.id) === String(equipo.owner_id);
                    const isCurrentUser = String(m.id) === String(userAuth?.id);
                    const showOwnerActions = esOwner && !isCurrentUser;

                    return (
                      <div
                        key={m.id}
                        className={`group relative flex flex-col justify-between h-full p-5 bg-white rounded-2xl border border-slate-200/90 hover:border-slate-300 transition-all duration-200 shadow-xs hover:shadow-md ${!m.activo ? 'grayscale opacity-70' : ''}`}
                      >
                        <div>
                          {/* Card Header */}
                          <div className="flex items-start justify-between gap-3 mb-4">
                            <div className="flex items-center gap-3 min-w-0 flex-1">
                              <div className="relative shrink-0">
                                <div className={`w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm ${getAvatarTone(m.nombre)}`}>
                                  {getMemberInitials(m.nombre)}
                                </div>
                                {isMemberOwner && (
                                  <span
                                    title="Propietario del equipo"
                                    className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-white border border-slate-200/80 flex items-center justify-center shadow-xs"
                                  >
                                    <Crown size={11} className="text-amber-500" />
                                  </span>
                                )}
                              </div>

                              <div className="min-w-0 flex-1">
                                <h3 className="font-bold text-slate-900 text-sm leading-snug truncate" title={m.nombre}>
                                  {m.nombre}
                                </h3>
                                <p className="text-xs text-slate-400 font-medium truncate">@{m.usuario}</p>
                              </div>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              {isCurrentUser && (
                                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-(--theme-50) text-(--theme-600)">
                                  Tú
                                </span>
                              )}
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide ${
                                  m.activo
                                    ? 'bg-emerald-50 text-emerald-600'
                                    : 'bg-rose-50 text-rose-600'
                                }`}
                              >
                                {m.activo ? 'Activo' : 'Inactivo'}
                              </span>
                            </div>
                          </div>

                          {/* Contact Info Box */}
                          <div className="bg-slate-50/80 border border-slate-100 rounded-xl p-3 space-y-2 mb-4">
                            <div className="flex items-center justify-between gap-2 text-xs text-slate-600">
                              <div className="flex items-center gap-2 min-w-0">
                                <Mail size={13} className="text-slate-400 shrink-0" />
                                <span className="truncate font-medium">{m.email || 'Sin correo'}</span>
                              </div>
                              {m.email && (
                                <button
                                  type="button"
                                  onClick={() => handleCopyText(`email-${m.id}`, m.email)}
                                  className="p-1 text-slate-400 hover:text-slate-700 rounded-md hover:bg-white transition-colors shrink-0 md:opacity-0 md:group-hover:opacity-100"
                                  title="Copiar correo"
                                >
                                  {copiedField === `email-${m.id}` ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
                                </button>
                              )}
                            </div>

                            <div className="flex items-center justify-between gap-2 text-xs text-slate-600">
                              <div className="flex items-center gap-2 min-w-0">
                                <Phone size={13} className="text-slate-400 shrink-0" />
                                <span className="truncate font-medium">{m.telefono || 'Sin teléfono'}</span>
                              </div>
                              {m.telefono && (
                                <button
                                  type="button"
                                  onClick={() => handleCopyText(`tel-${m.id}`, m.telefono)}
                                  className="p-1 text-slate-400 hover:text-slate-700 rounded-md hover:bg-white transition-colors shrink-0 md:opacity-0 md:group-hover:opacity-100"
                                  title="Copiar teléfono"
                                >
                                  {copiedField === `tel-${m.id}` ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
                                </button>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Uniform Footer */}
                        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <div className={`shrink-0 ${!m.googleLinked ? 'opacity-40 grayscale' : ''}`}>
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                <path d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.83z" fill="#FBBC05" />
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.83c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
                              </svg>
                            </div>
                            <span className={`text-[11px] font-medium truncate ${m.googleLinked ? 'text-slate-600' : 'text-slate-400'}`}>
                              {m.googleLinked ? 'Calendar conectado' : 'Sin Calendar'}
                            </span>
                          </div>

                          {showOwnerActions ? (
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                className="px-2.5 py-1.5 bg-slate-50 text-slate-600 rounded-lg text-[11px] font-semibold hover:bg-slate-100 transition-colors flex items-center gap-1 border border-slate-200"
                                onClick={() => openEditModal(m)}
                              >
                                <Edit2 size={12} /> Editar
                              </button>
                              {m.activo ? (
                                <button
                                  className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                                  onClick={() => handleToggleMember(m)}
                                  title="Desactivar"
                                >
                                  <Power size={14} />
                                </button>
                              ) : (
                                <button
                                  className="p-1.5 text-emerald-500 hover:bg-emerald-50 rounded-lg transition-colors"
                                  onClick={() => handleReactivateMember(m)}
                                  title="Reactivar"
                                >
                                  <Check size={14} />
                                </button>
                              )}
                              <button
                                className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors md:opacity-0 md:group-hover:opacity-100"
                                onClick={() => handleDeleteMember(m)}
                                title="Eliminar"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          ) : (
                            <span className="text-[11px] font-medium text-slate-400 shrink-0">
                              {isMemberOwner ? 'Propietario' : 'Miembro'}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>


          </div>
        )}
      </div>

      {/* Modal Agregar Miembro */}
      {showAddModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl p-6 w-full max-w-lg shadow-xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shadow-inner">
                  <UserPlus size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 leading-none">Nuevo Miembro</h3>
                  <p className="text-xs text-gray-400 font-semibold uppercase tracking-widest mt-1">Integrar al equipo</p>
                </div>
              </div>
              <button
                type="button"
                className="p-2 text-gray-400 hover:bg-gray-100 rounded-full transition-all"
                onClick={handleCloseAddModal}
                disabled={formLoading}
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleAddMember} noValidate className="space-y-5">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-semibold text-slate-600 ml-1">
                    Nombre Completo <span className="text-red-500">*</span>
                  </label>
                  {formValidationErrors.nombre && (
                    <span className="text-[11px] text-rose-500 font-medium flex items-center gap-1">
                      <AlertCircle size={12} /> {formValidationErrors.nombre}
                    </span>
                  )}
                </div>
                <input
                  className={`w-full px-3 py-2 bg-white border rounded-lg text-sm text-slate-800 outline-none transition-all ${
                    formValidationErrors.nombre
                      ? 'border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-100 bg-rose-50/20'
                      : 'border-slate-300 focus:border-(--theme-500) focus:ring-1 focus:ring-(--theme-500)'
                  }`}
                  value={form.nombre}
                  onChange={e => {
                    setForm(p => ({ ...p, nombre: e.target.value }));
                    if (formValidationErrors.nombre) {
                      setFormValidationErrors(prev => ({ ...prev, nombre: '' }));
                    }
                  }}
                  disabled={formLoading}
                  placeholder="Ej: Ana María García"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] font-semibold text-slate-600 ml-1">
                      Usuario <span className="text-red-500">*</span>
                    </label>
                    {formValidationErrors.usuario && (
                      <span className="text-[11px] text-rose-500 font-medium flex items-center gap-1">
                        <AlertCircle size={12} /> {formValidationErrors.usuario}
                      </span>
                    )}
                  </div>
                  <input
                    className={`w-full px-3 py-2 bg-white border rounded-lg text-sm text-slate-800 outline-none transition-all font-mono ${
                      formValidationErrors.usuario
                        ? 'border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-100 bg-rose-50/20'
                        : 'border-slate-300 focus:border-(--theme-500) focus:ring-1 focus:ring-(--theme-500)'
                    }`}
                    value={form.usuario}
                    onChange={e => {
                      setForm(p => ({ ...p, usuario: e.target.value }));
                      if (formValidationErrors.usuario) {
                        setFormValidationErrors(prev => ({ ...prev, usuario: '' }));
                      }
                    }}
                    disabled={formLoading}
                    placeholder="amgarcia"
                  />
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] font-semibold text-slate-600 ml-1">
                      Contraseña <span className="text-red-500">*</span>
                    </label>
                    {formValidationErrors.contraseña && (
                      <span className="text-[11px] text-rose-500 font-medium flex items-center gap-1">
                        <AlertCircle size={12} /> {formValidationErrors.contraseña}
                      </span>
                    )}
                  </div>
                  <input
                    type="password"
                    className={`w-full px-3 py-2 bg-white border rounded-lg text-sm text-slate-800 outline-none transition-all ${
                      formValidationErrors.contraseña
                        ? 'border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-100 bg-rose-50/20'
                        : 'border-slate-300 focus:border-(--theme-500) focus:ring-1 focus:ring-(--theme-500)'
                    }`}
                    value={form.contraseña}
                    onChange={e => {
                      setForm(p => ({ ...p, contraseña: e.target.value }));
                      if (formValidationErrors.contraseña) {
                        setFormValidationErrors(prev => ({ ...prev, contraseña: '' }));
                      }
                    }}
                    disabled={formLoading}
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] font-semibold text-slate-600 ml-1">Correo Electrónico</label>
                    {formValidationErrors.email && (
                      <span className="text-[11px] text-rose-500 font-medium flex items-center gap-1">
                        <AlertCircle size={12} /> {formValidationErrors.email}
                      </span>
                    )}
                  </div>
                  <input
                    type="email"
                    className={`w-full px-3 py-2 bg-white border rounded-lg text-sm text-slate-800 outline-none transition-all ${
                      formValidationErrors.email
                        ? 'border-rose-400 focus:border-rose-500 focus:ring-2 focus:ring-rose-100 bg-rose-50/20'
                        : 'border-slate-300 focus:border-(--theme-500) focus:ring-1 focus:ring-(--theme-500)'
                    }`}
                    value={form.email}
                    onChange={e => {
                      setForm(p => ({ ...p, email: e.target.value }));
                      if (formValidationErrors.email) {
                        setFormValidationErrors(prev => ({ ...prev, email: '' }));
                      }
                    }}
                    disabled={formLoading}
                    placeholder="ana@empresa.com"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold text-slate-600 ml-1">Teléfono</label>
                  <input
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm text-slate-800 outline-none focus:border-(--theme-500) focus:ring-1 focus:ring-(--theme-500) transition-all"
                    value={form.telefono}
                    onChange={e => setForm(p => ({ ...p, telefono: e.target.value }))}
                    disabled={formLoading}
                    placeholder="+52 55 ..."
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-slate-100 mt-6">
                <button
                  type="button"
                  className="px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg text-sm font-medium hover:bg-slate-50 transition-all disabled:opacity-50"
                  onClick={handleCloseAddModal}
                  disabled={formLoading}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-(--theme-600) text-white rounded-lg text-sm font-semibold hover:bg-(--theme-700) active:scale-[0.98] transition-all disabled:opacity-75 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-sm shadow-(--theme-500)/20 min-w-[130px]"
                  disabled={formLoading}
                >
                  {formLoading ? (
                    <>
                      <Loader2 size={16} className="animate-spin text-white" />
                      <span className="animate-pulse">Validando...</span>
                    </>
                  ) : (
                    <>
                      <UserPlus size={16} />
                      <span>Guardar</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Confirmación de Eliminación */}
      {memberToDelete && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-xl animate-in zoom-in-95 duration-200 text-center">
            <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-4">
              <Trash2 size={24} />
            </div>
            <h3 className="text-base font-bold text-gray-900 mb-1">
              ¿Eliminar miembro?
            </h3>
            <p className="text-xs text-gray-500 mb-6 leading-relaxed">
              ¿Estás seguro de que deseas eliminar permanentemente a <span className="font-semibold text-gray-700">&ldquo;{memberToDelete.nombre}&rdquo;</span> del equipo?
            </p>
            <div className="flex gap-3 justify-center">
              <button
                type="button"
                className="w-1/2 py-2.5 px-4 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-all"
                onClick={() => setMemberToDelete(null)}
                disabled={deletingMember}
              >
                Cancelar
              </button>
              <button
                type="button"
                className="w-1/2 py-2.5 px-4 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-sm font-medium transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                onClick={confirmDeleteMember}
                disabled={deletingMember}
              >
                {deletingMember ? <Loader2 size={16} className="animate-spin" /> : null}
                {deletingMember ? 'Eliminando...' : 'Eliminar'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Simple de Éxito o Error */}
      {resultModal.isOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-xl animate-in zoom-in-95 duration-200 text-center">
            {resultModal.type === 'success' ? (
              <>
                <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                  <Check size={24} className="stroke-[2.5]" />
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-5">
                  {resultModal.title || `Usuario "${resultModal.usuario}" creado`}
                </h3>
                <button
                  type="button"
                  className="w-full py-2.5 px-4 bg-(--theme-600) text-white rounded-lg text-sm font-medium hover:bg-(--theme-700) transition-all"
                  onClick={() => setResultModal({ isOpen: false, type: 'success', usuario: '', title: '', message: '' })}
                >
                  Aceptar
                </button>
              </>
            ) : (
              <>
                <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-4">
                  <AlertTriangle size={24} />
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-1">
                  {resultModal.title || 'Error'}
                </h3>
                <p className="text-xs text-gray-500 mb-5 leading-relaxed">
                  {resultModal.message}
                </p>
                <button
                  type="button"
                  className="w-full py-2.5 px-4 bg-(--theme-600) text-white rounded-lg text-sm font-medium hover:bg-(--theme-700) transition-all"
                  onClick={() => setResultModal({ isOpen: false, type: 'error', usuario: '', title: '', message: '' })}
                >
                  Aceptar
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editMember && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl p-6 w-full max-w-lg shadow-xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shadow-inner">
                  <Edit2 size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 leading-none">Editar Perfil</h3>
                  <p className="text-xs text-gray-400 font-semibold uppercase tracking-widest mt-1">{editMember.nombre}</p>
                </div>
              </div>
              <button
                className="p-2 text-gray-400 hover:bg-gray-100 rounded-full transition-all"
                onClick={() => setEditMember(null)}
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleEditMember} className="space-y-6">
              <div className="space-y-1.5">
                <label className="text-[11px] font-semibold text-slate-600 ml-1">Nombre Completo <span className="text-red-500">*</span></label>
                <input
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm text-slate-800 outline-none focus:border-(--theme-500) focus:ring-1 focus:ring-(--theme-500) transition-all"
                  value={editForm.nombre}
                  onChange={e => setEditForm(p => ({ ...p, nombre: e.target.value }))}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold text-slate-600 ml-1">Correo Electrónico</label>
                  <input
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm text-slate-800 outline-none focus:border-(--theme-500) focus:ring-1 focus:ring-(--theme-500) transition-all"
                    type="email"
                    value={editForm.email}
                    onChange={e => setEditForm(p => ({ ...p, email: e.target.value }))}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold text-slate-600 ml-1">Teléfono</label>
                  <input
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm text-slate-800 outline-none focus:border-(--theme-500) focus:ring-1 focus:ring-(--theme-500) transition-all"
                    value={editForm.telefono}
                    onChange={e => setEditForm(p => ({ ...p, telefono: e.target.value }))}
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-3 border-t border-slate-100 mt-6">
                <button
                  type="button"
                  className="px-4 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg text-sm font-medium hover:bg-slate-50 transition-all"
                  onClick={() => setEditMember(null)}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-(--theme-600) text-white rounded-lg text-sm font-medium hover:bg-(--theme-700) transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                  disabled={editLoading}
                >
                  {editLoading && <Loader2 size={16} className="animate-spin" />}
                  {editLoading ? 'Guardando...' : 'Guardar Cambios'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
