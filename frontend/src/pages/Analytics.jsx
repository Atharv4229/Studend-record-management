import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import api from '../api/axios';
import { toast } from 'react-toastify';
import { FaUserGraduate, FaChartLine, FaArrowUp, FaArrowDown } from 'react-icons/fa';

const Analytics = () => {
    const [stats, setStats] = useState({
        totalStudents: 0,
        averageMarks: 0,
        highestMarks: 0,
        lowestMarks: 0,
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get('/students/marks-summary');
                setStats(response.data);
            } catch (error) {
                toast.error('Failed to fetch analytics');
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    const StatCard = ({ title, value, icon, color }) => (
        <div className={`card bg-base-100 shadow-xl border-l-4 ${color}`}>
            <div className="card-body">
                <div className="flex justify-between items-center">
                    <div>
                        <h2 className="card-title text-gray-500 text-sm uppercase">{title}</h2>
                        <p className="text-3xl font-bold mt-2">{loading ? '...' : value}</p>
                    </div>
                    <div className={`p-3 rounded-full bg-opacity-10 ${color.replace('border-', 'bg-')}`}>
                        <div className={`text-2xl ${color.replace('border-', 'text-')}`}>
                            {icon}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-base-200">
            <Navbar />
            <div className="container mx-auto p-4">
                <h1 className="text-3xl font-bold mb-6">Marks Analytics</h1>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard
                        title="Total Students"
                        value={stats.totalStudents}
                        icon={<FaUserGraduate />}
                        color="border-primary"
                    />
                    <StatCard
                        title="Average Marks"
                        value={`${stats.averageMarks}%`}
                        icon={<FaChartLine />}
                        color="border-secondary"
                    />
                    <StatCard
                        title="Highest Marks"
                        value={`${stats.highestMarks}%`}
                        icon={<FaArrowUp />}
                        color="border-success"
                    />
                    <StatCard
                        title="Lowest Marks"
                        value={`${stats.lowestMarks}%`}
                        icon={<FaArrowDown />}
                        color="border-error"
                    />
                </div>

                <div className="mt-8 card bg-base-100 shadow-xl">
                    <div className="card-body">
                        <h2 className="card-title mb-4">Performance Overview</h2>
                        <p className="text-gray-600">
                            Class average is currently <strong>{stats.averageMarks}%</strong> based on <strong>{stats.totalStudents}</strong> students.
                            The gap between highest and lowest marks is <strong>{stats.highestMarks - stats.lowestMarks}%</strong>.
                        </p>
                        <div className="w-full bg-gray-200 rounded-full h-2.5 mt-4 dark:bg-gray-700">
                            <div
                                className="bg-blue-600 h-2.5 rounded-full"
                                style={{ width: `${Math.min(stats.averageMarks, 100)}%` }}
                            ></div>
                        </div>
                        <div className="text-right text-xs text-gray-500 mt-1">Average Performance</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Analytics;
