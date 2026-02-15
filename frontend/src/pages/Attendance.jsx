import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/axios';
import { toast } from 'react-toastify';

const Attendance = () => {
    const [students, setStudents] = useState([]);
    const [attendanceRecords, setAttendanceRecords] = useState([]);
    const [formData, setFormData] = useState({
        studentId: '',
        date: new Date().toISOString().split('T')[0],
        status: 'Present',
    });

    const fetchData = async () => {
        try {
            const studentRes = await api.get('/students');
            const attendanceRes = await api.get('/attendance');
            setStudents(studentRes.data);
            setAttendanceRecords(attendanceRes.data);
        } catch (error) {
            toast.error('Failed to fetch data');
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/attendance', formData);
            toast.success('Attendance marked successfully');
            fetchData();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to mark attendance');
        }
    };

    return (
        <div className="min-h-screen bg-base-200">
            <Navbar />
            <div className="container mx-auto p-4">
                <h1 className="text-3xl font-bold mb-6">Attendance System</h1>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Mark Attendance Form */}
                    <div className="card bg-base-100 shadow-xl">
                        <div className="card-body">
                            <h2 className="card-title mb-4">Mark Attendance</h2>
                            <form onSubmit={handleSubmit}>
                                <div className="form-control mb-4">
                                    <label className="label">
                                        <span className="label-text">Select Student</span>
                                    </label>
                                    <select
                                        name="studentId"
                                        className="select select-bordered"
                                        value={formData.studentId}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Select Student</option>
                                        {students.map((student) => (
                                            <option key={student._id} value={student._id}>
                                                {student.name} ({student.rollNum})
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-control mb-4">
                                    <label className="label">
                                        <span className="label-text">Date</span>
                                    </label>
                                    <input
                                        type="date"
                                        name="date"
                                        className="input input-bordered"
                                        value={formData.date}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="form-control mb-6">
                                    <label className="label">
                                        <span className="label-text">Status</span>
                                    </label>
                                    <div className="flex gap-4">
                                        <label className="label cursor-pointer gap-2">
                                            <input
                                                type="radio"
                                                name="status"
                                                className="radio radio-success"
                                                value="Present"
                                                checked={formData.status === 'Present'}
                                                onChange={handleChange}
                                            />
                                            <span className="label-text">Present</span>
                                        </label>
                                        <label className="label cursor-pointer gap-2">
                                            <input
                                                type="radio"
                                                name="status"
                                                className="radio radio-error"
                                                value="Absent"
                                                checked={formData.status === 'Absent'}
                                                onChange={handleChange}
                                            />
                                            <span className="label-text">Absent</span>
                                        </label>
                                    </div>
                                </div>

                                <button className="btn btn-primary w-full">Mark Attendance</button>
                            </form>
                        </div>
                    </div>

                    {/* Attendance History */}
                    <div className="card bg-base-100 shadow-xl overflow-x-auto">
                        <div className="card-body">
                            <h2 className="card-title mb-4">Recent Records</h2>
                            <div className="overflow-y-auto max-h-96">
                                <table className="table">
                                    <thead>
                                        <tr>
                                            <th>Date</th>
                                            <th>Student</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {attendanceRecords.length > 0 ? (
                                            attendanceRecords
                                                .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                                                .map((record) => (
                                                    <tr key={record._id}>
                                                        <td>{record.date}</td>
                                                        <td>
                                                            {record.student?.name} <br />
                                                            <span className="text-xs opacity-50">
                                                                {record.student?.rollNum}
                                                            </span>
                                                        </td>
                                                        <td>
                                                            <div
                                                                className={`badge ${record.status === 'Present'
                                                                        ? 'badge-success'
                                                                        : 'badge-error'
                                                                    }`}
                                                            >
                                                                {record.status}
                                                            </div>
                                                        </td>
                                                    </tr>
                                                ))
                                        ) : (
                                            <tr>
                                                <td colSpan="3" className="text-center">
                                                    No records found
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Attendance;
