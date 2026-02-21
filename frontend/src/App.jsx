import { useState } from 'react';
import axios from 'axios';
import { Plane, User, Hash, Calendar, Loader2, CheckCircle2, AlertCircle, Send } from 'lucide-react';

// Pastikan baseURL sesuai dengan URL Laravel Herd kamu
const API = axios.create({
    baseURL: 'http://localhost:8000/api' 
});

export default function App() {
    const [formData, setFormData] = useState({
        name: '', 
        id: '', 
        flightNumber: '', 
        date: '', 
        aircraft: 'ATR' 
    });
    const [loading, setLoading] = useState(false);
    const [seats, setSeats] = useState([]);
    const [error, setError] = useState(null);

    const handleGenerate = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setSeats([]);

        try {
            // 1. Validasi apakah voucher sudah ada untuk penerbangan & tanggal tersebut
            const checkRes = await API.post('/check', {
                flightNumber: formData.flightNumber,
                date: formData.date
            });

            if (checkRes.data.exists) {
                setError('Vouchers have already been generated for this flight and date.');
                setLoading(false);
                return;
            }

            // 2. Jika belum ada, generate voucher baru
            const genRes = await API.post('/generate', formData);
            setSeats(genRes.data.seats);
        } catch (err) {
            setError(err.response?.data?.message || 'Something went wrong. Please check your inputs.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100 via-slate-50 to-indigo-100 py-12 px-4 font-sans text-slate-900">
            <div className="max-w-2xl mx-auto">
                {/* Header Section */}
                <div className="text-center mb-10 space-y-2">
                    <div className="inline-flex items-center justify-center p-3 bg-blue-600 rounded-2xl shadow-lg shadow-blue-200 mb-4 animate-bounce">
                        <Plane className="text-white size-8" />
                    </div>
                    <h1 className="text-4xl font-extrabold tracking-tight text-slate-800">
                        Airline Seat Assignment
                    </h1>
                    <p className="text-slate-500 font-medium">Voucher Assignment Campaign</p>
                </div>

                <div className="bg-white/80 backdrop-blur-xl border border-white shadow-2xl rounded-3xl overflow-hidden transition-all duration-500">
                    <form onSubmit={handleGenerate} className="p-8 md:p-10 space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Crew Name */}
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-600 ml-1">Crew Name</label>
                                <div className="group relative">
                                    <User className="absolute left-3 top-3.5 size-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                                    <input required type="text" placeholder="John Doe" 
                                        className="w-full pl-11 pr-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 focus:bg-white outline-none transition-all"
                                        onChange={e => setFormData({ ...formData, name: e.target.value })} />
                                </div>
                            </div>

                            {/* Crew ID */}
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-600 ml-1">Crew ID</label>
                                <div className="group relative">
                                    <Hash className="absolute left-3 top-3.5 size-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                                    <input required type="text" placeholder="98123"
                                        className="w-full pl-11 pr-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 focus:bg-white outline-none transition-all"
                                        onChange={e => setFormData({ ...formData, id: e.target.value })} />
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Flight Number */}
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-600 ml-1">Flight Number</label>
                                <input required type="text" placeholder="e.g. GA102" 
                                    className="w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 focus:bg-white outline-none transition-all uppercase placeholder:normal-case"
                                    onChange={e => setFormData({ ...formData, flightNumber: e.target.value })} />
                            </div>

                            {/* Flight Date */}
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-600 ml-1">Flight Date</label>
                                <div className="group relative">
                                    <Calendar className="absolute left-3 top-3.5 size-5 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                                    <input required type="date" 
                                        className="w-full pl-11 pr-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 focus:bg-white outline-none transition-all"
                                        onChange={e => setFormData({ ...formData, date: e.target.value })} />
                                </div>
                            </div>
                        </div>

                        {/* Aircraft Type */}
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-slate-600 ml-1">Aircraft Type</label>
                            <select className="w-full px-4 py-3 bg-slate-50/50 border border-slate-200 rounded-xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 focus:bg-white outline-none transition-all appearance-none cursor-pointer"
                                onChange={e => setFormData({ ...formData, aircraft: e.target.value })}>
                                <option value="ATR">ATR</option>
                                <option value="Airbus 320">Airbus 320</option>
                                <option value="Boeing 737 Max">Boeing 737 Max</option>
                            </select>
                        </div>

                        <button disabled={loading} type="submit" 
                            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-4 rounded-2xl shadow-xl shadow-blue-200 transform hover:-translate-y-1 active:scale-[0.98] transition-all flex justify-center items-center gap-3 disabled:opacity-70 disabled:hover:translate-y-0">
                            {loading ? <Loader2 className="animate-spin" /> : <Send className="size-5" />}
                            <span>Generate Vouchers</span>
                        </button>
                    </form>

                    {/* Result & Error Section */}
                    <div className="px-8 md:px-10 pb-10">
                        {error && (
                            <div className="bg-red-50 border border-red-100 text-red-700 p-5 rounded-2xl flex gap-4 items-center">
                                <AlertCircle className="shrink-0 size-6" />
                                <p className="text-sm font-semibold">{error}</p>
                            </div>
                        )}

                        {seats.length > 0 && (
                            <div className="bg-slate-900 p-8 rounded-[2rem] text-center shadow-2xl">
                                <div className="inline-flex p-3 bg-green-500/20 rounded-full mb-4">
                                    <CheckCircle2 className="text-green-400 size-8" />
                                </div>
                                <h3 className="text-white font-bold mb-6 text-xl tracking-tight">Vouchers Generated Successfully!</h3>
                                <div className="flex justify-center flex-wrap gap-4">
                                    {seats.map((seat) => (
                                        <div key={seat} 
                                            className="group relative bg-gradient-to-br from-slate-800 to-slate-700 border border-slate-600 px-8 py-5 rounded-2xl transform hover:scale-110 transition-all duration-300 cursor-default shadow-lg">
                                            <span className="text-blue-400 text-[10px] uppercase font-black absolute top-2 left-1/2 -translate-x-1/2 tracking-[0.2em]">Seat</span>
                                            <span className="text-white font-mono font-black text-3xl drop-shadow-md">{seat}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}