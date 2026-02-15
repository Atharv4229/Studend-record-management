import { useState, useEffect } from 'react';
import { FaTimes } from 'react-icons/fa';

const StudentForm = ({ currentStudent, onSave, onCancel }) => {
    const [formData, setFormData] = useState({
        name: '',
        rollNum: '',
        email: '',
        phone: '',
        course: '',
        year: '',
        marks: '',
    });

    useEffect(() => {
        if (currentStudent) {
            setFormData(currentStudent);
        } else {
            setFormData({
                name: '',
                rollNum: '',
                email: '',
                phone: '',
                course: '',
                year: '',
                marks: '',
            });
        }
    }, [currentStudent]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <div className="fixed inset-0 z-50 flex justify-end bg-black bg-opacity-50 transition-opacity">
            <div className="w-full max-w-md bg-base-100 h-full shadow-2xl overflow-y-auto transform transition-transform duration-300 ease-in-out">
                <div className="p-6">
                    <div className="flex justify-between items-center mb-6 border-b pb-4">
                        <h3 className="font-bold text-2xl text-primary">
                            {currentStudent ? 'Edit Student' : 'Add New Student'}
                        </h3>
                        <button
                            onClick={onCancel}
                            className="btn btn-circle btn-ghost btn-sm"
                        >
                            <FaTimes />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-semibold">Full Name</span>
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="e.g. John Doe"
                                className="input input-bordered w-full focus:input-primary"
                                required
                            />
                        </div>

                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-semibold">Roll Number</span>
                            </label>
                            <input
                                type="text"
                                name="rollNum"
                                value={formData.rollNum}
                                onChange={handleChange}
                                placeholder="e.g. CS101"
                                className="input input-bordered w-full focus:input-primary"
                                required
                                disabled={!!currentStudent}
                            />
                        </div>

                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-semibold">Email</span>
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="e.g. john@example.com"
                                className="input input-bordered w-full focus:input-primary"
                                required
                            />
                        </div>

                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-semibold">Phone</span>
                            </label>
                            <input
                                type="text"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="e.g. 1234567890"
                                className="input input-bordered w-full focus:input-primary"
                                required
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-semibold">Course</span>
                                </label>
                                <select
                                    name="course"
                                    value={formData.course}
                                    onChange={handleChange}
                                    className="select select-bordered w-full focus:select-primary"
                                    required
                                >
                                    <option value="">Select</option>
                                    <option value="CS">CS</option>
                                    <option value="IT">IT</option>
                                    <option value="ECE">ECE</option>
                                    <option value="ME">ME</option>
                                </select>
                            </div>

                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-semibold">Year</span>
                                </label>
                                <select
                                    name="year"
                                    value={formData.year}
                                    onChange={handleChange}
                                    className="select select-bordered w-full focus:select-primary"
                                    required
                                >
                                    <option value="">Select</option>
                                    <option value="1">1st Year</option>
                                    <option value="2">2nd Year</option>
                                    <option value="3">3rd Year</option>
                                    <option value="4">4th Year</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-semibold">Marks</span>
                            </label>
                            <input
                                type="number"
                                name="marks"
                                value={formData.marks}
                                onChange={handleChange}
                                placeholder="e.g. 85"
                                className="input input-bordered w-full focus:input-primary"
                                required
                                min="0"
                                max="100"
                            />
                        </div>

                        <div className="pt-6 flex gap-3">
                            <button
                                type="submit"
                                className="btn btn-primary flex-1"
                            >
                                {currentStudent ? 'Update Student' : 'Save Student'}
                            </button>
                            <button
                                type="button"
                                className="btn btn-outline flex-1"
                                onClick={onCancel}
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default StudentForm;
