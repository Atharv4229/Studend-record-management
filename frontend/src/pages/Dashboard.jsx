import { useState } from 'react';
import Navbar from '../components/Navbar';
import StudentList from '../components/StudentList';
import StudentForm from '../components/StudentForm';
import api from '../api/axios';
import { toast } from 'react-toastify';

const Dashboard = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentStudent, setCurrentStudent] = useState(null);
    const [refreshTrigger, setRefreshTrigger] = useState(0);

    const handleAddStudent = () => {
        setCurrentStudent(null);
        setIsModalOpen(true);
    };

    const handleEditStudent = (student) => {
        setCurrentStudent(student);
        setIsModalOpen(true);
    };

    const handleSaveStudent = async (studentData) => {
        try {
            if (currentStudent) {
                await api.put(`/students/${currentStudent._id}`, studentData);
                toast.success('Student updated successfully');
            } else {
                await api.post('/students', studentData);
                toast.success('Student added successfully');
            }
            setIsModalOpen(false);
            setRefreshTrigger((prev) => prev + 1);
        } catch (error) {
            toast.error(
                error.response?.data?.message || 'Failed to save student'
            );
        }
    };

    return (
        <div className="min-h-screen bg-base-200">
            <Navbar />
            <div className="container mx-auto p-4">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold">Student Dashboard</h1>
                    <button className="btn btn-primary" onClick={handleAddStudent}>
                        Add Student
                    </button>
                </div>
                <StudentList
                    onEdit={handleEditStudent}
                    refreshTrigger={refreshTrigger}
                />
                {isModalOpen && (
                    <StudentForm
                        currentStudent={currentStudent}
                        onSave={handleSaveStudent}
                        onCancel={() => setIsModalOpen(false)}
                    />
                )}
            </div>
        </div>
    );
};

export default Dashboard;
