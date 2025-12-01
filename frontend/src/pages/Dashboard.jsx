import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Chip,
  IconButton,
  LinearProgress,
  Skeleton
} from '@mui/material';
import {
  People as PeopleIcon,
  PersonAdd as PersonAddIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  CheckCircle as CheckCircleIcon,
  Schedule as ScheduleIcon,
  MoreVert as MoreVertIcon,
  ArrowUpward as ArrowUpwardIcon,
  ArrowDownward as ArrowDownwardIcon
} from '@mui/icons-material';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { dashboardApi, userApi } from '../api';

// 统计卡片组件
const StatCard = ({ title, value, icon, color, trend, trendValue, loading }) => {
  const isPositive = trend === 'up';

  if (loading) {
    return (
      <Card sx={{ height: '100%' }}>
        <CardContent>
          <Skeleton variant="text" width={100} height={24} />
          <Skeleton variant="text" width={80} height={40} sx={{ my: 1 }} />
          <Skeleton variant="text" width={60} height={20} />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card sx={{ height: '100%', position: 'relative', overflow: 'visible' }}>
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              {title}
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
              {value?.toLocaleString() || 0}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              {isPositive ? (
                <ArrowUpwardIcon sx={{ fontSize: 16, color: 'success.main' }} />
              ) : (
                <ArrowDownwardIcon sx={{ fontSize: 16, color: 'error.main' }} />
              )}
              <Typography
                variant="body2"
                sx={{ color: isPositive ? 'success.main' : 'error.main', fontWeight: 500 }}
              >
                {trendValue}%
              </Typography>
              <Typography variant="body2" color="text.secondary">
                较上月
              </Typography>
            </Box>
          </Box>
          <Avatar
            sx={{
              width: 56,
              height: 56,
              backgroundColor: `${color}.lighter`,
              color: `${color}.main`
            }}
          >
            {icon}
          </Avatar>
        </Box>
      </CardContent>
    </Card>
  );
};

// 图表数据
const monthlyData = [
  { month: '1月', users: 400, active: 240 },
  { month: '2月', users: 300, active: 139 },
  { month: '3月', users: 500, active: 380 },
  { month: '4月', users: 450, active: 320 },
  { month: '5月', users: 600, active: 490 },
  { month: '6月', users: 550, active: 430 },
  { month: '7月', users: 700, active: 580 }
];

const departmentData = [
  { name: '技术部', value: 35, color: '#1890ff' },
  { name: '市场部', value: 25, color: '#52c41a' },
  { name: '销售部', value: 20, color: '#faad14' },
  { name: '财务部', value: 12, color: '#722ed1' },
  { name: '人事部', value: 8, color: '#eb2f96' }
];

const Dashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeUsers: 0,
    newUsers: 0,
    pendingUsers: 0
  });
  const [recentUsers, setRecentUsers] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);

      // 获取统计数据
      const statsResponse = await dashboardApi.getStats();
      if (statsResponse.data) {
        setStats(statsResponse.data);
      }

      // 获取最近用户
      const usersResponse = await userApi.getList({ page: 1, pageSize: 5 });
      if (usersResponse.data?.data) {
        setRecentUsers(usersResponse.data.data);
      }
    } catch (error) {
      console.error('获取数据失败:', error);
      // 使用模拟数据
      setStats({
        totalUsers: 1234,
        activeUsers: 892,
        newUsers: 156,
        pendingUsers: 23
      });
      setRecentUsers([
        { id: 1, name: '张三', email: 'zhangsan@example.com', department: '技术部', status: 'active' },
        { id: 2, name: '李四', email: 'lisi@example.com', department: '市场部', status: 'active' },
        { id: 3, name: '王五', email: 'wangwu@example.com', department: '销售部', status: 'inactive' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'success';
      case 'inactive':
        return 'error';
      default:
        return 'default';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'active':
        return '活跃';
      case 'inactive':
        return '停用';
      default:
        return '未知';
    }
  };

  return (
    <Box>
      {/* 页面标题 */}
      <Typography variant="h4" sx={{ fontWeight: 600, mb: 3 }}>
        仪表盘
      </Typography>

      {/* 统计卡片 */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard
            title="总用户数"
            value={stats.totalUsers}
            icon={<PeopleIcon />}
            color="primary"
            trend="up"
            trendValue={12.5}
            loading={loading}
          />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard
            title="活跃用户"
            value={stats.activeUsers}
            icon={<CheckCircleIcon />}
            color="success"
            trend="up"
            trendValue={8.3}
            loading={loading}
          />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard
            title="新增用户"
            value={stats.newUsers}
            icon={<PersonAddIcon />}
            color="info"
            trend="up"
            trendValue={23.1}
            loading={loading}
          />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <StatCard
            title="待审核"
            value={stats.pendingUsers}
            icon={<ScheduleIcon />}
            color="warning"
            trend="down"
            trendValue={5.2}
            loading={loading}
          />
        </Grid>
      </Grid>

      {/* 图表区域 */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        {/* 用户增长趋势 */}
        <Grid item xs={12} lg={8}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    用户增长趋势
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    月度用户数据统计
                  </Typography>
                </Box>
                <IconButton size="small">
                  <MoreVertIcon />
                </IconButton>
              </Box>
              <Box sx={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthlyData}>
                    <defs>
                      <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#1890ff" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#1890ff" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#52c41a" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#52c41a" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#fff',
                        border: 'none',
                        borderRadius: 8,
                        boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="users"
                      name="总用户"
                      stroke="#1890ff"
                      strokeWidth={2}
                      fill="url(#colorUsers)"
                    />
                    <Area
                      type="monotone"
                      dataKey="active"
                      name="活跃用户"
                      stroke="#52c41a"
                      strokeWidth={2}
                      fill="url(#colorActive)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* 部门分布 */}
        <Grid item xs={12} lg={4}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    部门分布
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    用户部门占比
                  </Typography>
                </Box>
                <IconButton size="small">
                  <MoreVertIcon />
                </IconButton>
              </Box>
              <Box sx={{ height: 200 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={departmentData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {departmentData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </Box>
              <Box sx={{ mt: 2 }}>
                {departmentData.map((item, index) => (
                  <Box
                    key={index}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      mb: 1
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box
                        sx={{
                          width: 10,
                          height: 10,
                          borderRadius: 1,
                          backgroundColor: item.color
                        }}
                      />
                      <Typography variant="body2">{item.name}</Typography>
                    </Box>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {item.value}%
                    </Typography>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* 最近用户列表 */}
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    最近用户
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    最新注册的用户
                  </Typography>
                </Box>
                <Chip
                  label="查看全部"
                  size="small"
                  onClick={() => navigate('/users')}
                  sx={{ cursor: 'pointer' }}
                />
              </Box>
              <List>
                {loading ? (
                  Array.from({ length: 3 }).map((_, index) => (
                    <ListItem key={index} sx={{ px: 0 }}>
                      <ListItemAvatar>
                        <Skeleton variant="circular" width={40} height={40} />
                      </ListItemAvatar>
                      <ListItemText
                        primary={<Skeleton width={100} />}
                        secondary={<Skeleton width={150} />}
                      />
                    </ListItem>
                  ))
                ) : (
                  recentUsers.map((user) => (
                    <ListItem
                      key={user.id}
                      sx={{
                        px: 0,
                        cursor: 'pointer',
                        borderRadius: 2,
                        '&:hover': {
                          backgroundColor: 'rgba(0, 0, 0, 0.02)'
                        }
                      }}
                      onClick={() => navigate(`/users/${user.id}`)}
                    >
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: 'primary.main' }}>
                          {user.name?.charAt(0) || 'U'}
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={
                          <Typography variant="body1" sx={{ fontWeight: 500 }}>
                            {user.name}
                          </Typography>
                        }
                        secondary={
                          <Typography variant="body2" color="text.secondary">
                            {user.email} · {user.department}
                          </Typography>
                        }
                      />
                      <Chip
                        label={getStatusLabel(user.status)}
                        color={getStatusColor(user.status)}
                        size="small"
                        sx={{ minWidth: 60 }}
                      />
                    </ListItem>
                  ))
                )}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
