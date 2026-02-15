import { useState, useEffect } from 'react';
import api from '../api/axios';
import { toast } from 'react-toastify';
import { FaEdit, FaTrash } from 'react-icons/fa';

const StudentList = ({ onEdit, refreshTrigger }) => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(false);
    const [keyword, setKeyword] = useState('');
    const [course, setCourse] = useState('');
    const [year, setYear] = useState('');

    const fetchStudents = async () => {
        setLoading(true);
        try {
            const response = await api.get('/students', {
                params: { keyword, course, year },
            });
            setStudents(response.data);
        } catch (error) {
            toast.error('Failed to fetch students');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStudents();
    }, [keyword, course, year, refreshTrigger]);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this student?')) {
            try {
                await api.delete(`/students/${id}`);
                toast.success('Student deleted');
                fetchStudents();
            } catch (error) {
                toast.error('Failed to delete student');
            }
        }
    };

    return (
        <div className="container mx-auto mt-10">
            <div className="flex flex-col md:flex-row justify-between mb-4 gap-4">
                <input
                    type="text"
                    placeholder="Search by Name or Roll Num"
                    className="input input-bordered w-full max-w-xs"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                />
                <select
                    className="select select-bordered w-full max-w-xs"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                >
                    <option value="">All Courses</option>
                    <option value="CS">CS</option>
                    <option value="IT">IT</option>
                    <option value="ECE">ECE</option>
                    <option value="ME">ME</option>
                </select>
                <select
                    className="select select-bordered w-full max-w-xs"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                >
                    <option value="">All Years</option>
                    <option value="1">1st Year</option>
                    <option value="2">2nd Year</option>
                    <option value="3">3rd Year</option>
                    <option value="4">4th Year</option>
                </select>
            </div>

            <div className="overflow-x-auto">
                <table className="table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Roll Num</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Course</th>
                            <th>Year</th>
                            <th>Marks</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan="8" className="text-center py-10">
                                    <span className="loading loading-spinner loading-lg text-primary"></span>
                                </td>
                            </tr>
                        ) : students.length > 0 ? (
                            students.map((student) => (
                                <tr key={student._id}>
                                    <td>{student.name}</td>
                                    <td>{student.rollNum}</td>
                                    <td>{student.email}</td>
                                    <td>{student.phone}</td>
                                    <td>{student.course}</td>
                                    <td>{student.year}</td>
                                    <td>{student.marks}</td>
                                    <td className="flex gap-2">
                                        <button
                                            className="btn btn-sm btn-info"
                                            onClick={() => onEdit(student)}
                                        >
                                            <FaEdit />
                                        </button>
                                        <button
                                            className="btn btn-sm btn-error"
                                            onClick={() => handleDelete(student._id)}
                                        >
                                            <FaTrash />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="8" className="text-center">
                                    No students found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default StudentList;
