import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LineChart,
    Line,
    PieChart,
    Pie,
    Cell,
    Legend,
    BarChart,
    Bar
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, TrendingUp, Users, FileText, AlertCircle } from 'lucide-react';

interface AnalyticsDashboardProps {
    role: 'teacher' | 'student';
}

const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({ role }) => {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchData = async () => {
            try {
                const endpoint = role === 'teacher' ? '/api/analytics/teacher' : '/api/analytics/student';
                const response = await axios.get(endpoint);
                setData(response.data);
            } catch (err) {
                console.error("Failed to fetch analytics", err);
                setError("Failed to load analytics.");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [role]);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-40">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-4 bg-red-50 text-red-600 rounded-lg flex items-center gap-2">
                <AlertCircle className="w-5 h-5" />
                {error}
            </div>
        );
    }

    if (!data) return null;

    return (
        <div className="space-y-6 mb-8">
            <h2 className="text-2xl font-bold tracking-tight">Analytics & Insights</h2>

            {/* Stats Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {role === 'teacher' ? (
                    <>
                        <StatsCard
                            title="Total Exams"
                            value={data.totalExams}
                            icon={<FileText className="w-4 h-4 text-muted-foreground" />}
                            description="Created so far"
                        />
                        <StatsCard
                            title="Students Graded"
                            value={data.totalStudentsGraded}
                            icon={<Users className="w-4 h-4 text-muted-foreground" />}
                            description="Unique students"
                        />
                        <StatsCard
                            title="Pending Re-evals"
                            value={data.pendingReevaluations}
                            icon={<AlertCircle className="w-4 h-4 text-muted-foreground" />}
                            description="Requests to review"
                        />
                        <StatsCard
                            title="Pass Percentage"
                            value={`${data.passPercentage}%`}
                            icon={<TrendingUp className="w-4 h-4 text-muted-foreground" />}
                            description="Success rate"
                        />
                    </>
                ) : (
                    <>
                        <StatsCard
                            title="Exams Taken"
                            value={data.examsTaken}
                            icon={<FileText className="w-4 h-4 text-muted-foreground" />}
                            description="Completed exams"
                        />
                        <StatsCard
                            title="Average Score"
                            value={`${data.averageScore}%`}
                            icon={<TrendingUp className="w-4 h-4 text-muted-foreground" />}
                            description="Overall performance"
                        />
                    </>
                )}
            </div>

            {/* Charts */}
            <div className="grid gap-4 md:grid-cols-2">
                {/* Score Trend (Student) */}
                {role === 'student' && data.scoreTrend && (
                    <Card className="col-span-2 md:col-span-1">
                        <CardHeader>
                            <CardTitle>Score Trend (Last 5 Exams)</CardTitle>
                        </CardHeader>
                        <CardContent className="pl-2">
                            <div className="h-[300px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={data.scoreTrend}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                        <XAxis
                                            dataKey="examName"
                                            stroke="#888888"
                                            fontSize={12}
                                            tickLine={false}
                                            axisLine={false}
                                        />
                                        <YAxis
                                            stroke="#888888"
                                            fontSize={12}
                                            tickLine={false}
                                            axisLine={false}
                                            tickFormatter={(value) => `${value}`}
                                        />
                                        <Tooltip
                                            contentStyle={{ backgroundColor: 'white', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                                        />
                                        <Line
                                            type="monotone"
                                            dataKey="score"
                                            stroke="#8884d8"
                                            strokeWidth={2}
                                            activeDot={{ r: 8 }}
                                        />
                                    </LineChart>
                                </ResponsiveContainer>
                            </div>
                        </CardContent>
                    </Card>
                )}

                {/* Pass vs Fail (Both) */}
                <Card className="col-span-2 md:col-span-1">
                    <CardHeader>
                        <CardTitle>Pass vs Fail</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={[
                                            { name: 'Pass', value: data.passCount },
                                            { name: 'Fail', value: data.failCount },
                                        ]}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        <Cell key="cell-pass" fill="#22c55e" />
                                        <Cell key="cell-fail" fill="#ef4444" />
                                    </Pie>
                                    <Tooltip />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                {/* Score Distribution / Stats (Both) */}
                <Card className="col-span-2">
                    <CardHeader>
                        <CardTitle>Score Overview</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart
                                    data={[
                                        { name: 'Average', score: data.averageScore, fill: '#3b82f6' },
                                        { name: 'Highest', score: data.highestScore, fill: '#22c55e' },
                                        { name: 'Lowest', score: data.lowestScore, fill: '#ef4444' },
                                    ]}
                                    layout="vertical"
                                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                                >
                                    <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
                                    <XAxis type="number" domain={[0, 100]} hide />
                                    <YAxis type="category" dataKey="name" width={100} />
                                    <Tooltip cursor={{ fill: 'transparent' }} />
                                    <Bar dataKey="score" radius={[0, 4, 4, 0]} barSize={40}>
                                        {
                                            [
                                                { name: 'Average', score: data.averageScore, fill: '#3b82f6' },
                                                { name: 'Highest', score: data.highestScore, fill: '#22c55e' },
                                                { name: 'Lowest', score: data.lowestScore, fill: '#ef4444' },
                                            ].map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.fill} />
                                            ))
                                        }
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

const StatsCard = ({ title, value, icon, description }: { title: string, value: string | number, icon: React.ReactNode, description: string }) => (
    <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
                {title}
            </CardTitle>
            {icon}
        </CardHeader>
        <CardContent>
            <div className="text-2xl font-bold">{value}</div>
            <p className="text-xs text-muted-foreground">
                {description}
            </p>
        </CardContent>
    </Card>
);

export default AnalyticsDashboard;
